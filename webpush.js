/* =====================================================================
 * ZULI — self-contained Web Push sender (no external dependencies).
 * Implements VAPID (RFC 8292) + aes128gcm payload encryption (RFC 8291 /
 * RFC 8188) using only Node's built-in `crypto` and `https`.
 *
 * Works with the standard PushSubscription shape browsers produce:
 *   { endpoint, keys: { p256dh, auth } }
 * ===================================================================== */
const crypto = require("crypto");
const https = require("https");
const { URL } = require("url");

// ---- base64url helpers ----
function b64u(buf) {
  return Buffer.from(buf)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}
function unb64u(str) {
  str = String(str).replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  return Buffer.from(str, "base64");
}

// ---- HKDF (extract+expand in one) via Node ----
function hkdf(ikm, salt, info, length) {
  return Buffer.from(crypto.hkdfSync("sha256", ikm, salt, info, length));
}

/**
 * Generate a VAPID key pair (same format the `web-push` library uses).
 * publicKey: base64url of the 65-byte uncompressed P-256 point.
 * privateKey: base64url of the 32-byte private scalar.
 */
function generateVapidKeys() {
  const ecdh = crypto.createECDH("prime256v1");
  ecdh.generateKeys();
  return {
    publicKey: b64u(ecdh.getPublicKey()),
    privateKey: b64u(ecdh.getPrivateKey()),
  };
}

// Build an EC private KeyObject from raw VAPID keys so we can ES256-sign.
function vapidPrivateKeyObject(publicKeyB64u, privateKeyB64u) {
  const pub = unb64u(publicKeyB64u); // 65 bytes: 0x04 || X(32) || Y(32)
  const priv = unb64u(privateKeyB64u); // 32 bytes
  return crypto.createPrivateKey({
    key: {
      kty: "EC",
      crv: "P-256",
      x: b64u(pub.slice(1, 33)),
      y: b64u(pub.slice(33, 65)),
      d: b64u(priv),
    },
    format: "jwk",
  });
}

/**
 * Create the VAPID Authorization header value for a given endpoint origin.
 */
function buildVapidHeader(audience, subject, publicKeyB64u, privateKeyB64u) {
  const header = { typ: "JWT", alg: "ES256" };
  const payload = {
    aud: audience,
    exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60, // 12h
    sub: subject,
  };
  const signingInput =
    b64u(Buffer.from(JSON.stringify(header))) +
    "." +
    b64u(Buffer.from(JSON.stringify(payload)));
  const key = vapidPrivateKeyObject(publicKeyB64u, privateKeyB64u);
  // ES256 = ECDSA P-256 + SHA-256, JOSE requires raw r||s (ieee-p1363).
  const sig = crypto.sign("sha256", Buffer.from(signingInput), {
    key,
    dsaEncoding: "ieee-p1363",
  });
  const jwt = signingInput + "." + b64u(sig);
  return "vapid t=" + jwt + ", k=" + publicKeyB64u;
}

/**
 * Encrypt `payload` (string/Buffer) for a subscription's keys using
 * aes128gcm. Returns the full message body Buffer (header + ciphertext).
 * `opts.localKeys` / `opts.salt` allow deterministic testing.
 */
function encryptPayload(p256dhB64u, authB64u, payload, opts) {
  opts = opts || {};
  const uaPublic = unb64u(p256dhB64u); // 65 bytes
  const authSecret = unb64u(authB64u); // 16 bytes
  const plaintext = Buffer.isBuffer(payload)
    ? payload
    : Buffer.from(String(payload), "utf8");

  // Application-server (ephemeral) ECDH key pair.
  const localEcdh = crypto.createECDH("prime256v1");
  if (opts.localPrivate) {
    localEcdh.setPrivateKey(unb64u(opts.localPrivate));
  } else {
    localEcdh.generateKeys();
  }
  const asPublic = localEcdh.getPublicKey(); // 65 bytes
  const ecdhSecret = localEcdh.computeSecret(uaPublic); // 32 bytes

  const salt = opts.salt ? unb64u(opts.salt) : crypto.randomBytes(16);

  // RFC 8291 §3.4: derive the input keying material.
  const keyInfo = Buffer.concat([
    Buffer.from("WebPush: info\0", "utf8"),
    uaPublic,
    asPublic,
  ]);
  const ikm = hkdf(ecdhSecret, authSecret, keyInfo, 32);

  // RFC 8188: content encryption key + nonce.
  const cek = hkdf(ikm, salt, Buffer.from("Content-Encoding: aes128gcm\0", "utf8"), 16);
  const nonce = hkdf(ikm, salt, Buffer.from("Content-Encoding: nonce\0", "utf8"), 12);

  // Single record: plaintext followed by the 0x02 last-record delimiter.
  const padded = Buffer.concat([plaintext, Buffer.from([0x02])]);
  const cipher = crypto.createCipheriv("aes-128-gcm", cek, nonce);
  const encrypted = Buffer.concat([cipher.update(padded), cipher.final()]);
  const tag = cipher.getAuthTag();
  const ciphertext = Buffer.concat([encrypted, tag]);

  // aes128gcm header: salt(16) | rs(4, uint32 BE) | idlen(1) | keyid(as_public 65)
  const rs = Buffer.alloc(4);
  rs.writeUInt32BE(4096, 0);
  const idlen = Buffer.from([asPublic.length]);
  const header = Buffer.concat([salt, rs, idlen, asPublic]);

  return Buffer.concat([header, ciphertext]);
}

/**
 * Send a push notification.
 * @returns {Promise<{statusCode:number, gone:boolean}>}
 *   gone=true means the subscription is dead (404/410) and should be removed.
 */
function sendNotification(subscription, payload, options) {
  options = options || {};
  const vapid = options.vapid || {};
  return new Promise((resolve, reject) => {
    try {
      if (!subscription || !subscription.endpoint || !subscription.keys) {
        return reject(new Error("Invalid subscription"));
      }
      const endpoint = new URL(subscription.endpoint);
      const body = encryptPayload(
        subscription.keys.p256dh,
        subscription.keys.auth,
        payload == null ? "" : payload
      );

      const headers = {
        "Content-Type": "application/octet-stream",
        "Content-Encoding": "aes128gcm",
        "Content-Length": body.length,
        TTL: String(options.ttl != null ? options.ttl : 2419200), // 28 days
      };
      if (options.urgency) headers.Urgency = options.urgency;
      if (vapid.publicKey && vapid.privateKey) {
        headers.Authorization = buildVapidHeader(
          endpoint.origin,
          vapid.subject || "mailto:admin@zulicosmetics.app",
          vapid.publicKey,
          vapid.privateKey
        );
      }

      const req = https.request(
        {
          method: "POST",
          hostname: endpoint.hostname,
          port: endpoint.port || 443,
          path: endpoint.pathname + endpoint.search,
          headers,
        },
        (res) => {
          let data = "";
          res.on("data", (c) => (data += c));
          res.on("end", () => {
            const gone = res.statusCode === 404 || res.statusCode === 410;
            resolve({ statusCode: res.statusCode, gone, body: data });
          });
        }
      );
      req.on("error", reject);
      req.write(body);
      req.end();
    } catch (e) {
      reject(e);
    }
  });
}

module.exports = {
  generateVapidKeys,
  buildVapidHeader,
  encryptPayload,
  sendNotification,
  _b64u: b64u,
  _unb64u: unb64u,
  _hkdf: hkdf,
};

/* Self-check for webpush.js — no network needed.
 * 1) VAPID: sign a JWT, verify the signature with the public key.
 * 2) Encryption: encrypt a payload for a fake browser subscription, then
 *    independently DECRYPT it using the browser's private key (reverse of
 *    RFC 8291) and confirm we get the original text back.
 */
const crypto = require("crypto");
const wp = require("./webpush");

let failures = 0;
function assert(cond, msg) {
  if (cond) console.log("  \u2705 " + msg);
  else { console.log("  \u274c " + msg); failures++; }
}

// ---------- TEST 1: VAPID JWT sign + verify ----------
console.log("TEST 1: VAPID keygen + JWT sign/verify");
const vapid = wp.generateVapidKeys();
assert(wp._unb64u(vapid.publicKey).length === 65, "public key is 65 bytes (uncompressed P-256)");
assert(wp._unb64u(vapid.privateKey).length === 32, "private key is 32 bytes");

const authHeader = wp.buildVapidHeader("https://fcm.googleapis.com", "mailto:admin@zulicosmetics.app", vapid.publicKey, vapid.privateKey);
const jwt = authHeader.split("t=")[1].split(", k=")[0];
const [h, p, s] = jwt.split(".");
// rebuild an EC public KeyObject from the raw VAPID public key to verify
const pub = wp._unb64u(vapid.publicKey);
const pubKey = crypto.createPublicKey({
  key: { kty: "EC", crv: "P-256", x: wp._b64u(pub.slice(1, 33)), y: wp._b64u(pub.slice(33, 65)) },
  format: "jwk",
});
const ok = crypto.verify("sha256", Buffer.from(h + "." + p), { key: pubKey, dsaEncoding: "ieee-p1363" }, wp._unb64u(s));
assert(ok, "JWT signature verifies with the VAPID public key");
const decodedPayload = JSON.parse(wp._unb64u(p).toString());
assert(decodedPayload.aud === "https://fcm.googleapis.com", "JWT aud = endpoint origin");
assert(decodedPayload.exp > Math.floor(Date.now() / 1000), "JWT exp is in the future");

// ---------- TEST 2: encrypt then decrypt round-trip ----------
console.log("TEST 2: aes128gcm encrypt \u2192 decrypt round-trip");
// Fake browser (user agent) subscription keys.
const ua = crypto.createECDH("prime256v1");
ua.generateKeys();
const p256dh = wp._b64u(ua.getPublicKey());
const auth = wp._b64u(crypto.randomBytes(16));

const message = "\uD83D\uDD14 ZULI: New lipsticks just dropped \u2014 40% OFF today!";
const body = wp.encryptPayload(p256dh, auth, message);

// --- reverse the encryption exactly as a browser would ---
function hkdf(ikm, salt, info, len) { return Buffer.from(crypto.hkdfSync("sha256", ikm, salt, info, len)); }
const salt = body.slice(0, 16);
const idlen = body.readUInt8(20);
const asPublic = body.slice(21, 21 + idlen);
const ciphertext = body.slice(21 + idlen);

const ecdhSecret = ua.computeSecret(asPublic);
const authSecret = wp._unb64u(auth);
const keyInfo = Buffer.concat([Buffer.from("WebPush: info\0", "utf8"), ua.getPublicKey(), asPublic]);
const ikm = hkdf(ecdhSecret, authSecret, keyInfo, 32);
const cek = hkdf(ikm, salt, Buffer.from("Content-Encoding: aes128gcm\0", "utf8"), 16);
const nonce = hkdf(ikm, salt, Buffer.from("Content-Encoding: nonce\0", "utf8"), 12);

const tag = ciphertext.slice(ciphertext.length - 16);
const enc = ciphertext.slice(0, ciphertext.length - 16);
const decipher = crypto.createDecipheriv("aes-128-gcm", cek, nonce);
decipher.setAuthTag(tag);
let dec = Buffer.concat([decipher.update(enc), decipher.final()]);
// strip the 0x02 last-record delimiter
const delim = dec[dec.length - 1];
assert(delim === 0x02, "last-record delimiter is 0x02");
dec = dec.slice(0, dec.length - 1);
assert(dec.toString("utf8") === message, "decrypted text matches original payload");
assert(asPublic.length === 65, "server public key in header is 65 bytes");

console.log(failures === 0 ? "\nALL PASS \u2705" : "\n" + failures + " FAILURE(S) \u274c");
process.exit(failures === 0 ? 0 : 1);

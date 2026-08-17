/* Integration self-test: runs the REAL server.js against an in-memory
   mongoose fake, then exercises auth + price-tampering protections. */
process.env.MONGO_URI = "mongodb://fake/test";
process.env.TOKEN_SECRET = "test-secret-abc";
process.env.ADMIN_PASSWORD = "hunter2";
process.env.PORT = "5099";
delete process.env.ALLOWED_ORIGINS; // permissive CORS for the test

const http = require("http");
const Module = require("module");

// ---- in-memory mongoose fake ----
const store = [];
function matches(o, q) {
  for (const k of Object.keys(q)) {
    const cond = q[k];
    if (cond && typeof cond === "object" && "$ne" in cond) {
      if (o[k] === cond["$ne"]) return false;
    } else if (o[k] !== cond) {
      return false;
    }
  }
  return true;
}
function makeQuery(resultFn) {
  const q = {
    select() { return q; },
    sort() { return q; },
    then(res, rej) { return Promise.resolve(resultFn()).then(res, rej); },
  };
  return q;
}
function model() {
  function Order(doc) { Object.assign(this, doc); }
  Order.prototype.save = function () {
    if (store.find((o) => o.orderId === this.orderId)) {
      const e = new Error("dup"); e.code = 11000; return Promise.reject(e);
    }
    store.push(this); return Promise.resolve(this);
  };
  Order.findOne = (query) => makeQuery(() => store.find((o) => matches(o, query)) || null);
  Order.find = (query) => makeQuery(() => store.filter((o) => matches(o, query || {})));
  Order.findByIdAndDelete = () => Promise.resolve();
  Order.findByIdAndUpdate = () => Promise.resolve();
  return Order;
}
function Schema() {}
const mongooseFake = { connect: () => Promise.resolve(), models: {}, model, Schema };

const origLoad = Module._load;
Module._load = function (request) {
  if (request === "mongoose") return mongooseFake;
  return origLoad.apply(this, arguments);
};

// start the real server
require("./server.js");

function call(method, path, body, headers) {
  return new Promise((resolve) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(
      { host: "127.0.0.1", port: 5099, path, method,
        headers: Object.assign({ "Content-Type": "application/json" }, headers || {}) },
      (res) => {
        let buf = "";
        res.on("data", (d) => (buf += d));
        res.on("end", () => {
          let json; try { json = JSON.parse(buf); } catch (e) { json = buf; }
          resolve({ status: res.statusCode, body: json });
        });
      }
    );
    if (data) req.write(data);
    req.end();
  });
}

let pass = 0, fail = 0;
function check(name, cond, detail) {
  if (cond) { pass++; console.log("  PASS  " + name); }
  else { fail++; console.log("  FAIL  " + name + "  " + (detail || "")); }
}

setTimeout(async () => {
  console.log("\n=== ADMIN AUTH ===");
  let r = await call("GET", "/orders");
  check("GET /orders without token -> 401", r.status === 401, "got " + r.status);

  r = await call("GET", "/orders", null, { Authorization: "Bearer forged.token" });
  check("GET /orders with forged token -> 401", r.status === 401, "got " + r.status);

  r = await call("POST", "/admin/login", { password: "wrong" });
  check("login wrong password -> 401", r.status === 401, "got " + r.status);

  r = await call("POST", "/admin/login", { password: "hunter2" });
  const token = r.body && r.body.token;
  check("login correct password -> token", r.status === 200 && !!token, "got " + r.status);

  r = await call("GET", "/orders", null, { Authorization: "Bearer " + token });
  check("GET /orders with valid token -> 200", r.status === 200, "got " + r.status);

  // tamper the token body
  const parts = token.split(".");
  const badBody = Buffer.from(JSON.stringify({ role: "admin", exp: Date.now() + 1e9 })).toString("base64url");
  r = await call("GET", "/orders", null, { Authorization: "Bearer " + badBody + "." + parts[1] });
  check("tampered token payload -> 401", r.status === 401, "got " + r.status);

  console.log("\n=== PRICE TAMPERING (product id 1 = real \u20b9359) ===");
  // client claims price 1 and total 1; server must ignore it
  r = await call("POST", "/order", {
    items: [{ id: 1, name: "Primer", price: 1, mrp: 1, qty: 2 }],
    subtotal: 2, total: 2,
    customerName: "Test User", phone: "9876543210", address: "123 Test Street, Area",
    city: "Jaipur", pincode: "302001",
  });
  const realLine = 359 * 2; // 718
  // first order: delivery 0 (>=499), 10% discount => 718 - 72 = 646
  const expectedDiscount = Math.round(718 * 0.10);
  const expectedTotal = 718 - expectedDiscount;
  check("order accepted -> 200", r.status === 200, "got " + r.status + " " + JSON.stringify(r.body));
  check("subtotal recomputed to \u20b9718 (ignored client \u20b92)", r.body.subtotal === realLine, "got " + r.body.subtotal);
  check("first-order discount applied", r.body.discount === expectedDiscount, "got " + r.body.discount);
  check("final total server-computed = \u20b9" + expectedTotal, r.body.finalTotal === expectedTotal, "got " + r.body.finalTotal);

  console.log("\n=== DELIVERY FEE (subtotal < \u20b9499) ===");
  r = await call("POST", "/order", {
    items: [{ id: 1, name: "Primer", price: 1, qty: 1 }],
    customerName: "Second User", phone: "9000000001", address: "456 Another Road, Area",
    city: "Jaipur", pincode: "302001",
  });
  // 359 < 499 => delivery 50; first order => discount round((359+50)*.1)=41; total=359+50-41=368
  check("delivery \u20b950 added under \u20b9499", r.body.deliveryCharge === 50, "got " + r.body.deliveryCharge);
  check("total = \u20b9368", r.body.finalTotal === 368, "got " + r.body.finalTotal);

  console.log("\n=== UNKNOWN PRODUCT ===");
  r = await call("POST", "/order", {
    items: [{ id: 999999, name: "Fake", price: 1, qty: 1 }],
    customerName: "Hacker", phone: "9000000002", address: "Somewhere far away st",
    city: "X", pincode: "302001",
  });
  check("unknown product id -> 400", r.status === 400, "got " + r.status);

  console.log("\n=== RESULT: " + pass + " passed, " + fail + " failed ===");
  process.exit(fail ? 1 : 0);
}, 600);

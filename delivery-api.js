// ============================================================
// delivery-api.js  —  ZULI Delivery backend (drop-in)
// Adds delivery endpoints to your existing Node/Express + MongoDB
// server WITHOUT changing your current /order flow or Order schema.
//
// HOW TO ADD (2 lines in server.js):
//   const Order = mongoose.model("Order", orderSchema);   // you already have this
//   ...
//   app.use(require("./delivery-api")(mongoose, Order));   // <-- add this line
//
// Optional: set DELIVERY_KEY in your .env to require an access key.
// The delivery app then puts the same key in Settings → Access key.
// ============================================================
const express = require("express");
const crypto = require("crypto");

function timingSafeMatch(aStr, bStr) {
  const a = Buffer.from(String(aStr || ""));
  const b = Buffer.from(String(bStr || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function sanitizeDeliveryOrderPatch(raw, id) {
  const b = raw && typeof raw === "object" ? raw : {};
  const allowedStatuses = ["new", "packed", "out", "delivered", "cancelled"];
  const patch = { id: String(id).slice(0, 80), updatedAt: Date.now() };
  if (typeof b.orderNo === "string") patch.orderNo = b.orderNo.slice(0, 80);
  if (typeof b.customerName === "string") patch.customerName = b.customerName.slice(0, 120);
  if (typeof b.phone === "string") patch.phone = b.phone.slice(0, 30);
  if (typeof b.address === "string") patch.address = b.address.slice(0, 500);
  if (typeof b.area === "string") patch.area = b.area.slice(0, 160);
  if (b.amount != null && isFinite(Number(b.amount))) patch.amount = Math.max(0, Number(b.amount));
  if (b.paymentType === "COD" || b.paymentType === "Prepaid") patch.paymentType = b.paymentType;
  if (Array.isArray(b.items)) {
    patch.items = b.items.slice(0, 100).map((it) => ({
      name: String((it && it.name) || "Item").slice(0, 160),
      qty: Math.max(1, Math.min(50, parseInt(it && it.qty, 10) || 1)),
      price: Math.max(0, Number(it && it.price) || 0),
    }));
  }
  if (typeof b.note === "string") patch.note = b.note.slice(0, 400);
  if (allowedStatuses.indexOf(b.status) >= 0) patch.status = b.status;
  if (typeof b.riderId === "string") patch.riderId = b.riderId.slice(0, 80);
  if (typeof b.riderName === "string") patch.riderName = b.riderName.slice(0, 120);
  if (b.timeline && typeof b.timeline === "object" && !Array.isArray(b.timeline)) {
    const cleanTimeline = {};
    allowedStatuses.forEach((st) => {
      if (b.timeline[st] != null && isFinite(Number(b.timeline[st]))) {
        cleanTimeline[st] = Number(b.timeline[st]);
      }
    });
    patch.timeline = cleanTimeline;
  }
  if (b.deliveredAt != null && isFinite(Number(b.deliveredAt))) patch.deliveredAt = Number(b.deliveredAt);
  if (typeof b.otp === "string") patch.otp = b.otp.slice(0, 12);
  if (typeof b.source === "string" && (b.source === "manual" || b.source === "website")) patch.source = b.source;
  if (b.createdAt != null && isFinite(Number(b.createdAt))) patch.createdAt = Number(b.createdAt);
  return patch;
}

module.exports = function (mongoose, Order) {
  const router = express.Router();
  router.use(express.json({ limit: "1mb" }));

  // --- delivery board collections (separate; your Order stays untouched) ---
  const deliverySchema = new mongoose.Schema(
    {
      id: { type: String, unique: true },
      orderNo: String, customerName: String, phone: String,
      address: String, area: String, amount: Number,
      paymentType: { type: String, default: "COD" }, // "COD" or "Prepaid"
      items: Array, note: String,
      status: { type: String, default: "new" }, // new|packed|out|delivered|cancelled
      riderId: String, riderName: String,
      timeline: Object, deliveredAt: Number,
      otp: String, rating: Number, feedback: String, ratedAt: Number,
      source: { type: String, default: "manual" }, // manual | website
      createdAt: Number, updatedAt: Number,
    },
    { minimize: false }
  );
  const DeliveryOrder =
    mongoose.models.DeliveryOrder || mongoose.model("DeliveryOrder", deliverySchema);

  const riderSchema = new mongoose.Schema({
    id: { type: String, unique: true },
    name: String, phone: String,
    pin: { type: String, default: "" },
    active: { type: Boolean, default: true },
  });
  const Rider = mongoose.models.Rider || mongoose.model("Rider", riderSchema);

  // --- CORS + optional shared-key auth for /delivery/* ---
  const KEY = process.env.DELIVERY_KEY || "";
  const OWNER_PIN = process.env.DELIVERY_OWNER_PIN || process.env.ADMIN_PASSWORD || "";
  const DELIVERY_ORIGINS = (process.env.DELIVERY_ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const deliveryLoginAttempts = new Map();

  router.use("/delivery", function (req, res, next) {
    const origin = req.headers.origin;
    if (DELIVERY_ORIGINS.length) {
      if (origin && DELIVERY_ORIGINS.includes(origin)) {
        res.set("Access-Control-Allow-Origin", origin);
        res.set("Vary", "Origin");
      }
    } else {
      res.set("Access-Control-Allow-Origin", "*");
    }
    res.set("Access-Control-Allow-Headers", "Content-Type, x-delivery-key");
    res.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    if (KEY && !timingSafeMatch(req.get("x-delivery-key"), KEY))
      return res.status(401).json({ message: "Unauthorized" });
    next();
  });

  function checkLoginRateLimit(req, res) {
    const ip = req.ip || "unknown";
    const now = Date.now();
    const rec = deliveryLoginAttempts.get(ip) || { count: 0, first: now };
    if (now - rec.first > 15 * 60 * 1000) {
      rec.count = 0;
      rec.first = now;
    }
    if (rec.count >= 10) {
      res.status(429).json({ ok: false, message: "Too many login attempts. Try again later." });
      return false;
    }
    rec.count++;
    deliveryLoginAttempts.set(ip, rec);
    return true;
  }

  // --- owner auth (verified on the server; works across ALL devices) ---
  // The owner password is your DELIVERY_OWNER_PIN, or ADMIN_PASSWORD if that
  // is not set. If neither is set, the dashboard is open (not recommended).
  router.get("/delivery/meta", function (req, res) {
    res.json({ ownerAuthRequired: !!OWNER_PIN });
  });
  router.post("/delivery/login", function (req, res) {
    if (!checkLoginRateLimit(req, res)) return;

    const pin = req.body && req.body.pin != null ? String(req.body.pin) : "";
    if (!OWNER_PIN) return res.json({ ok: true, note: "no owner password set" });
    return res.json({ ok: timingSafeMatch(pin, OWNER_PIN) });
  });
  router.post("/delivery/rider-login", async function (req, res) {
    if (!checkLoginRateLimit(req, res)) return;
    try {
      const b = req.body && typeof req.body === "object" ? req.body : {};
      const id = String(b.id || "").trim();
      const pin = String(b.pin || "").trim();
      if (!id) return res.status(400).json({ ok: false, message: "Select your name" });
      if (!pin) return res.status(400).json({ ok: false, message: "Enter your PIN" });
      const rider = await Rider.findOne({ id: id }).lean();
      if (!rider || rider.active === false) {
        return res.status(401).json({ ok: false, message: "Delivery boy not found or inactive" });
      }
      const savedPin = String(rider.pin || "").trim();
      if (!savedPin) {
        return res.status(403).json({ ok: false, message: "Ask the owner to set a PIN for you first" });
      }
      if (!timingSafeMatch(pin, savedPin)) {
        return res.status(401).json({ ok: false, message: "Wrong PIN" });
      }
      return res.json({ ok: true, rider: { id: rider.id, name: rider.name } });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ ok: false, message: "Login error" });
    }
  });

  // --- customer feedback (from the WhatsApp rating link) ---
  router.post("/delivery/feedback", async function (req, res) {
    try {
      const b = req.body || {};
      const id = b.id != null ? String(b.id) : "";
      if (!id) return res.status(400).json({ message: "id required" });
      const rating = Math.max(1, Math.min(5, parseInt(b.rating, 10) || 0));
      if (!rating) return res.status(400).json({ message: "rating required" });
      await DeliveryOrder.updateOne(
        { id },
        { $set: { rating: rating, feedback: String(b.feedback || "").slice(0, 500), ratedAt: Date.now() } }
      );
      res.json({ ok: true });
    } catch (e) { console.error(e); res.status(500).json({ message: "error" }); }
  });

  // --- auto-import new WEBSITE orders onto the delivery board (on read) ---
  const WEB_STATUS_MAP = {
    Pending: "new",
    Shipped: "packed",
    "Out for Delivery": "out",
    Delivered: "delivered",
    Cancelled: "cancelled",
  };
  async function importWebsiteOrders() {
    if (!Order) return;
    const allOrders = await Order.find({}).select("orderId status").lean();
    const liveIds = new Set();
    const cancelledIds = [];
    for (const o of allOrders) {
      if (!o || !o.orderId) continue;
      liveIds.add(String(o.orderId));
      if (/^cancell?ed$/i.test(String(o.status || "").trim())) {
        cancelledIds.push("web_" + o.orderId);
      }
    }

    // Prune website orders that were already deleted from Admin (before sync existed)
    const existingBoard = await DeliveryOrder.find({ source: "website" }).lean();
    const orphanIds = [];
    for (const d of existingBoard) {
      const ordNo = d && (d.orderNo || (d.id && d.id.indexOf("web_") === 0 ? d.id.slice(4) : ""));
      if (d && d.id && (!ordNo || !liveIds.has(String(ordNo)))) {
        orphanIds.push(d.id);
      }
    }
    if (orphanIds.length && typeof DeliveryOrder.deleteMany === "function") {
      await DeliveryOrder.deleteMany({ id: { $in: orphanIds } });
    }
    if (cancelledIds.length && typeof DeliveryOrder.updateMany === "function") {
      await DeliveryOrder.updateMany(
        { id: { $in: cancelledIds }, status: { $ne: "cancelled" } },
        { $set: { status: "cancelled", updatedAt: Date.now() } }
      );
    }

    const recent = await Order.find({}).sort({ createdAt: -1 }).limit(200).lean();
    for (const o of recent) {
      if (!o || !o.orderId || /^cancell?ed$/i.test(String(o.status || "").trim())) continue;
      const id = "web_" + o.orderId;
      if (await DeliveryOrder.findOne({ id }).lean()) continue;
      const created = o.createdAt ? new Date(o.createdAt).getTime() : Date.now();
      const dStatus = WEB_STATUS_MAP[o.status] || "new";
      await DeliveryOrder.create({
        id,
        orderNo: o.orderId,
        customerName: o.customerName || "",
        phone: o.phone || "",
        address: [o.address, o.landmark].filter(Boolean).join(", "),
        area: [o.city, o.pincode].filter(Boolean).join(" - "),
        amount: Number(o.total) || 0,
        // Your Order has no paymentType yet. Default COD; the owner can flip
        // an order to Prepaid in the app. If you later add o.paymentType
        // ("Prepaid" for online-paid orders), it is used automatically.
        paymentType: o.paymentType === "Prepaid" ? "Prepaid" : "COD",
        items: (o.items || []).map(function (it) {
          return {
            name: it.name || it.title || "Item",
            qty: it.qty || it.quantity || 1,
            price: it.price || 0,
          };
        }),
        note: o.couponCode ? "Coupon: " + o.couponCode : "",
        status: dStatus,
        timeline: { [dStatus]: created },
        riderId: "", riderName: "",
        source: "website",
        createdAt: created, updatedAt: Date.now(),
      });
    }
  }

  // GET all delivery orders (imports fresh website orders first)
  router.get("/delivery/orders", async function (req, res) {
    try {
      await importWebsiteOrders().catch(function (e) {
        console.warn("import", e.message);
      });
      const list = await DeliveryOrder.find({}).sort({ createdAt: -1 }).limit(500).lean();
      res.json(list);
    } catch (e) { console.error(e); res.status(500).json({ message: "error" }); }
  });

  const DELIVERY_TO_WEB_STATUS = {
    new: "Pending",
    packed: "Shipped",
    out: "Out for Delivery",
    delivered: "Delivered",
    cancelled: "Cancelled",
  };

  // Upsert one order (manual add / status change / rider assign)
  router.post("/delivery/orders/:id", async function (req, res) {
    try {
      const data = sanitizeDeliveryOrderPatch(req.body, req.params.id);
      await DeliveryOrder.updateOne({ id: data.id }, { $set: data }, { upsert: true });
      if (Order && data.id.indexOf("web_") === 0 && DELIVERY_TO_WEB_STATUS[data.status]) {
        const orderId = data.id.slice(4);
        Order.updateOne({ orderId: orderId }, { $set: { status: DELIVERY_TO_WEB_STATUS[data.status] } }).catch(function () {});
      }
      res.json({ ok: true });
    } catch (e) { console.error(e); res.status(500).json({ message: "error" }); }
  });

  router.delete("/delivery/orders/:id", async function (req, res) {
    try { await DeliveryOrder.deleteOne({ id: req.params.id }); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ message: "error" }); }
  });

  // Riders (never expose PIN values to clients)
  router.get("/delivery/riders", async function (req, res) {
    try {
      const list = await Rider.find({}).lean();
      res.json(
        list.map((r) => ({
          id: r.id,
          name: r.name || "",
          phone: r.phone || "",
          active: r.active !== false,
          hasPin: !!(r.pin && String(r.pin).trim()),
        }))
      );
    } catch (e) { res.status(500).json({ message: "error" }); }
  });
  router.post("/delivery/riders/:id", async function (req, res) {
    try {
      const b = req.body && typeof req.body === "object" ? req.body : {};
      const data = {
        id: String(req.params.id).slice(0, 80),
        name: String(b.name || "").slice(0, 120),
        phone: String(b.phone || "").slice(0, 30),
        active: b.active !== false,
      };
      if (b.pin != null && String(b.pin).trim() !== "") {
        data.pin = String(b.pin).trim().slice(0, 20);
      }
      await Rider.updateOne({ id: data.id }, { $set: data }, { upsert: true });
      res.json({ ok: true });
    } catch (e) { res.status(500).json({ message: "error" }); }
  });
  router.delete("/delivery/riders/:id", async function (req, res) {
    try { await Rider.deleteOne({ id: req.params.id }); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ message: "error" }); }
  });

  return router;
};

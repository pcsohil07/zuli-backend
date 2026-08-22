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
    active: { type: Boolean, default: true },
  });
  const Rider = mongoose.models.Rider || mongoose.model("Rider", riderSchema);

  // --- CORS + optional shared-key auth for /delivery/* ---
  const KEY = process.env.DELIVERY_KEY || "";
  const OWNER_PIN = process.env.DELIVERY_OWNER_PIN || process.env.ADMIN_PASSWORD || "";
  router.use("/delivery", function (req, res, next) {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Headers", "Content-Type, x-delivery-key");
    res.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    if (KEY && req.get("x-delivery-key") !== KEY)
      return res.status(401).json({ message: "Unauthorized" });
    next();
  });

  // --- owner auth (verified on the server; works across ALL devices) ---
  // The owner password is your DELIVERY_OWNER_PIN, or ADMIN_PASSWORD if that
  // is not set. If neither is set, the dashboard is open (not recommended).
  router.get("/delivery/meta", function (req, res) {
    res.json({ ownerAuthRequired: !!OWNER_PIN });
  });
  router.post("/delivery/login", function (req, res) {
    const pin = req.body && req.body.pin != null ? String(req.body.pin) : "";
    if (!OWNER_PIN) return res.json({ ok: true, note: "no owner password set" });
    return res.json({ ok: pin === String(OWNER_PIN) });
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
  async function importWebsiteOrders() {
    if (!Order) return;
    const recent = await Order.find({}).sort({ createdAt: -1 }).limit(200).lean();
    for (const o of recent) {
      const id = "web_" + o.orderId;
      if (await DeliveryOrder.findOne({ id }).lean()) continue;
      const created = o.createdAt ? new Date(o.createdAt).getTime() : Date.now();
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
        status: "new",
        timeline: { new: created },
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

  // Upsert one order (manual add / status change / rider assign)
  router.post("/delivery/orders/:id", async function (req, res) {
    try {
      const data = req.body || {};
      data.id = req.params.id;
      data.updatedAt = Date.now();
      await DeliveryOrder.updateOne({ id: data.id }, { $set: data }, { upsert: true });
      res.json({ ok: true });
    } catch (e) { console.error(e); res.status(500).json({ message: "error" }); }
  });

  router.delete("/delivery/orders/:id", async function (req, res) {
    try { await DeliveryOrder.deleteOne({ id: req.params.id }); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ message: "error" }); }
  });

  // Riders
  router.get("/delivery/riders", async function (req, res) {
    try { res.json(await Rider.find({}).lean()); }
    catch (e) { res.status(500).json({ message: "error" }); }
  });
  router.post("/delivery/riders/:id", async function (req, res) {
    try {
      const data = req.body || {};
      data.id = req.params.id;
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

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const webpush = require("./webpush");

const app = express();
app.disable("x-powered-by");

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});

// ============================================================
// CONFIG
// ============================================================
const MONGO_URL = process.env.MONGO_URI;
const TOKEN_SECRET = process.env.TOKEN_SECRET;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

if (!MONGO_URL) {
  console.error("\u274c MONGO_URI missing");
  process.exit(1);
}
if (!TOKEN_SECRET) {
  console.error("\u274c TOKEN_SECRET missing \u2014 set it in your environment variables");
  process.exit(1);
}
if (!ADMIN_PASSWORD) {
  console.error("\u274c ADMIN_PASSWORD missing \u2014 set it in your environment variables");
  process.exit(1);
}

// ---- Web Push (VAPID) config: optional. Push is disabled until set. ----
const VAPID_PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY;
const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || "mailto:admin@zulicosmetics.app";
const PUSH_ENABLED = !!(VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY);
if (!PUSH_ENABLED) {
  console.warn("Push disabled - set VAPID_PUBLIC_KEY & VAPID_PRIVATE_KEY to enable notifications");
}

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB Connected \u2705"))
  .catch((err) => {
    console.error("DB Error \u274c:", err);
    process.exit(1);
  });

// ============================================================
// CORS — restrict to your storefront when ALLOWED_ORIGINS is set
// (Skip /delivery/* here so the delivery router manages its own CORS + x-delivery-key.)
// ============================================================
const storefrontCors = ALLOWED_ORIGINS.length
  ? cors({
      origin: function (origin, cb) {
        // allow same-origin / curl / server-to-server (no Origin header)
        if (!origin || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
        return cb(new Error("Not allowed by CORS"));
      },
    })
  : cors();

app.use((req, res, next) => {
  if (req.path && req.path.startsWith("/delivery")) return next();
  return storefrontCors(req, res, next);
});
app.use(express.json({ limit: "200kb" }));

// ============================================================
// TRUSTED PRICE CATALOG (source of truth for order totals)
// Generated from the storefront product list. The browser can
// never be trusted to send correct prices.
// ============================================================
const PRICE_MAP = new Map();
try {
  const raw = JSON.parse(
    fs.readFileSync(path.join(__dirname, "products.catalog.json"), "utf8")
  );
  raw.forEach((p) => PRICE_MAP.set(String(p.id), { price: Number(p.price), mrp: Number(p.mrp) }));
  console.log("Loaded price catalog \u2705 (" + PRICE_MAP.size + " products)");
} catch (e) {
  console.error("\u274c Could not load products.catalog.json", e);
  process.exit(1);
}

const DELIVERY_FEE = 50;
const FREE_DELIVERY_MIN = 499;
const FIRST_ORDER_DISCOUNT = 0.10;

// ============================================================
// AUTH HELPERS (HMAC token, no external dependency)
// ============================================================
function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", TOKEN_SECRET).update(body).digest("base64url");
  return body + "." + sig;
}

function verifyToken(token) {
  if (!token || token.indexOf(".") === -1) return null;
  const [body, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", TOKEN_SECRET).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (p.exp && Date.now() > p.exp) return null;
    return p;
  } catch (e) {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const payload = verifyToken(token);
  if (!payload || payload.role !== "admin") {
    return res.status(401).json({ message: "Unauthorized \u274c" });
  }
  next();
}

function safeTimingEqual(aStr, bStr) {
  const a = Buffer.from(String(aStr || ""));
  const b = Buffer.from(String(bStr || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Reusable in-memory sliding-window rate limiter with bounded pruning.
function createRateLimiter(opts) {
  const windowMs = (opts && opts.windowMs) || 15 * 60 * 1000;
  const max = (opts && opts.max) || 30;
  const message = (opts && opts.message) || "Too many requests. Try again later.";
  const buckets = new Map();
  let ops = 0;

  return function rateLimiter(req, res, next) {
    const ip = req.ip || "unknown";
    const now = Date.now();
    ops++;
    if (ops % 200 === 0 || buckets.size > 2000) {
      for (const [k, v] of buckets.entries()) {
        if (now - v.first > windowMs) buckets.delete(k);
      }
    }
    const rec = buckets.get(ip) || { count: 0, first: now };
    if (now - rec.first > windowMs) {
      rec.count = 0;
      rec.first = now;
    }
    if (rec.count >= max) {
      return res.status(429).json({ ok: false, success: false, message: message });
    }
    rec.count++;
    buckets.set(ip, rec);
    next();
  };
}

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many attempts. Try again later.",
});
const orderLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 12,
  message: "Too many orders placed from this network. Please wait a few minutes.",
});
const couponLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 30,
  message: "Too many coupon checks. Try again shortly.",
});
const lookupLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 40,
  message: "Too many lookup requests. Please wait a moment.",
});

app.set("trust proxy", 1); // Render sits behind a proxy; needed for req.ip

// ============================================================
// ADMIN LOGIN
// ============================================================
app.post("/admin/login", loginLimiter, (req, res) => {
  const { password } = req.body || {};
  if (typeof password !== "string" || password.length === 0) {
    return res.status(400).json({ message: "Password required" });
  }
  if (!safeTimingEqual(password, ADMIN_PASSWORD)) {
    return res.status(401).json({ message: "Incorrect password \u274c" });
  }
  const token = signToken({
    role: "admin",
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
  });
  res.json({ success: true, token });
});

// lets the admin page confirm a stored token is still valid
app.get("/admin/verify", requireAdmin, (req, res) => {
  res.json({ success: true });
});

// ============================================================
// ORDER MODEL
// ============================================================
const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, unique: true },
    items: Array,
    subtotal: Number,
    deliveryCharge: Number,
    total: Number,
    customerName: String,
    phone: String,
    address: String,
    landmark: String,
    city: String,
    pincode: String,
    discountApplied: Boolean,
    discountAmount: Number,
    discountType: { type: String, default: "none" },
    couponCode: { type: String, default: "" },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
app.use(require("./delivery-api")(mongoose, Order));

// ---- Push subscription model (one row per installed device) ----
const pushSubSchema = new mongoose.Schema(
  {
    endpoint: { type: String, unique: true },
    keys: { p256dh: String, auth: String },
    phone: String, // optional: lets us target order updates to a customer later
    ua: String,
  },
  { timestamps: true }
);
const PushSub = mongoose.models.PushSub || mongoose.model("PushSub", pushSubSchema);

// ---- Admin Push subscription model (order alerts even when app is closed) ----
const adminPushSubSchema = new mongoose.Schema(
  {
    endpoint: { type: String, unique: true },
    keys: { p256dh: String, auth: String },
    device: String,
    ua: String,
  },
  { timestamps: true }
);
const AdminPushSub =
  mongoose.models.AdminPushSub || mongoose.model("AdminPushSub", adminPushSubSchema);

// Tracks in-progress carts so we can send a gentle "you left items" reminder.
const abandonedCartSchema = new mongoose.Schema(
  {
    endpoint: { type: String, unique: true },
    keys: { p256dh: String, auth: String },
    phone: String,
    items: [{ name: String, qty: Number }],
    count: { type: Number, default: 0 },
    notified: { type: Boolean, default: false },
    ordered: { type: Boolean, default: false },
  },
  { timestamps: true }
);
const AbandonedCart =
  mongoose.models.AbandonedCart ||
  mongoose.model("AbandonedCart", abandonedCartSchema);

// ============================================================
// COUPON SYSTEM  (Amazon/Nykaa style: loss-proof + one number = one coupon)
// ============================================================
const couponSchema = new mongoose.Schema(
  {
    code: { type: String, unique: true, uppercase: true, trim: true },
    type: { type: String, enum: ["percent", "flat"], default: "percent" },
    value: { type: Number, default: 0 },        // percent (e.g. 10) OR flat rupees (e.g. 100)
    minOrder: { type: Number, default: 0 },     // minimum subtotal required
    maxDiscount: { type: Number, default: 0 },  // cap for % coupons (0 = no cap) -> protects margin
    active: { type: Boolean, default: true },
    firstOrderOnly: { type: Boolean, default: false },
    expiresAt: { type: Date, default: null },
    usedCount: { type: Number, default: 0 },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);
const Coupon = mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);

// One redemption row per (coupon, phone) -> enforces "one number = one coupon".
const couponRedemptionSchema = new mongoose.Schema(
  {
    code: { type: String, uppercase: true },
    phone: String,
    orderId: String,
    amount: Number,
  },
  { timestamps: true }
);
if (typeof couponRedemptionSchema.index === "function") {
  couponRedemptionSchema.index({ code: 1, phone: 1 }, { unique: true });
}
const CouponRedemption =
  mongoose.models.CouponRedemption ||
  mongoose.model("CouponRedemption", couponRedemptionSchema);

// Compute a coupon's discount against a subtotal, applying the margin cap.
function computeCouponDiscount(coupon, subtotal) {
  if (!coupon) return 0;
  let d = 0;
  if (coupon.type === "flat") {
    d = Math.round(coupon.value || 0);
  } else {
    d = Math.round((subtotal * (coupon.value || 0)) / 100);
    if (coupon.maxDiscount && coupon.maxDiscount > 0) d = Math.min(d, coupon.maxDiscount);
  }
  d = Math.min(d, subtotal); // never discount more than the cart is worth
  return Math.max(0, d);
}

// Validate a coupon for a phone + cart. Returns { ok, discount, message, coupon }.
// Does NOT redeem -- redemption happens atomically when the order is placed.
async function evaluateCoupon(code, cleanPhone, subtotal, hasExistingOrder) {
  const normalized = String(code || "").toUpperCase().trim();
  if (!normalized) return { ok: false, message: "Enter a coupon code" };
  const coupon = await Coupon.findOne({ code: normalized });
  if (!coupon || !coupon.active) return { ok: false, message: "Invalid coupon code" };
  if (coupon.expiresAt && coupon.expiresAt.getTime() < Date.now())
    return { ok: false, message: "This coupon has expired" };
  if (coupon.minOrder && subtotal < coupon.minOrder)
    return { ok: false, message: "Minimum order of Rs." + coupon.minOrder + " required for this coupon" };
  if (coupon.firstOrderOnly && hasExistingOrder)
    return { ok: false, message: "This coupon is only valid on your first order" };
  const already = await CouponRedemption.findOne({ code: normalized, phone: cleanPhone });
  if (already) return { ok: false, message: "You have already used this coupon" };
  const discount = computeCouponDiscount(coupon, subtotal);
  if (discount <= 0) return { ok: false, message: "This coupon can't be applied to your cart" };
  return { ok: true, discount: discount, code: normalized, coupon: coupon };
}

// Seed a few starter coupons the first time the server runs.
async function seedCoupons() {
  try {
    const count = await Coupon.estimatedDocumentCount();
    if (count > 0) return;
    await Coupon.insertMany([
      { code: "ZULI10", type: "percent", value: 10, minOrder: 0, maxDiscount: 150, active: true, firstOrderOnly: true, description: "10% off your first order (up to Rs.150)" },
      { code: "FESTIVE20", type: "percent", value: 20, minOrder: 499, maxDiscount: 200, active: true, description: "20% off orders Rs.499+ (up to Rs.200)" },
      { code: "FLAT100", type: "flat", value: 100, minOrder: 599, active: true, description: "Rs.100 off orders Rs.599+" },
    ]);
    console.log("Seeded starter coupons");
  } catch (e) {
    console.error("Coupon seed failed", e && e.message);
  }
}
seedCoupons();

// ---- Customer: validate/preview a coupon (no redemption) ----
app.post("/coupon/validate", couponLimiter, async (req, res) => {
  try {
    const { code, phone, items } = req.body || {};
    const cleanPhone = String(phone || "").replace(/\D/g, "").slice(-10);
    if (cleanPhone.length !== 10)
      return res.json({ ok: false, message: "Please verify your phone number first" });
    let subtotal = 0;
    if (Array.isArray(items)) {
      for (const raw of items) {
        const trusted = PRICE_MAP.get(String(raw && raw.id));
        const qty = Math.max(1, Math.min(50, parseInt(raw && raw.qty, 10) || 0));
        if (trusted) subtotal += trusted.price * qty;
      }
    }
    if (subtotal <= 0) return res.json({ ok: false, message: "Your cart is empty" });
    const hasExistingOrder = !!(await Order.findOne({
      phone: cleanPhone,
      status: { $ne: "Cancelled" },
    }).select("_id"));
    const result = await evaluateCoupon(code, cleanPhone, subtotal, hasExistingOrder);
    if (!result.ok) return res.json({ ok: false, message: result.message });
    return res.json({
      ok: true,
      code: result.code,
      discount: result.discount,
      message: "Coupon applied - you saved Rs." + result.discount + "!",
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, message: "Could not check coupon, please try again" });
  }
});

// ---- Admin: list / create-or-update / edit / delete coupons ----
app.get("/coupons", requireAdmin, async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();
    res.json({ coupons: coupons });
  } catch (e) {
    res.status(500).json({ message: "Could not load coupons" });
  }
});

app.post("/coupons", requireAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    const code = String(b.code || "").toUpperCase().trim().replace(/\s+/g, "");
    if (!code) return res.status(400).json({ message: "Coupon code is required" });
    const type = b.type === "flat" ? "flat" : "percent";
    const value = Math.max(0, Number(b.value) || 0);
    if (value <= 0) return res.status(400).json({ message: "Coupon value must be greater than 0" });
    if (type === "percent" && value > 90) {
      return res.status(400).json({ message: "Percent discount cannot exceed 90%" });
    }
    let expiresAt = null;
    if (b.expiresAt) {
      const parsedExp = new Date(b.expiresAt);
      if (isNaN(parsedExp.getTime())) {
        return res.status(400).json({ message: "Invalid expiry date" });
      }
      expiresAt = parsedExp;
    }
    const doc = {
      code: code,
      type: type,
      value: value,
      minOrder: Math.max(0, Number(b.minOrder) || 0),
      maxDiscount: Math.max(0, Number(b.maxDiscount) || 0),
      active: b.active !== false,
      firstOrderOnly: !!b.firstOrderOnly,
      expiresAt: expiresAt,
      description: String(b.description || "").slice(0, 160),
    };
    const coupon = await Coupon.findOneAndUpdate({ code: code }, doc, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
    res.json({ success: true, coupon: coupon });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Could not save coupon" });
  }
});

app.put("/coupons/:code", requireAdmin, async (req, res) => {
  try {
    const code = String(req.params.code || "").toUpperCase().trim();
    const b = req.body || {};
    const update = {};
    ["type", "value", "minOrder", "maxDiscount", "active", "firstOrderOnly", "description"].forEach(
      (k) => {
        if (k in b) update[k] = b[k];
      }
    );
    if ("expiresAt" in b) update.expiresAt = b.expiresAt ? new Date(b.expiresAt) : null;
    const coupon = await Coupon.findOneAndUpdate({ code: code }, update, { new: true });
    if (!coupon) return res.status(404).json({ message: "Coupon not found" });
    res.json({ success: true, coupon: coupon });
  } catch (e) {
    res.status(500).json({ message: "Could not update coupon" });
  }
});

app.delete("/coupons/:code", requireAdmin, async (req, res) => {
  try {
    const code = String(req.params.code || "").toUpperCase().trim();
    await Coupon.deleteOne({ code: code });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ message: "Could not delete coupon" });
  }
});

// ============================================================
// CHECK FIRST ORDER
// ============================================================
app.get("/check-first-order/:phone", async (req, res) => {
  try {
    const cleanPhone = req.params.phone.replace(/\D/g, "").slice(-10);
    const existingOrder = await Order.findOne({
      phone: cleanPhone,
      status: { $ne: "Cancelled" },
    });
    res.json({ firstOrder: !existingOrder });
  } catch (err) {
    res.status(500).json({ error: "Server error \u274c" });
  }
});

// ============================================================
// CREATE ORDER  — totals are recomputed server-side from the
// trusted catalog. Client-sent prices/totals are ignored.
// ============================================================
app.post("/order", orderLimiter, async (req, res) => {
  try {
    const {
      items,
      customerName,
      phone,
      address,
      landmark,
      city,
      pincode,
    } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "No items \u274c" });
    }
    if (items.length > 100) {
      return res.status(400).json({ message: "Too many items \u274c" });
    }
    if (!customerName || !phone || !address) {
      return res.status(400).json({ message: "Missing details \u274c" });
    }

    const cleanPhone = String(phone).replace(/\D/g, "").slice(-10);
    if (cleanPhone.length !== 10) {
      return res.status(400).json({ message: "Invalid phone \u274c" });
    }

    // ---- Rebuild the order from trusted prices ----
    let subtotal = 0;
    const safeItems = [];
    for (const raw of items) {
      const id = String(raw && raw.id);
      const qty = Math.max(1, Math.min(50, parseInt(raw && raw.qty, 10) || 0));
      const trusted = PRICE_MAP.get(id);
      if (!trusted) {
        return res.status(400).json({ message: "Unknown product in cart \u274c (id " + id + ")" });
      }
      subtotal += trusted.price * qty;
      safeItems.push({
        id: raw.id,
        name: raw.name,
        image: raw.image,
        qty: qty,
        price: trusted.price, // trusted, not client-supplied
        mrp: trusted.mrp,
      });
    }

    const deliveryCharge = subtotal < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;

    const finalOrderId =
      "ZULI-" + Date.now() + "-" + Math.floor(100 + Math.random() * 900);

    // Is this the customer's first (non-cancelled) order?
    const existingOrder = await Order.findOne({
      phone: cleanPhone,
      status: { $ne: "Cancelled" },
    }).select("_id");


    // 1) No automatic first-order discount anymore.
    //    All discounts must come from a coupon code (e.g. ZULI10 = first-order 10%).
    let firstOrderDiscount = 0;



    // 2) Coupon discount, verified server-side (one number = one coupon).
    let couponDiscount = 0;
    let appliedCoupon = null;
    if (req.body && req.body.couponCode) {
      const evalRes = await evaluateCoupon(
        req.body.couponCode,
        cleanPhone,
        subtotal,
        !!existingOrder
      );
      if (evalRes.ok) {
        couponDiscount = evalRes.discount;
        appliedCoupon = evalRes.coupon;
      }
    }

    // Never stack: the customer gets the single BEST discount (protects margin).
    let discount = Math.max(firstOrderDiscount, couponDiscount);
    let discountType = "none";
    if (discount > 0) {
      discountType =
        couponDiscount >= firstOrderDiscount && appliedCoupon
          ? "coupon"
          : "first_order";
    }

    // If the coupon wins, lock it to this phone BEFORE saving (un-cheatable).
    if (discountType === "coupon" && appliedCoupon) {
      try {
        await CouponRedemption.create({
          code: appliedCoupon.code,
          phone: cleanPhone,
          orderId: finalOrderId,
          amount: couponDiscount,
        });
      } catch (e) {
        if (e && e.code === 11000) {
          // Raced with another order: fall back to the first-order discount.
          couponDiscount = 0;
          appliedCoupon = null;
          discount = firstOrderDiscount;
          discountType = firstOrderDiscount > 0 ? "first_order" : "none";
        } else {
          throw e;
        }
      }
    }

    const finalTotal = subtotal + deliveryCharge - discount;

    const newOrder = new Order({
      orderId: finalOrderId,
      items: safeItems,
      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      total: finalTotal,
      customerName: String(customerName).slice(0, 120),
      phone: cleanPhone,
      address: String(address).slice(0, 500),
      landmark: landmark ? String(landmark).slice(0, 200) : "",
      city: city ? String(city).slice(0, 120) : "",
      pincode: pincode ? String(pincode).slice(0, 12) : "",
      discountApplied: discount > 0,
      discountAmount: discount,
      discountType: discountType,
      couponCode:
        discountType === "coupon" && appliedCoupon ? appliedCoupon.code : "",
    });

    try {
      await newOrder.save();
    } catch (saveErr) {
      // Roll back a coupon lock if the order failed to save.
      if (discountType === "coupon" && appliedCoupon) {
        CouponRedemption.deleteOne({
          code: appliedCoupon.code,
          phone: cleanPhone,
          orderId: finalOrderId,
        }).catch(() => {});
      }
      throw saveErr;
    }

    // Count a successful coupon redemption.
    if (discountType === "coupon" && appliedCoupon) {
      Coupon.updateOne(
        { _id: appliedCoupon._id },
        { $inc: { usedCount: 1 } }
      ).catch(() => {});
    }

    res.json({
      success: true,
      orderId: finalOrderId,
      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      discount: discount,
      finalTotal: finalTotal,
      discountApplied: discount > 0,
      discountType: discountType,
      couponCode:
        discountType === "coupon" && appliedCoupon ? appliedCoupon.code : "",
    });

    // Fire-and-forget: instant "order confirmed" buzz + admin alert + stop cart reminders.
    try {
      notifyPhone(cleanPhone, {
        title: "Order Confirmed \ud83c\udf89",
        body: "Thank you! We received your ZULI order " + finalOrderId + ". We'll ping you when it ships \ud83d\udc9b",
        url: "/track.html",
        icon: "/icons/icon-192.png",
      }).catch(() => {});
      notifyAdmins({
        title: "\ud83d\udecd New order \u00b7 \u20b9" + Math.round(finalTotal),
        body: String(customerName).slice(0, 60) + (city ? " \u00b7 " + String(city).slice(0, 40) : "") + " (" + safeItems.length + " item" + (safeItems.length === 1 ? "" : "s") + ")",
        tag: "order-" + finalOrderId,
        url: "./#orders/" + encodeURIComponent(String(newOrder._id || finalOrderId)),
      }).catch(() => {});
      AbandonedCart.updateMany({ phone: cleanPhone }, { ordered: true }).catch(() => {});
    } catch (e) {}
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(400).json({ message: "Duplicate order ID \u274c" });
    }
    console.error(error);
    res.status(500).json({ message: "Order error \u274c" });
  }
});

// ============================================================
// CUSTOMER: orders by phone + track
// (kept public so the storefront keeps working; see CHANGES notes)
// ============================================================
app.get("/orders-by-phone/:phone", lookupLimiter, async (req, res) => {
  try {
    const cleanPhone = req.params.phone.replace(/\D/g, "").slice(-10);
    const orders = await Order.find({ phone: cleanPhone }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching orders \u274c" });
  }
});

app.get("/track/:id", lookupLimiter, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id });
    if (!order) {
      return res.json({ success: false, message: "Order not found \u274c" });
    }
    res.json({
      success: true,
      orderId: order.orderId,
      createdAt: order.createdAt,
      status: order.status,
      items: order.items,
      subtotal: order.subtotal,
      deliveryCharge: order.deliveryCharge,
      total: order.total,
      customerName: order.customerName,
      phone: order.phone,
      address: order.address,
      landmark: order.landmark,
      city: order.city,
      pincode: order.pincode,
    });
  } catch (error) {
    res.json({ success: false, message: "Invalid Order ID \u274c" });
  }
});

app.get("/order", lookupLimiter, async (req, res) => {
  const { phone, orderId } = req.query;
  try {
    if (!phone || !orderId) return res.json([]);
    const cleanPhone = String(phone).replace(/\D/g, "").slice(-10);
    const order = await Order.findOne({ phone: cleanPhone, orderId: orderId });
    if (!order) return res.json([]);
    res.json([order]);
  } catch (err) {
    res.status(500).json({ message: "Server error \u274c" });
  }
});

// ============================================================
// ADMIN-ONLY ENDPOINTS (now protected)
// ============================================================
app.get("/orders", requireAdmin, async (req, res) => {
  try {
    const phone = req.query.phone;
    const orders = phone
      ? await Order.find({ phone }).sort({ _id: -1 })
      : await Order.find().sort({ _id: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

const VALID_ORDER_STATUSES = [
  "Pending",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];
const DELIVERY_STATUS_MAP = {
  Pending: "new",
  Shipped: "packed",
  "Out for Delivery": "out",
  Delivered: "delivered",
  Cancelled: "cancelled",
};

function isHexObjectId(id) {
  return /^[a-f0-9]{24}$/i.test(String(id || ""));
}

function syncDeliveryStatus(orderId, status) {
  const DeliveryOrder = mongoose.models && mongoose.models.DeliveryOrder;
  const dStatus = DELIVERY_STATUS_MAP[status];
  if (!DeliveryOrder || !orderId || !dStatus) return;
  const patch = { status: dStatus, updatedAt: Date.now() };
  if (dStatus === "delivered") patch.deliveredAt = Date.now();
  DeliveryOrder.updateOne({ id: "web_" + orderId }, { $set: patch }).catch(() => {});
}

app.delete("/order/:id", requireAdmin, async (req, res) => {
  try {
    const rawId = String(req.params.id || "").trim();
    let deleted = isHexObjectId(rawId) ? await Order.findByIdAndDelete(rawId) : null;
    if (!deleted && typeof Order.findOneAndDelete === "function") {
      deleted = await Order.findOneAndDelete({ orderId: rawId });
    }
    if (!deleted) {
      return res.status(404).json({ message: "Order not found" });
    }
    const DeliveryOrder = mongoose.models && mongoose.models.DeliveryOrder;
    if (DeliveryOrder && deleted.orderId) {
      DeliveryOrder.deleteOne({ id: "web_" + deleted.orderId }).catch(() => {});
    }
    res.json({ message: "Order deleted \u2705" });
  } catch (error) {
    res.status(500).json({ message: "Delete error" });
  }
});

async function sendPushBatch(Model, subs, payload, opts) {
  if (!PUSH_ENABLED || !subs || !subs.length) {
    return { total: subs ? subs.length : 0, sent: 0, removed: 0, failed: 0, statuses: [] };
  }
  const vapid = {
    publicKey: VAPID_PUBLIC_KEY,
    privateKey: VAPID_PRIVATE_KEY,
    subject: VAPID_SUBJECT,
  };
  const sendOpts = { vapid };
  if (opts && opts.urgency) sendOpts.urgency = opts.urgency;
  const body = typeof payload === "string" ? payload : JSON.stringify(payload);
  const dead = [];
  const statuses = [];
  let sent = 0,
    removed = 0,
    failed = 0;
  await Promise.all(
    subs.map((s) =>
      webpush
        .sendNotification({ endpoint: s.endpoint, keys: s.keys }, body, sendOpts)
        .then((r) => {
          statuses.push(r.statusCode || 0);
          if (r.gone) {
            dead.push(s.endpoint);
            removed++;
            console.warn("push gone (" + r.statusCode + ")");
          } else if (r.statusCode >= 200 && r.statusCode < 300) {
            sent++;
          } else {
            failed++;
            console.warn("push status " + r.statusCode + ":", String(r.body || "").slice(0, 140));
          }
        })
        .catch((err) => {
          failed++;
          statuses.push("err");
          console.warn("push error:", err && err.message);
        })
    )
  );
  if (dead.length && typeof Model.deleteMany === "function") {
    await Model.deleteMany({ endpoint: { $in: dead } }).catch(() => {});
  }
  return { total: subs.length, sent, removed, failed, statuses };
}

// Send a push to every device tied to one phone number. Safe no-op if push
// is disabled, the phone is empty, or that customer never enabled alerts.
async function notifyPhone(phone, payload) {
  if (!PUSH_ENABLED || !phone) return { sent: 0 };
  const clean = String(phone).replace(/\D/g, "").slice(-10);
  if (!clean) return { sent: 0 };
  const subs = await PushSub.find({ phone: clean });
  return sendPushBatch(PushSub, subs, payload, { urgency: "high" });
}

// Notify every subscribed admin device when a new order arrives.
async function notifyAdmins(payload) {
  if (!PUSH_ENABLED) return { total: 0, sent: 0, removed: 0, failed: 0, statuses: [] };
  const subs = await AdminPushSub.find();
  return sendPushBatch(AdminPushSub, subs, payload, { urgency: "high" });
}

// Friendly auto-messages sent to the customer when you change order status.
const ORDER_STATUS_MESSAGES = {
  Shipped: {
    title: "Order Shipped \ud83d\udce6",
    body: "Great news! Your ZULI order is on its way \ud83d\udc9b",
  },
  "Out for Delivery": {
    title: "Out for Delivery \ud83d\ude9a",
    body: "Your ZULI order arrives today \u2014 keep your phone handy!",
  },
  Delivered: {
    title: "Delivered \u2705",
    body: "Your ZULI order has arrived. Hope you love it \ud83d\udc95",
  },
  Cancelled: {
    title: "Order Cancelled",
    body: "Your ZULI order was cancelled. Questions? Tap to reach us.",
  },
};

app.put("/order/:id", requireAdmin, async (req, res) => {
  try {
    const rawId = String(req.params.id || "").trim();
    const { status } = req.body || {};
    const newStatus = status || "Pending";
    if (VALID_ORDER_STATUSES.indexOf(newStatus) < 0) {
      return res.status(400).json({ message: "Invalid order status" });
    }
    // findByIdAndUpdate returns the PRE-update doc, so order.status is the old one.
    let order = isHexObjectId(rawId)
      ? await Order.findByIdAndUpdate(rawId, { status: newStatus })
      : null;
    if (!order && typeof Order.findOneAndUpdate === "function") {
      order = await Order.findOneAndUpdate({ orderId: rawId }, { status: newStatus });
    }
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    syncDeliveryStatus(order.orderId, newStatus);
    res.json({ message: "Status updated \u2705" });

    // Fire-and-forget: auto-notify the customer on key status changes.
    try {
      if (order.phone && order.status !== newStatus) {
        const msg = ORDER_STATUS_MESSAGES[newStatus];
        if (msg) {
          notifyPhone(order.phone, {
            title: msg.title,
            body: msg.body,
            url: "/track.html",
            icon: "/icons/icon-192.png",
          }).catch(() => {});
        }
      }
    } catch (e) {}
  } catch (error) {
    res.status(500).json({ message: "Update error \u274c" });
  }
});

// ============================================================
// PUSH NOTIFICATIONS (self-contained web-push, no external deps)
// ============================================================

// Frontend fetches the VAPID public key so the browser can subscribe.
app.get("/push/public-key", (req, res) => {
  if (!PUSH_ENABLED) return res.status(503).json({ enabled: false });
  res.json({ enabled: true, publicKey: VAPID_PUBLIC_KEY });
});

// Save (or refresh) a browser push subscription.
app.post("/push/subscribe", async (req, res) => {
  try {
    const { subscription, phone } = req.body || {};
    if (!subscription || !subscription.endpoint || !subscription.keys) {
      return res.status(400).json({ message: "Invalid subscription" });
    }
    const cleanPhone = phone ? String(phone).replace(/\D/g, "").slice(-10) : "";
    await PushSub.findOneAndUpdate(
      { endpoint: subscription.endpoint },
      {
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
        },
        phone: cleanPhone,
        ua: String(req.headers["user-agent"] || "").slice(0, 200),
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json({ success: true });
  } catch (err) {
    console.error("push subscribe error:", err && err.message);
    res.status(500).json({ message: "Subscribe failed" });
  }
});

// Remove a subscription (user turned notifications off / uninstalled).
app.post("/push/unsubscribe", async (req, res) => {
  try {
    const { endpoint } = req.body || {};
    if (endpoint) await PushSub.deleteOne({ endpoint });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Unsubscribe failed" });
  }
});

// ADMIN: how many devices are subscribed.
app.get("/push/count", requireAdmin, async (req, res) => {
  try {
    res.json({ count: await PushSub.countDocuments() });
  } catch (e) {
    res.status(500).json({ count: 0 });
  }
});

// ADMIN: save or remove a device subscription for closed-app new-order alerts.
app.post("/admin/push/subscribe", requireAdmin, async (req, res) => {
  try {
    const { subscription, device } = req.body || {};
    if (!subscription || !subscription.endpoint || !subscription.keys) {
      return res.status(400).json({ message: "Invalid subscription" });
    }
    await AdminPushSub.findOneAndUpdate(
      { endpoint: subscription.endpoint },
      {
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
        },
        device: String(device || "").slice(0, 120),
        ua: String(req.headers["user-agent"] || "").slice(0, 200),
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json({ success: true });
  } catch (err) {
    console.error("admin push subscribe error:", err && err.message);
    res.status(500).json({ message: "Admin subscribe failed" });
  }
});

app.post("/admin/push/unsubscribe", requireAdmin, async (req, res) => {
  try {
    const { endpoint } = req.body || {};
    if (endpoint) await AdminPushSub.deleteOne({ endpoint });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Admin unsubscribe failed" });
  }
});

app.get("/admin/push/status", requireAdmin, async (req, res) => {
  try {
    const count = await AdminPushSub.countDocuments();
    res.json({ pushEnabled: PUSH_ENABLED, adminDevices: count });
  } catch (err) {
    res.status(500).json({ pushEnabled: PUSH_ENABLED, adminDevices: 0 });
  }
});

app.post("/admin/push/test", requireAdmin, async (req, res) => {
  if (!PUSH_ENABLED) {
    return res.status(503).json({ message: "Push not configured on server" });
  }
  try {
    const stats = await notifyAdmins({
      title: "\ud83d\udd14 ZULI Test Alert",
      body: "Closed-app order notifications are active on this device!",
      tag: "admin-test-" + Date.now(),
      url: "./#orders",
    });
    res.json(Object.assign({ success: true }, stats));
  } catch (err) {
    res.status(500).json({ message: "Test alert failed" });
  }
});

// ADMIN: broadcast a notification to every subscribed device.
app.post("/push/send", requireAdmin, async (req, res) => {
  if (!PUSH_ENABLED) {
    return res.status(503).json({ message: "Push not configured on server" });
  }
  try {
    const { title, body, url, icon } = req.body || {};
    if (!title || !body) {
      return res.status(400).json({ message: "Title and message are required" });
    }
    const safeUrl = url && /^(?:\/|https?:\/\/)/i.test(String(url).trim())
      ? String(url).trim().slice(0, 300)
      : "/";
    const safeIcon = icon && /^(?:\/|https?:\/\/)/i.test(String(icon).trim())
      ? String(icon).trim().slice(0, 300)
      : "/icons/icon-192.png";
    const payload = JSON.stringify({
      title: String(title).slice(0, 120),
      body: String(body).slice(0, 300),
      url: safeUrl,
      icon: safeIcon,
    });
    const subs = await PushSub.find();
    const stats = await sendPushBatch(PushSub, subs, payload);
    res.json(Object.assign({ success: true }, stats));
  } catch (err) {
    console.error("push send error:", err && err.message);
    res.status(500).json({ message: "Send failed" });
  }
});

// ============================================================
// ABANDONED CART REMINDERS (free, self-contained)
// ============================================================
const ABANDONED_DELAY_MS =
  Number(process.env.ABANDONED_DELAY_MS) || 2 * 60 * 60 * 1000; // 2 hours
let _lastCartScan = 0;

// Frontend calls this whenever the cart changes (only for devices with push on).
app.post("/cart/track", async (req, res) => {
  try {
    const { subscription, phone, items } = req.body || {};
    if (!subscription || !subscription.endpoint || !subscription.keys) {
      return res.status(400).json({ message: "No subscription" });
    }
    const list = Array.isArray(items)
      ? items.slice(0, 50).map((it) => ({
          name: String(it && it.name ? it.name : "item").slice(0, 120),
          qty: Number(it && it.qty) > 0 ? Number(it.qty) : 1,
        }))
      : [];
    let count = 0;
    list.forEach((it) => (count += it.qty));
    const cleanPhone = phone ? String(phone).replace(/\D/g, "").slice(-10) : "";

    if (count <= 0) {
      // Empty cart -> stop reminders for this device.
      await AbandonedCart.deleteOne({ endpoint: subscription.endpoint });
      return res.json({ success: true, tracking: false });
    }

    await AbandonedCart.findOneAndUpdate(
      { endpoint: subscription.endpoint },
      {
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
        },
        phone: cleanPhone,
        items: list,
        count: count,
        notified: false,
        ordered: false,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Opportunistically scan on real traffic (Render free tier sleeps when idle).
    maybeScanCarts();
    res.json({ success: true, tracking: true });
  } catch (err) {
    res.status(500).json({ message: "track failed" });
  }
});

// Send a reminder to every cart left untouched for ABANDONED_DELAY_MS.
async function runAbandonedCartScan() {
  if (!PUSH_ENABLED) return;
  const cutoff = new Date(Date.now() - ABANDONED_DELAY_MS);
  const carts = await AbandonedCart.find({
    notified: false,
    ordered: false,
    count: { $gt: 0 },
    updatedAt: { $lt: cutoff },
  }).limit(200);
  if (!carts.length) return;
  const vapid = {
    publicKey: VAPID_PUBLIC_KEY,
    privateKey: VAPID_PRIVATE_KEY,
    subject: VAPID_SUBJECT,
  };
  for (const c of carts) {
    const payload = JSON.stringify({
      title: "You left something behind \ud83d\udc84",
      body:
        c.count === 1
          ? "Your ZULI pick is still in your cart \u2014 grab it before it's gone!"
          : "Your " + c.count + " ZULI faves are waiting in your cart \u2014 checkout now!",
      url: "/cart.html",
      icon: "/icons/icon-192.png",
    });
    try {
      const r = await webpush.sendNotification(
        { endpoint: c.endpoint, keys: c.keys },
        payload,
        { vapid }
      );
      if (r.gone) {
        await AbandonedCart.deleteOne({ endpoint: c.endpoint });
        await PushSub.deleteOne({ endpoint: c.endpoint });
        continue;
      }
    } catch (e) {}
    c.notified = true;
    await c.save();
  }
}

// Throttled trigger so we don't scan on every single request.
function maybeScanCarts() {
  const now = Date.now();
  if (now - _lastCartScan < 5 * 60 * 1000) return;
  _lastCartScan = now;
  runAbandonedCartScan().catch(() => {});
}

// ============================================================
// HEALTH + START
// ============================================================
app.get("/", (req, res) => res.send("ZULI Backend Running \ud83d\ude80"));
app.get("/health", (req, res) => {
  res.json({
    ok: true,
    status: "up",
    dbReady: !!(mongoose.connection && mongoose.connection.readyState === 1),
    products: PRICE_MAP.size,
    pushEnabled: PUSH_ENABLED,
    uptimeSec: Math.round(process.uptime()),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));

// Background sweep for abandoned carts (runs while the server is awake).
setInterval(() => runAbandonedCartScan().catch(() => {}), 15 * 60 * 1000);

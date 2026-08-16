require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();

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

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB Connected \u2705"))
  .catch((err) => {
    console.error("DB Error \u274c:", err);
    process.exit(1);
  });

// ============================================================
// CORS — restrict to your storefront when ALLOWED_ORIGINS is set
// ============================================================
if (ALLOWED_ORIGINS.length) {
  app.use(
    cors({
      origin: function (origin, cb) {
        // allow same-origin / curl / server-to-server (no Origin header)
        if (!origin || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
        return cb(new Error("Not allowed by CORS"));
      },
    })
  );
} else {
  app.use(cors());
}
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

// crude in-memory brute-force guard for the admin login
const loginAttempts = new Map(); // ip -> { count, first }
function loginLimiter(req, res, next) {
  const ip = req.ip || "unknown";
  const now = Date.now();
  const rec = loginAttempts.get(ip) || { count: 0, first: now };
  if (now - rec.first > 15 * 60 * 1000) {
    rec.count = 0;
    rec.first = now;
  }
  if (rec.count >= 10) {
    return res.status(429).json({ message: "Too many attempts. Try again later." });
  }
  rec.count++;
  loginAttempts.set(ip, rec);
  next();
}

app.set("trust proxy", 1); // Render sits behind a proxy; needed for req.ip

// ============================================================
// ADMIN LOGIN
// ============================================================
app.post("/admin/login", loginLimiter, (req, res) => {
  const { password } = req.body || {};
  if (typeof password !== "string" || password.length === 0) {
    return res.status(400).json({ message: "Password required" });
  }
  const a = Buffer.from(password);
  const b = Buffer.from(ADMIN_PASSWORD);
  const ok = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!ok) {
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
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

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
app.post("/order", async (req, res) => {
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

    // first-order discount, verified server-side
    const existingOrder = await Order.findOne({
      phone: cleanPhone,
      status: { $ne: "Cancelled" },
    }).select("_id");

    let discount = 0;
    if (!existingOrder) {
      discount = Math.round((subtotal + deliveryCharge) * FIRST_ORDER_DISCOUNT);
    }

    const finalTotal = subtotal + deliveryCharge - discount;

    const finalOrderId =
      "ZULI-" + Date.now() + "-" + Math.floor(100 + Math.random() * 900);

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
    });

    await newOrder.save();

    res.json({
      success: true,
      orderId: finalOrderId,
      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      discount: discount,
      finalTotal: finalTotal,
      discountApplied: discount > 0,
    });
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
app.get("/orders-by-phone/:phone", async (req, res) => {
  try {
    const cleanPhone = req.params.phone.replace(/\D/g, "").slice(-10);
    const orders = await Order.find({ phone: cleanPhone }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching orders \u274c" });
  }
});

app.get("/track/:id", async (req, res) => {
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

app.get("/order", async (req, res) => {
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

app.delete("/order/:id", requireAdmin, async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted \u2705" });
  } catch (error) {
    res.status(500).json({ message: "Delete error" });
  }
});

app.put("/order/:id", requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    await Order.findByIdAndUpdate(req.params.id, { status: status || "Pending" });
    res.json({ message: "Status updated \u2705" });
  } catch (error) {
    res.status(500).json({ message: "Update error \u274c" });
  }
});

// ============================================================
// HEALTH + START
// ============================================================
app.get("/", (req, res) => res.send("ZULI Backend Running \ud83d\ude80"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));

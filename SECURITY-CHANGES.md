# ZULI backend — security hardening

## ⚠️ Before you deploy

Set these environment variables on Render (Dashboard → service → Environment).
The server now **refuses to start** without them, on purpose:

| Key | What it is |
|---|---|
| `MONGO_URI` | your existing MongoDB string (already set) |
| `TOKEN_SECRET` | **new** — signs admin sessions. Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `ADMIN_PASSWORD` | **new** — your admin dashboard password. Pick a strong one. |
| `ALLOWED_ORIGINS` | **new, optional** — `https://zulicosmetics.com,https://www.zulicosmetics.com`. Blank = allow all. |

A local `.env` was updated with generated values so you can test, but the real
secrets belong in Render's Environment tab. `.env` is **not** included in this zip
(it holds your live database password). Use `.env.example` as the template.

Upload `products.catalog.json` alongside `server.js` — the server needs it.

---

## What changed & why

### 1. Admin endpoints are now locked 🔒
Before, **anyone** could open these with no auth and read/delete/modify every
order (all your customers' names, phones, addresses):
- `GET /orders`
- `DELETE /order/:id`
- `PUT /order/:id`

Now they require `Authorization: Bearer <token>`. The token is an HMAC signed
with `TOKEN_SECRET`, expires in 12 hours, and is verified on every request.
A forged or edited token is rejected. No external library — uses Node's built-in
`crypto`, so nothing extra to install.

- **New:** `POST /admin/login` → `{ password }` returns a token (rate-limited to
  10 tries per 15 min per IP to stop brute force).
- **New:** `GET /admin/verify` → confirms a token is still valid.

### 2. Prices are recalculated on the server 💰
Before, `/order` trusted the `total` the browser sent — a customer could edit a
₹359 product to ₹1 in DevTools and check out for almost nothing.

Now the server:
- looks up every item's real price from `products.catalog.json` (520 products),
- recomputes subtotal, delivery (₹50 under ₹499, else free), and the 10%
  first-order discount **itself**,
- ignores whatever price/total the browser sends,
- rejects unknown product IDs and clamps quantities (1–50).

If you change prices in `products.js`, regenerate the catalog (see below).

### 3. Extra hardening
- CORS can be restricted to your domains via `ALLOWED_ORIGINS`.
- JSON body capped at 200 KB.
- Customer text fields length-capped before saving.

---

## Verified
A self-test (`selftest.js`) runs the real server against an in-memory DB and
checks 13 cases — all pass:
- unauthenticated / forged / tampered tokens → 401
- correct password → token → 200
- a ₹1 price-tamper attempt is corrected to the real ₹718
- delivery fee, first-order discount, and unknown-product rejection all correct

Run it yourself: `node selftest.js`

---

## Regenerating the price catalog (when prices change)
From the folder containing both the site and server, run the included
`build-catalog.js` (in the site zip root) pointing at `products.js`, or simply
re-run the one-liner your developer used. The catalog is plain JSON: `[{id,price,mrp}]`.

---

## 🟡 Still worth doing later (not blocking)
- `GET /orders-by-phone/:phone` and `GET /track/:id` are still public, so anyone
  who guesses a phone or order ID can see that order's details. Gating these
  behind the customer's OTP login would close it, but needs a frontend change,
  so I left them working as before.
- Move to a paid Render instance (or a keep-alive ping) to kill cold starts.

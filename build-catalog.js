/* Regenerate the trusted price catalog the server uses to validate order totals.
 *
 * Usage:  node build-catalog.js /path/to/products.js
 * Default input: ./products.js  (repo root, next to server.js)
 * Output: ./products.catalog.json  ->  [{ id, price, mrp }]
 *
 * Extracts BOTH the main `products` array AND the `under99Products` array,
 * because items in either can be added to the cart. Merges by id (main
 * `products` wins on conflict).
 *
 * SAFE-BY-DESIGN: this is wired to `prestart`, so it must NEVER crash a deploy.
 * If products.js is missing/unreadable, or parsing yields nothing, it warns
 * and exits 0 WITHOUT overwriting the existing products.catalog.json, so the
 * server keeps booting with the last-known-good catalog.
 */
const fs = require("fs");
const path = require("path");

const input = process.argv[2] || path.join(__dirname, "products.js");
const output = path.join(__dirname, "products.catalog.json");

function bail(msg) {
  console.warn("⚠️  build-catalog: " + msg + " — keeping existing products.catalog.json");
  process.exit(0); // exit 0 so `prestart` never blocks the server from starting
}

let s;
try {
  s = fs.readFileSync(input, "utf8");
} catch (e) {
  bail("could not read " + input);
}

// Extract a top-level array literal assigned to `const <varName> = [ ... ]`,
// respecting strings/escapes so brackets inside text don't confuse the scan.
function extractArray(varName) {
  const anchor = s.indexOf("const " + varName);
  if (anchor === -1) return [];
  const start = s.indexOf("[", anchor);
  if (start === -1) return [];
  let depth = 0, end = -1, inStr = false, q = "", esc = false;
  for (let i = start; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === q) inStr = false;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { inStr = true; q = c; continue; }
    if (c === "[") depth++;
    else if (c === "]") { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end === -1) return [];
  try {
    return eval(s.slice(start, end + 1));
  } catch (e) {
    return [];
  }
}

const products = extractArray("products");
const under99Products = extractArray("under99Products");

if (!products.length && !under99Products.length) {
  bail("parsed 0 products from " + input);
}

// Merge by id; the main catalog wins if an id appears in both.
const byId = new Map();
[...under99Products, ...products].forEach((x) => {
  if (x == null || x.id == null) return;
  const price = Number(x.price);
  if (!(price >= 0)) return; // skip malformed rows rather than write bad prices
  byId.set(String(x.id), {
    id: x.id,
    price: price,
    mrp: x.mrp == null ? price : Number(x.mrp),
  });
});

const cat = Array.from(byId.values());
if (!cat.length) {
  bail("no valid priced products after merge");
}

// Safety net: don't silently shrink the catalog by a lot (guards a bad edit).
try {
  if (fs.existsSync(output)) {
    const prev = JSON.parse(fs.readFileSync(output, "utf8"));
    if (Array.isArray(prev) && cat.length < prev.length * 0.5) {
      bail("new catalog (" + cat.length + ") is <50% of existing (" + prev.length + "); refusing to overwrite");
    }
  }
} catch (e) { /* ignore comparison errors, proceed to write */ }

fs.writeFileSync(output, JSON.stringify(cat));
console.log(
  "✅ build-catalog: wrote " + cat.length + " products (" + products.length +
  " main + " + under99Products.length + " under99) to products.catalog.json"
);

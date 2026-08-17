/* Regenerate the trusted price catalog the server uses to validate order totals.
 *
 * Usage:  node build-catalog.js /path/to/products.js
 * Default input: ../products.js  (adjust to wherever your storefront file is)
 * Output: ./products.catalog.json  ->  [{ id, price, mrp }]
 *
 * Run this whenever you change prices in products.js.
 */
const fs = require("fs");
const path = require("path");

const input = process.argv[2] || path.join(__dirname, "..", "products.js");
const output = path.join(__dirname, "products.catalog.json");

const s = fs.readFileSync(input, "utf8");
const start = s.indexOf("[", s.indexOf("const products"));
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
const products = eval(s.slice(start, end + 1));
const cat = products.map((x) => ({ id: x.id, price: x.price, mrp: x.mrp == null ? x.price : x.mrp }));
fs.writeFileSync(output, JSON.stringify(cat));
console.log("Wrote " + cat.length + " products to " + output);

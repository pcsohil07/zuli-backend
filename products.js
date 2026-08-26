// ============================================================
// 🛠️ EDIT ME — Homepage "Under ₹99" strip
// Put the product IDs you want to show on the HOME PAGE strip,
// in the exact order you want them to appear.
// Leave the list empty  []  to auto-show the cheapest items.
// Example: const HOME_UNDER99_IDS = [55, 120, 128, 130];
// (The full Under ₹99 PAGE always shows every product ₹99 & under.)
// ============================================================
const HOME_UNDER99_IDS = [264,282,134,412,120,165,224,330,438,397,164,269,55,170,270,363];

const products = [
  // ================== MAKEUP ==================


  // ----- Primer -----
  {
    id: 1,
    name: "Swiss Beauty Pro Prime Vitamin C & E Primer",
    price: 359,
    mrp: 399,
    category: "Makeup",
    subcategory: "Primer",
    desc: "Enriched with Vitamin C & E, this primer smoothens skin and gives a flawless base for makeup",
    bestseller: true,

    image: "images/swiss-primer1.jpg"
  },

  {
    id: 2,
    name: "Swiss Beauty Studio Finish Primer Matte & Poreless",
    price: 359,
    mrp: 399,
    category: "Makeup",
    subcategory: "Primer",
    desc: "Matte & poreless primer that smoothens skin and minimizes pores for flawless makeup base",
    bestseller: true,

    image: "images/swiss-primer2.jpg"
  },

  {
    id: 3,
    name: "SUGAR POP Perfecting Primer",
    price: 369,
    mrp: 399,
    category: "Makeup",
    subcategory: "Primer",
    desc: "Perfecting primer that smoothens skin and creates an even base for long-lasting makeup",
    bestseller: true,

    image: "images/sugar-primer3.jpg",

  },

  {
    id: 4,
    name: "MARS Hydra Glow Primer with Hyaluronic Acid & Vitamin E",
    price: 315,
    mrp: 349,
    category: "Makeup",
    subcategory: "Primer",
    desc: "Hydrating primer enriched with Hyaluronic Acid & Vitamin E for smooth, glowing and long-lasting makeup base",
    bestseller: true,

    image: "images/mp1.jpg"
  },

  {
    id: 5,
    name: "MARS Pore Cure Primer",
    price: 295,
    mrp: 329,
    category: "Makeup",
    subcategory: "Primer",
    desc: "Pore minimizing primer that smoothens skin and creates a flawless base for long-lasting makeup",
    bestseller: true,

    image: "images/mp2.jpg"
  },

  {
    id: 6,
    name: "Swiss Beauty Grip Power Primer",
    price: 399,
    mrp: 449,
    category: "Makeup",
    subcategory: "Primer",
    desc: "Strong grip primer that holds makeup for long hours and gives smooth, flawless base",
    bestseller: true,

    image: "images/grip-primer.jpg"
  },
  // ----- Foundation -----


{
  id: 7,
  name: "Swiss Beauty BB Foundation",
  price: 200,
  mrp: 229,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Lightweight liquid foundation with smooth finish",
  bestseller: true,

  image: "images/bb1.jpg",

  shades: [
    { code: "01", name: "Ivory", color: "#f5c6aa", image: "images/bb1.jpg" },
    { code: "02", name: "Beige", color: "#e0a889", image: "images/bb2.jpg" },
    { code: "03", name: "Natural", color: "#c6865c", image: "images/bb3.jpg" },
    { code: "04", name: "Warm Sand", color: "#a86f4b", image: "images/bb4.jpg" },
    { code: "05", name: "Caramel", color: "#8a5738", image: "images/bb5.jpg" },
    { code: "06", name: "Mocha", color: "#6b3f25", image: "images/bb6.jpg" }
  ]
},


{
  id: 8,
  name: "Swiss Beauty Primer Mousse Foundation",
  price: 450,
  mrp: 499,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Lightweight mousse foundation with primer effect for smooth matte finish",
  bestseller: true,

  // 👇 main image
  image: "images/mousse1.jpg",

  // 👇 shades
  shades: [
    { code: "01", name: "Ivory", color: "#f5c6aa", image: "images/mousse1.jpg" },
    { code: "02", name: "Beige", color: "#e0a889", image: "images/mousse2.jpg" },
    { code: "03", name: "Natural", color: "#c6865c", image: "images/mousse3.jpg" },
    { code: "04", name: "Warm Sand", color: "#a86f4b", image: "images/mousse4.jpg" },
    { code: "05", name: "Caramel", color: "#8a5738", image: "images/mousse5.jpg" },
    { code: "06", name: "Mocha", color: "#6b3f25", image: "images/mousse6.jpg" }
  ]
},

{
  id: 9,
  name: "SUGAR POP HD Liquid Foundation",
  price: 340,
  mrp: 399,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "HD liquid foundation with smooth coverage and natural finish",
  bestseller: true,

  image: "images/sp1.jpg"

},

{
  id: 10,
  name: "Hilary Rhoda Radiant BB Foundation",
  price: 219,
  mrp: 249,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Radiant BB foundation for natural glow and smooth skin finish",
  bestseller: true,

  // 👇 main image
  image: "images/hrbb1.jpg",

  // 👇 4 shades
  shades: [
    { code: "01", name: "Ivory", color: "#f5c6aa", image: "images/hrbb1.jpg" },
    { code: "02", name: "Beige", color: "#e0a889", image: "images/hrbb2.jpg" },
    { code: "03", name: "Natural", color: "#c6865c", image: "images/hrbb3.jpg" },
    { code: "04", name: "Warm Sand", color: "#a86f4b", image: "images/hrbb4.jpg" }
  ]
},

{
  id: 11,
  name: "Lakme Forever Matte Longwear Foundation with SPF 15 (Natural Marble)",
  price: 269,
  mrp: 299,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Longwear matte foundation with SPF 15 for smooth and oil-free finish",
  bestseller: true,

  image: "images/lakmefoun1.jpg"
},

{
  id: 12,
  name: "Lakme Forever Matte Longwear Foundation with SPF 15 (Natural Pearl)",
  price: 269,
  mrp: 299,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Longwear matte foundation with SPF 15 for smooth and oil-free finish",
  bestseller: true,

  image: "images/lakmefoun2.jpg"
},

{
  id: 13,
  name: "MARS Matte Mousse Foundation",
  price: 390,
  mrp: 429,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Matte mousse foundation for smooth coverage and long-lasting finish",
  bestseller: true,

  image: "images/mars1.jpg"
},

{
  id: 14,
  name: "MARS Maniac Foundation",
  price: 269,
  mrp: 299,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Lightweight foundation for smooth coverage and natural finish",
  bestseller: true,

  image: "images/mars2.jpg"
},

{
  id: 15,
  name: "MARS Illuminati Base Foundation",
  price: 290,
  mrp: 329,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Lightweight base foundation that gives smooth finish and radiant glow",
  bestseller: true,

  image: "images/mars3.jpg"
},

{
  id: 16,
  name: "Lakme Forever Matte Foundation With Vitamin E",
  price: 220,
  mrp: 225,
  category: "Makeup",
  subcategory: "Foundation",
  desc: "Lightweight oil-free liquid foundation enriched with Vitamin E and silicone that blends effortlessly",
  bestseller: true,

  image: "images/lakme2.jpg",

  shades: [
    {code: "01",name: "Natural Pearl",color: "#f1c6a8",image: "images/lakme2.jpg"},
    {code: "02", name: "Natural Shell",color: "#e0b090",image: "images/lakme3.jpg"}
  ]
},


// ----- Concealer -----

{
  id: 17,
  name: "Swiss Beauty Perfect Liquid Concealer",
  price: 225,
  mrp: 249,
  category: "Makeup",
  subcategory: "Concealer",
  desc: "High coverage liquid concealer that hides dark circles, spots and gives smooth flawless finish",
  bestseller: true,

  image: "images/swiss-concealer2.jpg",

shades: [
  { code: "02", name: "Sand Sable", color: "#f2c6a4", image: "images/swiss-concealer2.jpg" },
  { code: "03", name: "Light Moyen", color: "#e8b895", image: "images/swiss-concealer3.jpg" },
  { code: "04", name: "Medium Beige", color: "#d3a07a", image: "images/swiss-concealer4.jpg" },
  { code: "05", name: "Medium Moyen", color: "#bf8660", image: "images/swiss-concealer5.jpg" },
  { code: "11", name: "Creamy Beige", color: "#f6dbc2", image: "images/swiss-concealer11.jpg" },
  { code: "12", name: "Natural", color: "#b07a52", image: "images/swiss-concealer12.jpg" },
  { code: "13", name: "Classic Nude", color: "#94613f", image: "images/swiss-concealer13.jpg" }
]
},


{
  id: 18,
  name: "MARS Cancel Concealer SPF 50",
  price: 249,
  mrp: 279,
  category: "Makeup",
  subcategory: "Concealer",
  desc: "Lightweight full-coverage concealer with SPF 50 that hides dark circles, spots and gives a smooth natural finish",
  bestseller: true,

  image: "images/mars-concealer1.jpg",

  shades: [
    { code: "01", name: "Ivory Veil", color: "#f8dfcc", image: "images/mars-concealer1.jpg" },
    { code: "02", name: "Yellow Corrector", color: "#f2d96b", image: "images/mars-concealer2.jpg" },
    { code: "03", name: "Dreamy Beige", color: "#e9bc98", image: "images/mars-concealer3.jpg" },
    { code: "04", name: "Neutral Charm", color: "#d8a37f", image: "images/mars-concealer4.jpg" },
    { code: "05", name: "Sandstone", color: "#c78c66", image: "images/mars-concealer5.jpg" },
    { code: "06", name: "Honey Glow", color: "#b97852", image: "images/mars-concealer6.jpg" },
    { code: "07", name: "Caramel Charm", color: "#9f5f3d", image: "images/mars-concealer7.jpg" },
    { code: "08", name: "Espresso Elegance", color: "#6b3f25", image: "images/mars-concealer8.jpg" }
  ]
},

{
  id: 19,
  name: "Hilary Rhoda Hide It All Cover Concealer",
  price: 225,
  mrp: 249,
  category: "Makeup",
  subcategory: "Concealer",
  desc: "Full coverage concealer that effectively hides dark circles, blemishes and gives a smooth flawless finish",
  bestseller: true,

  image: "images/hilary-concealer1.jpg",



  shades: [
    { code: "01", name: "Ivory", color: "#f6dcd0", image: "images/hilary-concealer1.jpg" },
    { code: "02", name: "Fair", color: "#eac2a7", image: "images/hilary-concealer2.jpg" },
    { code: "03", name: "Natural", color: "#d09a78", image: "images/hilary-concealer3.jpg" },
    { code: "06", name: "Walnut", color: "#9b6a4a", image: "images/hilary-concealer6.jpg" }
  ]
},

/*compact powder*/

{
  id: 20,
  name: "Lakme Forever Matte Compact Powder",
  price: 235,
  mrp: 260,
  category: "Makeup",
  subcategory: "Compact Powder",
  desc: "Lightweight compact powder that gives a smooth matte finish, controls oil and keeps skin fresh all day",
  bestseller: true,

  image: "images/lakme-compact1.jpg"
},

{
  id: 21,
  name: "Swiss Beauty Everyday Matte Compact Powder SPF 10",
  price: 170,
  mrp: 199,
  category: "Makeup",
  subcategory: "Compact Powder",
  desc: "Everyday matte compact powder with SPF 10 and oil control formula that keeps skin shine-free and gives a smooth natural finish",
  bestseller: true,

  image: "images/swiss-compact2-1.jpg",

  shades: [
    { code: "01", name: "Ivory", color: "#f7d6bf", image: "images/swiss-compact2-1.jpg" },
    { code: "02", name: "Beige", color: "#d8a07a", image: "images/swiss-compact2-2.jpg" }
  ]
},

{
  id: 22,
  name: "Swiss Beauty Matte & Blur Balm Prep + Prime",
  price: 495,
  mrp: 549,
  category: "Makeup",
  subcategory: "Primer",
  desc: "Matte & blur balm that smoothens skin, minimizes pores and gives an oil-free look for up to 12 hours, creating a flawless base for long-lasting makeup",
  bestseller: true,

  image: "images/swiss-balm1.jpg"
},

{
  id: 23,
  name: "Hilary Rhoda BB 2 in 1 Compact Powder",
  price: 170,
  mrp: 199,
  category: "Makeup",
  subcategory: "Compact Powder",
  desc: "2 in 1 BB compact powder that provides smooth coverage, evens skin tone and gives a natural matte finish for everyday use",
  bestseller: true,

  image: "images/hr-compact2-2.jpg",



  shades: [
    { code: "02", name: "Natural", color: "#d6a889", image: "images/hr-compact2-2.jpg" },
    { code: "03", name: "Beige", color: "#c3926f", image: "images/hr-compact2-3.jpg" },
    { code: "04", name: "Sand", color: "#c3916b", image: "images/hr-compact2-4.jpg" }
  ]
},

{
  id: 24,
  name: "Swiss Beauty Oil Control Compact Powder",
  price: 360,
  mrp: 399,
  category: "Makeup",
  subcategory: "Compact Powder",
  desc: "Oil control compact powder that keeps skin shine-free, controls excess oil and gives a smooth matte finish for long hours",
  bestseller: true,

  image: "images/swiss-compact3-1.jpg",

  shades: [
    { code: "01", name: "Ivory", color: "#f7d6bf", image: "images/swiss-compact3-1.jpg" },
    { code: "03", name: "Natural", color: "#c99673", image: "images/swiss-compact3-3.jpg" },
    { code: "04", name: "Warm Beige", color: "#a86f4b", image: "images/swiss-compact3-4.jpg" }
  ]
},

{
  id: 25,
  name: "MARS Silky Skin Powder",
  price: 279,
  mrp: 310,
  category: "Makeup",
  subcategory: "Compact Powder",
  desc: "Silky skin powder that provides smooth coverage, controls oil and gives a soft matte finish for a flawless and lightweight feel",
  bestseller: true,

  image: "images/mars-powder2.jpg",

  shades: [
    { code: "02", name: "Natural", color: "#c99673", image: "images/mars-powder2.jpg" },
    { code: "03", name: "Beige", color: "#b9855f", image: "images/mars-powder3.jpg" }
  ]
},

{
  id: 26,
  name: "MARS Soft Shiny Skin Pressed Powder",
  price: 240,
  mrp: 266,
  category: "Makeup",
  subcategory: "Compact Powder",
  desc: "Pressed powder that gives a smooth and radiant finish, controls oil and enhances skin with a soft natural glow",
  bestseller: true,

  image: "images/mars-pressed2.jpg",

  shades: [
    { code: "02", name: "Natural", color: "#c99673", image: "images/mars-pressed2.jpg" },
    { code: "03", name: "Beige", color: "#b9855f", image: "images/mars-pressed3.jpg" }
  ]
},

/* Blush*/

{
  id: 27,
  name: "Swiss Beauty Cream It Up Blush with Shea Butter",
  price: 270,
  mrp: 299,
  category: "Makeup",
  subcategory: "Blush",
  desc: "Cream blush enriched with shea butter that blends easily, hydrates skin and gives a natural healthy glow with a soft dewy finish",
  bestseller: true,

  image: "images/swiss-blush1.jpg",

  shades: [
  { code: "01", name: "Rosy Cheeks", color: "#e48a8f", image: "images/swiss-blush1.jpg" },
  { code: "02", name: "Natural Flush", color: "#f2a093", image: "images/swiss-blush2.jpg" },
  { code: "03", name: "Cheeky Peach", color: "#f3a27f", image: "images/swiss-blush3.jpg" },
  { code: "04", name: "Copper Cheeks", color: "#c67a5a", image: "images/swiss-blush4.jpg" },
  { code: "05", name: "Cheek-O-Pink", color: "#c86a75", image: "images/swiss-blush5.jpg" }
],
featured:true
},

{
  id: 28,
  name: "Swiss Beauty Cream N Tint",
  price: 199,
  mrp: 219,
  category: "Makeup",
  subcategory: "Blush",
  desc: "Multi-use cream tint for lips and cheeks that blends easily, gives a natural flush of color and provides a lightweight, long-lasting finish",
  bestseller: true,

  badge: "3-in-1 Tint",

  image: "images/swiss-tint1.jpg",

  shades: [
    { code: "01", name: "Berry", color: "#b35c6a", image: "images/swiss-tint1.jpg" },
    { code: "02", name: "Cinnamon", color: "#a86f4b", image: "images/swiss-tint2.jpg" },
    { code: "03", name: "Coral", color: "#ff7f6a", image: "images/swiss-tint3.jpg" },
    { code: "04", name: "Rose", color: "#e36b7a", image: "images/swiss-tint4.jpg" }
  ]
},

{
  id: 29,
  name: "MARS Liquid Blush Night Glow",
  price: 270,
  mrp: 299,
  category: "Makeup",
  subcategory: "Blush",
  desc: "Liquid blush that blends effortlessly, gives a radiant night glow finish and adds a natural flush of color for a fresh and dewy look",
  bestseller: true,

  badge: "Glow Finish",

  image: "images/mars-liquid1.jpg",

shades: [
  { code: "01", name: "Dawn", color: "#e6a18c", image: "images/mars-liquid1.jpg" },
  { code: "02", name: "Twilight", color: "#b06a5a", image: "images/mars-liquid2.jpg" },
  { code: "03", name: "Sunkissed", color: "#f48a8a", image: "images/mars-liquid3.jpg" },
  { code: "04", name: "Horizon", color: "#b57a8a", image: "images/mars-liquid4.jpg" },
  { code: "05", name: "Dusk", color: "#c76a73", image: "images/mars-liquid5.jpg" },
  { code: "06", name: "Night Flow", color: "#7a3b3f", image: "images/mars-liquid6.jpg" }
]
},

{
  id: 30,
  name: "MARS Lip & Cheek Tint",
  price: 270,
  mrp: 299,
  category: "Makeup",
  subcategory: "Blush",
  desc: "Lightweight lip and cheek tint that blends easily, gives a natural flush of color and provides a long-lasting soft finish for everyday use",
  bestseller: true,

  badge: "2-in-1 Tint",

  image: "images/mars-tint1.jpg",

  shades: [
  { code: "01", name: "Dusty Rose", color: "#c06f7d", image: "images/mars-tint1.jpg" },
  { code: "02", name: "Sunset Coral", color: "#e98a6c", image: "images/mars-tint2.jpg" },
  { code: "04", name: "Ruby Red", color: "#a8322d", image: "images/mars-tint4.jpg" },
  { code: "06", name: "Dark Fuchsia", color: "#8c3f5f", image: "images/mars-tint6.jpg" }
]
},

{
  id: 31,
  name: "Hilary Rhoda Quick Cream Blush",
  price: 205,
  mrp: 229,
  category: "Makeup",
  subcategory: "Blush",
  desc: "Quick cream blush that blends effortlessly, gives a natural flush of color and provides a smooth dewy finish for a fresh everyday look",
  bestseller: true,

  image: "images/hr-blush1.jpg",

  shades: [
    { code: "01", name: "Peach Blossom", color: "#e7a38f", image: "images/hr-blush1.jpg" },
    { code: "02", name: "Mellow Coral", color: "#d88f79", image: "images/hr-blush2.jpg" },
    { code: "03", name: "Mauve Madness", color: "#b07a86", image: "images/hr-blush3.jpg" }
  ]
},

/*highlighter*/

{
  id: 32,
  name: "MARS Glow Fly Liquid Highlighter Enriched with Sunflower Seed Oil",
  price: 360,
  mrp: 399,
  category: "Makeup",
  subcategory: "Highlighter",
  desc: "Lightweight liquid highlighter enriched with sunflower seed oil that gives a radiant glow and blends effortlessly for a luminous finish",
  bestseller: true,

  image: "images/mars-highlighter1.jpg",



  shades: [
    { code: "01", name: "Winged Rose", color: "#e9a3a8", image: "images/mars-highlighter1.jpg" },
    { code: "03", name: "Winged Gold", color: "#d79a5a", image: "images/mars-highlighter3.jpg" }
  ]
},

/*Eyeshadow*/

{
  id: 33,
  name: "Swiss Beauty Awaken Eyeshadow Palette - Brewed Morning",
  price: 315,
  mrp: 349,
  category: "Makeup",
  subcategory: "Eyeshadow",
  desc: "Matte and shimmer eyeshadow palette with long-lasting formula that blends effortlessly and is perfect for everyday and glam looks",
  bestseller: true,

  image: "images/swiss-eyeshadow1.jpg"
},

{
  id: 34,
  name: "Swiss Beauty Awaken Eyeshadow Palette - Blooming Rose",
  price: 315,
  mrp: 349,
  category: "Makeup",
  subcategory: "Eyeshadow",
  desc: "Matte and shimmer eyeshadow palette with long-lasting formula that blends effortlessly and is perfect for everyday and glam looks",
  bestseller: true,

  image: "images/swiss-eyeshadow2.jpg"
},

/*Eyeliner*/

{
  id: 35,
  name: "Swiss Beauty Waterproof Bold Felt Tip Pen Eyeliner",
  price: 225,
  mrp: 249,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Waterproof and long-wearing felt tip pen eyeliner that delivers intense glossy black finish with precise application and smudge-proof performance",
  bestseller: true,

  image: "images/swiss-eyeliner1.jpg"
},

{
  id: 36,
  name: "Sugar Pop Waterproof Liquid Eyeliner",
  price: 295,
  mrp: 329,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Waterproof liquid eyeliner that delivers intense black color with smooth application and long-lasting smudge-proof finish",
  bestseller: true,

  image: "images/sugarpop-eyeliner1.jpg"
},

{
  id: 37,
  name: "Swiss Beauty Ultra Black Felt Tip Pen Eyeliner",
  price: 315,
  mrp: 349,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Ultra black felt tip pen eyeliner that delivers intense color with precise application and long-lasting smudge-proof finish",
  bestseller: true,

  image: "images/swiss-eyeliner2.jpg"
},

{
  id: 38,
  name: "Swiss Beauty Hi-Tech Superfine Waterproof Eyeliner",
  price: 250,
  mrp: 279,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Waterproof superfine liquid eyeliner with a precise thin brush that delivers intense black color and long-lasting smudge-proof finish",
  bestseller: true,

  image: "images/swiss-eyeliner3.jpg"
},

{
  id: 39,
  name: "Sugar Pop Matte Liquid Eyeliner",
  price: 198,
  mrp: 219,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Matte finish liquid eyeliner that delivers intense black color with smooth application and long-lasting smudge-proof wear",

  image: "images/sugarpop-eyeliner2.jpg"
},

{
  id: 40,
  name: "Hilary Rhoda Eye Callin Liquid Eyeliner",
  price: 205,
  mrp: 229,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Liquid eyeliner that delivers intense black color with smooth application and long-lasting smudge-proof finish for precise eye definition",

  image: "images/hilary-eyeliner1.jpg"
},

{
  id: 41,
  name: "MARS Eye Got This 24H Waterproof Eyeliner",
  price: 170,
  mrp: 199,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "24-hour waterproof eyeliner that delivers intense black color with smooth application and long-lasting smudge-proof wear",

  image: "images/mars-eyeliner2.jpg"
},

{
  id: 42,
  name: "MARS Free Flow Liquid Eyeliner",
  price: 205,
  mrp: 229,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Liquid eyeliner with a free-flow formula that ensures smooth application and delivers intense black color with long-lasting smudge-proof finish",

  image: "images/mars-eyeliner3.jpg"
},

{
  id: 43,
  name: "MARS Hyper Smooth Liquid Eyeliner",
  price: 170,
  mrp: 199,
  category: "Makeup",
  subcategory: "Eyeliner",
  desc: "Hyper smooth liquid eyeliner that glides effortlessly to deliver intense black color with precise application and long-lasting smudge-proof finish",

  image: "images/mars-eyeliner4.jpg"
},

/*mascara*/

{
  id: 44,
  name: "SWISS BEAUTY Super Lash Mascara Lift Curl Water Resistant ",
  price: 270,
  mrp: 299,
  category: "Makeup",
  subcategory: "Mascara",
  desc: "Waterproof super lash mascara that delivers bold volume, enhanced length, and intense black color with long-lasting smudge-proof wear",
  bestseller: true,

  badge: "Waterproof",

  image: "images/swiss-mascara1.jpg"
},

{
  id: 45,
  name: "MARS Silk Lengthening Smudge Proof Mascara (Jet Black)",
  price: 225,
  mrp: 249,
  category: "Makeup",
  subcategory: "Mascara",
  desc: "Nourishing waterproof mascara that lengthens and defines lashes with a silky smooth formula and intense black long-lasting finish",
  badge: "Waterproof",

  image: "images/mars-mascara1.jpg"
},

{
  id: 46,
  name: "Mars Ultra Curl Long lasting Forget Falsies Mascara (Jet Black)",
  price: 252,
  mrp: 279,
  category: "Makeup",
  subcategory: "Mascara",
  desc: "Volumizing mascara that gives a dramatic false-lash effect with intense black pigment and long-lasting smudge-proof performance",

  image: "images/mars-mascara2.jpg"
},

{
  id: 47,
  name: "MARS Double Trouble Volumizing and Lengthening Mascara 2-in-1 Mascara (Black)",
  price: 270,
  mrp: 299,
  category: "Makeup",
  subcategory: "Mascara",
  desc: "Dual-effect mascara that enhances lash length and volume with intense black pigment and a long-lasting smudge-proof formula",
  badge: "2-in-1 Mascara",
  image: "images/mars-mascara3.jpg"
},

/*Makeup Fixer*/

{
  id: 48,
  name: "Hilary Rhoda Ultimate  Waterproof Makeup Fixer",
  price: 205,
  mrp: 229,
  category: "Makeup",
  subcategory: "Makeup Fixer",
  desc: "Lightweight makeup fixer spray that keeps makeup fresh and long-lasting with a refreshing, smudge-proof finish",
  badge: "Waterproof",
  image: "images/hilary-fixer1.jpg"
},

{
  id: 49,
  name: "Swiss Beauty Natural Makeup Fixer With Vitamin E and Aloe Vera",
  price: 260,
  mrp: 289,
  category: "Makeup",
  subcategory: "Makeup Fixer",
  desc: "Refreshing makeup fixer infused with natural aloe vera and vitamin E that helps keep makeup long-lasting, hydrated, and smudge-proof",
  badge: "Long-Lasting",
  image: "images/swiss-fixer1.jpg"
},

{
  id: 50,
  name: "Swiss Beauty Round The Clock Makeup Setting Spray Enriched With Hyaluronic Acid primer",
  price: 295,
  mrp: 329,
  category: "Makeup",
  subcategory: "Makeup Fixer",
  desc: "Hydrating makeup setting spray enriched with hyaluronic acid that keeps makeup fresh, long-lasting, and smudge-proof throughout the day",

  image: "images/swiss-fixer2.jpg"
},

{
  id: 51,
  name: "MARS Long Lasting Budge Proof Oil Free Makeup fixer Seal The Deal Primer",
  price: 270,
  mrp: 299,
  category: "Makeup",
  subcategory: "Makeup Fixer",
  desc: "Alcohol-free makeup fixer with a dewy finish that keeps makeup fresh, hydrated, and long-lasting with a lightweight smudge-proof formula",
  badge: "Alcohol-free",
  image: "images/mars-fixer1.jpg"
},

{
  id: 52,
  name: "MARS Rose Essence Makeup Fixer Spray",
  price: 315,
  mrp: 349,
  category: "Makeup",
  subcategory: "Makeup Fixer",
  desc: "Rose essence infused makeup fixer spray that keeps makeup fresh, hydrated, and long-lasting with a lightweight refreshing finish",

  image: "images/mars-fixer2.jpg"
},

/*Makeup Remover*/

{
  id: 53,
  name: "Hilary Rhoda Makeup Remover Wipes With Aloe Vera Extract (25 Wipes)",
  price: 115,
  mrp: 129,
  category: "Makeup",
  subcategory: "Makeup Remover",
  desc: "Soft makeup remover wipes enriched with aloe vera extract that gently remove makeup, dirt, and impurities while keeping skin fresh and hydrated",
  badge: "25 Wipes",
  image: "images/hilary-remover1.jpg"
},

{
  id: 54,
  name: "Swiss Beauty Clean And Glow Makeup Remover Wipes With Green Tea & Calendula Extract (30 Wipes)",
  price: 115,
  mrp: 129,
  category: "Makeup",
  subcategory: "Makeup Remover",
  desc: "Gentle makeup remover wipes infused with green tea and calendula extract that effectively remove makeup, dirt, and impurities while keeping skin fresh and soothed",
  badge: "30 Wipes",
  image: "images/swiss-remover1.jpg"
},

/*facewipes*/

{
  id: 55,
  name: "Swiss Beauty Oil Free Sunscreen Wipes With Apple & Honey Extract (25 Pcs)",
  price: 81,
  mrp: 89,
  category: "Makeup",
  subcategory: "Face Wipes",
  desc: "Oil-free cleansing wipes enriched with apple and honey extract that help remove sunscreen, excess oil, and impurities while refreshing the skin",
  badge: "25 Pcs",

  image: "images/swiss-remover2.jpg"
},

{
  id: 56,
  name: "Swiss Beauty Gentle Clean Moisturizing Wipes With Natural Aloe Vera Extract (25 Pcs)",
  price: 81,
  mrp: 89,
  category: "Makeup",
  subcategory:  "Face Wipes",
  desc: "Moisturizing cleansing wipes enriched with natural aloe vera extract that gently remove dirt, makeup, and impurities while keeping skin soft and refreshed",
  badge: "25 Pcs",

  image: "images/swiss-remover3.jpg"
},

{
  id: 57,
  name: "Swiss Beauty Night Calming Refreshing Wipes With Natural Chamomile Extract",
  price: 81,
  mrp: 89,
  category: "Makeup",
  subcategory:  "Face Wipes",
  desc: "Refreshing cleansing wipes enriched with natural chamomile extract that gently remove makeup and impurities while soothing and calming the skin",
  badge: "25 Pcs",

  image: "images/swiss-remover4.jpg"
},

{
  id: 58,
  name: "Swiss Beauty Daily Essential Cleansing Wipes With Vitamins & Natural Lotus Extract",
  price: 81,
  mrp: 89,
  category: "Makeup",
  subcategory:  "Face Wipes",
  desc: "Daily cleansing wipes enriched with vitamins and natural lotus extract that gently remove makeup, dirt, and impurities while keeping skin fresh and nourished",
  badge: "25 Pcs",

  image: "images/swiss-remover5.jpg"
},



/*Strobe Cream*/

{
  id: 59,
  name: "Sotrue Strobe Cream Pink For Face Radiance",
  price: 250,
  mrp: 349,
  category: "Makeup",
  subcategory: "Strobe Cream",
  desc: "Multipurpose strobe cream that works as a highlighter, primer, and moisturizer to give an instant dewy glazed glow while boosting skin hydration for all skin types",
  badge: "Instant Glow",

  image: "images/sotrue-strobecream.jpg"
},

{
  id: 60,
  name: "Sotrue Strobe Cream Gold For Face Radiance",
  price: 250,
  mrp: 349,
  category: "Makeup",
  subcategory: "Strobe Cream",
  desc: "Multipurpose strobe cream that works as a highlighter, primer, and moisturizer to give an instant dewy glazed glow while boosting skin hydration for all skin types",
  badge: "Instant Glow",

  image: "images/sotrue-strobecream-gold.jpg"
},


{
  id: 61,
  name: "Hilary Rhoda Skin Shine Strobe Cream With Primer + Highlighter + Moisturizer",
  price: 225,
  mrp: 249,
  category: "Makeup",
  subcategory: "Strobe Cream",
  desc: "Lightweight hydrating strobe cream enriched with shea butter and hyaluronic acid that works as a primer, highlighter, and moisturizer to give skin an illuminating glowing makeup base",
  badge: "Skin Glow",

  image: "images/hilaryrhoda-strobecream-silver.jpg",

  shades: [
  {
    code: "01",
    name: "Sterling Silver",
    color: "#d7d4cf",
    image: "images/hilaryrhoda-strobecream-silver.jpg"
  },
  {
    code: "02",
    name: "Pink Champagne",
    color: "#d8b6b3",
    image: "images/hilaryrhoda-strobecream-pink.jpg"
  }
]
},


/*Fancy Jewelry*/
/*Neckless*/


{
  id: 62,
  name: "American Diamond Mint Green Stone Necklace Set",
  price: 1190,
  mrp: 1499,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium American diamond necklace set with elegant mint green stone detailing and matching earrings, perfect for weddings, parties and festive occasions.",
  bestseller: true,

  badge: "luxury",

  image: "images/necklace1.jpg"
},

{
  id: 63,
  name: "Traditional Green Kundan Choker Necklace Set",
  price: 650,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant traditional choker necklace set with green kundan stones, pearl detailing and matching earrings, perfect for weddings and festive occasions.",
  bestseller: true,

  badge: "Festive",

  image: "images/necklace2.jpg"
},

{
  id: 64,
  name: "American Diamond Pastel Stone Necklace Set",
  price: 630,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant American diamond necklace set with pastel pink and mint stone detailing, paired with matching earrings for festive and party looks.",
  bestseller: true,

  badge: "Festive",

  image: "images/necklace3.jpg"
},

{
  id: 65,
  name: "American Diamond Crystal Drop Necklace Set",
  price: 1260,
  mrp: 1599,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium American diamond necklace set with elegant crystal drop detailing and matching earrings, perfect for festive parties and elegant evening looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/necklace4.jpg"
},

{
  id: 66,
  name: "Traditional Multicolor Stone Necklace Set",
  price: 850,
  mrp: 1199,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant traditional necklace set with multicolor stone detailing, matching earrings and maang tikka, perfect for festive and ethnic looks.",
  bestseller: true,

  badge: "Festive",

  image: "images/necklace5.jpg"
},

{
  id: 67,
  name: "Traditional Ruby Stone Choker Necklace Set",
  price: 650,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Beautiful traditional choker necklace set with ruby stone detailing, matching earrings and maang tikka, perfect for festive and wedding occasions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/necklace6.jpg"
},

{
  id: 68,
  name: "American Diamond Bridal Necklace",
  price: 1650,
  mrp: 2199,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium American diamond bridal necklace with elegant crystal detailing and a luxurious silver finish, perfect for weddings, receptions and party wear.",
  bestseller: true,

  badge: "Luxury",

  image: "images/necklace7.jpg"
},

{
  id: 69,
  name: "American Diamond Pastel Drop Necklace Set",
  price: 630,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant American diamond necklace set with pastel green and pink drop stones, paired with matching earrings for festive and party wear looks.",
  bestseller: true,

  badge: "Festive",

  image: "images/necklace8.jpg"
},

{
  id: 70,
  name: "Traditional Lavender Stone Choker Necklace Set",
  price: 650,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant traditional choker necklace set with lavender stone detailing, matching earrings and maang tikka, perfect for festive and wedding occasions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/necklace9.jpg"
},

{
  id: 71,
  name: "American Diamond Floral Necklace Set",
  price: 540,
  mrp: 840,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant American diamond floral necklace set with matching earrings and a premium silver finish, perfect for festive parties and elegant evening looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/necklace10.jpg"
},

{
  id: 72,
  name: "Traditional Multicolor Kundan Choker Set",
  price: 630,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Beautiful traditional multicolor kundan choker set with matching earrings and maang tikka, perfect for festive celebrations and wedding functions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/necklace11.jpg"
},

{
  id: 73,
  name: "American Diamond Elegant Drop Necklace Set",
  price: 800,
  mrp: 1199,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium American diamond necklace set with elegant drop design and matching earrings, perfect for parties, festive occasions and elegant evening wear.",
  bestseller: true,
  featured:true,

  badge: "Luxury",

  image: "images/necklace12.jpg"
},

{
  id: 74,
  name: "American Diamond Lavender Jhumka Necklace Set",
  price: 480,
  mrp: 699,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant American diamond necklace set with lavender stone jhumka detailing, matching earrings and premium silver finish, perfect for festive and wedding occasions.",
  bestseller: true,

  badge: "Festive",

  image: "images/necklace13.jpg"
},

{
  id: 75,
  name: "Traditional Turquoise Stone Choker Necklace Set",
  price: 650,
  mrp: 899,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant traditional choker necklace set with turquoise stone detailing, matching earrings and maang tikka, perfect for festive and wedding occasions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/necklace14.jpg"
},

{
  id: 76,
  name: "American Diamond Bridal Necklace Set",
  price: 1730,
  mrp: 2199,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium American diamond bridal necklace set with matching earrings and maang tikka, designed for weddings, receptions and luxurious festive occasions.",
  bestseller: true,

  badge: "Luxury",

  image: "images/necklace15.jpg"
},

{
  id: 77,
  name: "Elegant Silver Diamond Necklace Set",
  price: 800,
  mrp: 1199,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium silver finish diamond necklace set with matching earrings, designed for parties, festive occasions and elegant traditional looks.",
  bestseller: true,

  badge: "Party Wear",

  image: "images/necklace16.jpg"
},

{
  id: 78,
  name: "Luxury Pastel Pink Bridal Choker Set",
  price: 1050,
  mrp: 1499,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Luxury bridal choker set with pastel pink stones, mint bead detailing, matching earrings and maang tikka, perfect for weddings and festive occasions.",
  bestseller: true,

  badge: "Party Wear",

  image: "images/necklace17.jpg"
},

{
  id: 79,
  name: "Royal Multicolor Kundan Bridal Choker Set",
  price: 990,
  mrp: 1399,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Elegant kundan bridal choker set with multicolor bead detailing, matching earrings and maang tikka, perfect for weddings, festive occasions and traditional wear.",
  bestseller: true,

  badge: "Wedding",

  image: "images/necklace18.jpg"
},

{
  id: 80,
  name: "Royal Multicolor Pearl Bridal Choker Set",
  price: 1190,
  mrp: 1699,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Premium bridal choker set with pearl detailing, multicolor beads, matching earrings and maang tikka, perfect for weddings, festive occasions and traditional outfits.",
  bestseller: true,

  badge: "Party Wear",

  image: "images/necklace19.jpg"
},
{
  id: 81,
  name: "Elegant Diamond Drop Necklace Set",
  price: 870,
  mrp: 1299,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Stylish diamond finish necklace set with matching designer earrings, perfect for parties, festive occasions and elegant traditional looks.",
  bestseller: false,

  badge: "Party Wear",

  image: "images/necklace20.jpg"
},
{
  id: 82,
  name: "Royal Multicolor Traditional Necklace Set",
  price: 850,
  mrp: 1299,
  category: "FancyJewelry",
  subcategory: "Necklace",
  desc: "Beautiful traditional necklace set with multicolor bead detailing, matching earrings and maang tikka, perfect for weddings, festive occasions and ethnic outfits.",
  bestseller: true,

  badge: "Festive",

  image: "images/necklace21.jpg"
},


/*Rani haar*/

{
  id: 83,
  name: "Traditional Peacock Mint Green Rani Haar Set",
  price: 495,
  mrp: 729,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Elegant traditional rani haar set with mint green peacock design detailing, pearl border finish and matching earrings, perfect for festive and wedding occasions.",
  bestseller: true,

  badge: "Festive",

  image: "images/ranihaar1.jpg"
},

{
  id: 84,
  name: "American Diamond Multicolor Bridal Rani Haar Set",
  price: 890,
  mrp: 1299,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "For bridal rani haar set with multicolor stone detailing, matching earrings and maang tikka, perfect for weddings and festive occasions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/ranihaar2.jpg"
},

{
  id: 85,
  name: "Traditional Pearl Pink Beads Rani Haar Set",
  price: 500,
  mrp: 799,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Beautiful traditional rani haar set with pearl layering, pink bead detailing and matching earrings, perfect for festive occasions and ethnic wear.",
  bestseller: true,

  badge: "Festive",

  image: "images/ranihaar3.jpg"
},

{
  id: 86,
  name: "Oxidised Peacock Red Beads Rani Haar",
  price: 790,
  mrp: 1099,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Stylish oxidised rani haar with peacock pendant detailing, red beads and elegant silver finish, perfect for festive occasions and traditional ethnic looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/ranihaar4.jpg"
},

{
  id: 87,
  name: "Traditional Floral Pearl Rani Haar Set",
  price: 790,
  mrp: 1199,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Elegant traditional rani haar set with floral enamel detailing, pearl layering and matching earrings, perfect for festive occasions and ethnic outfits.",
  bestseller: true,

  badge: "Festive",

  image: "images/ranihaar5.jpg"
},

{
  id: 88,
  name: "Traditional Temple Design Rani Haar Set",
  price: 420,
  mrp: 699,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Beautiful traditional temple design rani haar set with antique gold finish, stone detailing and matching jhumka earrings, perfect for festive and ethnic looks.",
  bestseller: true,

  badge: "Traditional",

  image: "images/ranihaar6.jpg"
},

{
  id: 89,
  name: "Traditional Pearl Green Pendant Rani Haar Set",
  price: 499,
  mrp: 799,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Elegant pearl layered rani haar set with green pendant detailing, pastel bead drops and matching earrings, perfect for festive and traditional occasions.",
  bestseller: true,

  badge: "Festive",

  image: "images/ranihaar7.jpg"
},

{
  id: 90,
  name: "Traditional Mint Stone Rani Haar Set",
  price: 499,
  mrp: 799,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Elegant traditional rani haar set with mint stone detailing, antique gold finish and matching earrings, perfect for festive occasions and ethnic wear.",
  bestseller: true,

  badge: "Traditional",

  image: "images/ranihaar8.jpg"
},

{
  id: 91,
  name: "Oxidised Red Beads Peacock Rani Haar",
  price: 720,
  mrp: 999,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Stylish oxidised rani haar with red bead layering, peacock design pendant and elegant silver finish, perfect for festive and traditional ethnic looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/ranihaar9.jpg"
},

{
  id: 92,
  name: "Oxidised Red Crystal Rani Haar",
  price: 320,
  mrp: 599,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Elegant oxidised rani haar with red crystal bead layering, traditional pendant detailing and silver finish, perfect for festive and ethnic outfits.",
  bestseller: true,

  badge: "Trending",

  image: "images/ranihaar10.jpg"
},

{
  id: 93,
  name: "Traditional Pearl Emerald Rani Haar Set",
  price: 890,
  mrp: 1299,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Beautiful traditional pearl layered rani haar set with emerald green stone detailing and matching earrings, perfect for weddings and festive occasions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/ranihaar11.jpg"
},

{
  id: 94,
  name: "Traditional Pearl Peacock Rani Haar Set",
  price: 520,
  mrp: 849,
  category: "FancyJewelry",
  subcategory: "Rani Haar",
  desc: "Elegant traditional pearl layered rani haar set with peacock design detailing and matching earrings, perfect for festive occasions and ethnic outfits.",
  bestseller: true,

  badge: "Traditional",

  image: "images/ranihaar12.jpg"
},

/*kamarband*/

{
  id: 95,
  name: "Traditional Pearl Multicolor Kamarband",
  price: 320,
  mrp: 599,
  category: "FancyJewelry",
  subcategory: "Kamarband",
  desc: "Elegant traditional kamarband with pearl detailing, multicolor bead accents and premium gold finish, perfect for festive occasions, saree looks and ethnic outfits.",
  bestseller: true,

  badge: "Traditional",

  image: "images/kamarband1.jpg"
},

{
  id: 96,
  name: "Elegant Silver Crystal Kamarband",
  price: 420,
  mrp: 699,
  category: "FancyJewelry",
  subcategory: "Kamarband",
  desc: "Premium silver crystal kamarband with sparkling stone detailing and elegant minimal design, perfect for saree looks, party wear and festive occasions.",
  bestseller: true,

  badge: "Party Wear",

  image: "images/kamarband2.jpg"
},

{
  id: 97,
  name: "Luxury Silver Diamond Kamarband",
  price: 650,
  mrp: 999,
  category: "FancyJewelry",
  subcategory: "Kamarband",
  desc: "Luxury silver finish kamarband with sparkling diamond-style crystal detailing and premium layered design, perfect for bridal looks, parties and festive occasions.",
  bestseller: true,

  badge: "Luxury",

  image: "images/kamarband3.jpg"
},

{
  id: 99,
  name: "Premium Layered Pearl Kamarband",
  price: 790,
  mrp: 1199,
  category: "FancyJewelry",
  subcategory: "Kamarband",
  desc: "Premium layered pearl kamarband with elegant gold finish and delicate hanging pearl detailing, perfect for bridal wear, festive occasions and luxurious ethnic looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/kamarband5.jpg"
},

/*Bahubali earings*/

{
  id: 100,
  name: "Multicolor Pearl Bhaubali Earrings",
  price: 320,
  mrp: 549,
  category: "FancyJewelry",
  subcategory: "Bhaubali Earrings",
  desc: "Elegant bhaubali earrings with multicolor stone detailing, pearl chain drops and premium jhumka design, perfect for festive occasions and traditional outfits.",
  bestseller: true,

  badge: "Festive",

  image: "images/bhaubali1.jpg"
},

{
  id: 101,
  name: "Luxury Crystal Pastel Bhaubali Earrings",
  price: 350,
  mrp: 699,
  category: "FancyJewelry",
  subcategory: "Bhaubali Earrings",
  desc: "Luxury crystal bhaubali earrings with pastel bead detailing, elegant jhumka drops and premium bridal finish, perfect for weddings and festive occasions.",
  bestseller: true,

  badge: "Luxury",

  image: "images/bhaubali2.jpg"
},

{
  id: 102,
  name: "Oxidised Multicolor Bhaubali Jhumka",
  price: 320,
  mrp: 599,
  category: "FancyJewelry",
  subcategory: "Bhaubali Earrings",
  desc: "Stylish oxidised bhaubali jhumka earrings with multicolor enamel detailing and traditional silver finish, perfect for festive and ethnic looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/bhaubali3.jpg"
},

{
  id: 103,
  name: "Royal Pearl Silver Bhaubali Earrings",
  price: 245,
  mrp: 470,
  category: "FancyJewelry",
  subcategory: "Bhaubali Earrings",
  desc: "Royal silver bhaubali earrings with layered pearl chains, floral crystal detailing and premium jhumka finish, perfect for bridal and festive occasions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/bhaubali4.jpg"
},

{
  id: 104,
  name: "Traditional Pearl Multicolor Bhaubali Earrings",
  price: 265,
  mrp: 549,
  category: "FancyJewelry",
  subcategory: "Bhaubali Earrings",
  desc: "Traditional bhaubali earrings with multicolor stone floral detailing, pearl chain drops and elegant gold finish, perfect for festive and wedding wear.",
  bestseller: true,

  badge: "Festive",

  image: "images/bhaubali5.jpg"
},

/*kaanchain*/

{
  id: 105,
  name: "Traditional Pearl Floral Kaan Chain",
  price: 190,
  mrp: 349,
  category: "FancyJewelry",
  subcategory: "Kaan Chain",
  desc: "Elegant traditional kaan chain with floral pearl detailing and lightweight gold finish, perfect for festive occasions, lehenga looks and ethnic styling.",
  bestseller: true,

  badge: "Traditional",

  image: "images/kaanchain1.jpg"
},

{
  id: 106,
  name: "Luxury Crystal Bridal Kaan Chain",
  price: 190,
  mrp: 499,
  category: "FancyJewelry",
  subcategory: "Kaan Chain",
  desc: "Luxury bridal kaan chain with sparkling crystal detailing and premium layered design, perfect for weddings, receptions and royal festive looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/kaanchain2.jpg"
},

{
  id: 107,
  name: "Layered Pearl Gold Kaan Chain",
  price: 120,
  mrp: 399,
  category: "FancyJewelry",
  subcategory: "Kaan Chain",
  desc: "Elegant layered pearl kaan chain with delicate gold finish and minimal traditional design, perfect for saree looks, festive occasions and ethnic outfits.",
  bestseller: true,

  badge: "Festive",

  image: "images/kaanchain3.jpg"
},

/*calera*/


{
  id: 108,
  name: "Traditional Pearl Bridal Kalire",
  price: 300,
  mrp: 599,
  category: "FancyJewelry",
  subcategory: "Kalire",
  desc: "Beautiful traditional bridal kalire with pearl detailing, red crystal accents and premium gold finish, perfect for weddings, haldi and bridal functions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/kalire1.jpg"
},

{
  id: 109,
  name: "Pearl Hoop Bridal Kalire",
  price: 390,
  mrp: 699,
  category: "FancyJewelry",
  subcategory: "Kalire",
  desc: "Elegant hoop style bridal kalire with pearl chain detailing, jhumka drops and premium gold finish, perfect for weddings and festive bridal looks.",
  bestseller: true,

  badge: "Wedding",

  image: "images/kalire2.jpg"
},

{
  id: 110,
  name: "Traditional Pearl Dome Kalire",
  price: 340,
  mrp: 649,
  category: "FancyJewelry",
  subcategory: "Kalire",
  desc: "Beautiful traditional pearl kalire with layered dome detailing and elegant gold finish, perfect for bridal functions, mehndi and festive occasions.",
  bestseller: true,

  badge: "Traditional",

  image: "images/kalire3.jpg"
},


{
  id: 111,
  name: "Royal Golden Bridal Kalire",
  price: 1150,
  mrp: 1699,
  category: "FancyJewelry",
  subcategory: "Kalire",
  desc: "Royal bridal kalire with intricate golden craftsmanship, layered hanging domes and luxurious traditional design, perfect for grand wedding looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/kalire4.jpg"
},

{
  id: 112,
  name: "Crystal Floral Hanging Kalire",
  price: 480,
  mrp: 799,
  category: "FancyJewelry",
  subcategory: "Kalire",
  desc: "Stylish floral hanging kalire with crystal tassel detailing and elegant gold finish, perfect for bridal wear, festive looks and modern ethnic styling.",
  bestseller: true,

  badge: "Trending",

  image: "images/kalire5.jpg"
},

/*Haldi Mehndi Set*/

{
  id: 113,
  name: "Yellow Floral Haldi Mehndi Set",
  price: 350,
  mrp: 649,
  category: "FancyJewelry",
  subcategory: "Haldi Mehndi Set",
  desc: "Beautiful yellow floral haldi mehndi jewelry set with matching bangles, earrings and maang tikka, perfect for bridal haldi and mehndi ceremonies.",
  bestseller: true,

  badge: "Haldi Special",

  image: "images/haldi1.jpg"
},

{
  id: 114,
  name: "Shell Floral Haldi Jewelry Set",
  price: 350,
  mrp: 699,
  category: "FancyJewelry",
  subcategory: "Haldi Mehndi Set",
  desc: "Elegant shell and floral haldi jewelry set with pearl detailing and matching accessories, perfect for mehndi, haldi and festive bridal looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/haldi2.jpg"
},

{
  id: 115,
  name: "Royal Yellow Bridal Mehndi Set",
  price: 360,
  mrp: 749,
  category: "FancyJewelry",
  subcategory: "Haldi Mehndi Set",
  desc: "Royal yellow bridal mehndi set with floral pearl detailing and customised dulhaniya earrings, perfect for bridal haldi and wedding functions.",
  bestseller: true,

  badge: "Wedding",

  image: "images/haldi3.jpg"
},

{
  id: 116,
  name: "Premium Floral Pearl Haldi Set",
  price: 360,
  mrp: 749,
  category: "FancyJewelry",
  subcategory: "Haldi Mehndi Set",
  desc: "Premium floral pearl haldi jewelry set with vibrant yellow flower detailing and elegant bridal styling, perfect for festive and mehndi occasions.",
  bestseller: true,

  badge: "Festive",

  image: "images/haldi4.jpg"
},

{
  id: 117,
  name: "Designer Shell Flower Mehndi Set",
  price: 290,
  mrp: 599,
  category: "FancyJewelry",
  subcategory: "Haldi Mehndi Set",
  desc: "Designer shell flower mehndi jewelry set with floral detailing and matching bridal accessories, perfect for haldi ceremonies and festive styling.",
  bestseller: true,

  badge: "Trending",

  image: "images/haldi5.jpg"
},

/*Hair Accessories*/

{
  id: 118,
  name: "Pearl Bow Hair Clips Set",
  price: 165,
  mrp: 349,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Elegant pearl bow hair clips set with hanging pearl tassels and premium finish, perfect for parties, weddings and stylish hairstyles.",
  bestseller: true,

  badge: "Trending",

  image: "images/hair1.jpg"
},

{
  id: 119,
  name: "Pastel Floral Hair Clip Set",
  price: 165,
  mrp: 329,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Beautiful pastel floral hair clips with crystal detailing and elegant flower design, perfect for casual styling, parties and cute aesthetic looks.",
  bestseller: true,

  badge: "Cute",

  image: "images/hair2.jpg"
},

{
  id: 120,
  name: "Crystal Flower Bridal Hair Vine",
  price: 45,
  mrp: 149,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Stylish crystal flower bridal hair vine with pearl detailing and elegant silver finish, perfect for bridal hairstyles and wedding functions.",
  bestseller: true,

  badge: "Bridal",

  image: "images/hair3.jpg"
},

{
  id: 121,
  name: "Silver Butterfly Hair Vine",
  price: 145,
  mrp: 299,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Elegant silver butterfly hair vine with sparkling crystal detailing, perfect for bridal buns, receptions and party hairstyles.",
  bestseller: true,

  badge: "Luxury",

  image: "images/hair4.jpg"
},

{
  id: 122,
  name: "Diamond Heart Hair Gems Sticker",
  price: 110,
  mrp: 249,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Trendy diamond heart hair gems sticker set with sparkling crystal design, perfect for party looks, concerts and stylish hair styling.",
  bestseller: true,

  badge: "Trending",

  image: "images/hair5.jpg"
},

{
  id: 123,
  name: "Pink Crystal Floral Hair Vine",
  price: 120,
  mrp: 299,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Premium pink crystal floral hair vine with elegant bridal design and sparkling detailing, perfect for weddings and festive hairstyles.",
  bestseller: true,

  badge: "Bridal",

  image: "images/hair6.jpg"
},

{
  id: 124,
  name: "Golden Pearl Bridal Hair Comb",
  price: 145,
  mrp: 349,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Luxury golden pearl bridal hair comb with floral crystal detailing, perfect for bridal buns, receptions and elegant wedding hairstyles.",
  bestseller: true,

  badge: "Wedding",


  image: "images/hair7.jpg"
},

{
  id: 125,
  name: "White Crystal Floral Hair Clip",
  price: 120,
  mrp: 299,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Elegant white crystal floral hair clip with pearl detailing and premium bridal styling, perfect for weddings and special occasions.",
  bestseller: true,

  badge: "Elegant",

  image: "images/hair8.jpg"
},


 /*hair band*/

{
  id: 126,
  name: "Luxury Crystal Rose Gold Hair Band",
  price: 185,
  mrp: 399,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Elegant rose gold hair band with sparkling crystal detailing and premium crown-inspired design, perfect for parties, bridal looks and festive hairstyles.",
  bestseller: true,

  badge: "Luxury",

  image: "images/hairband1.jpg"
},

{
  id: 127,
  name: "Princess Crystal Crown Hair Band",
  price: 185,
  mrp: 399,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Elegant princess crown hair band with sparkling crystal detailing and premium rose gold finish, perfect for birthdays, parties and cute princess looks.",
  bestseller: true,

  badge: "Princess",

  image: "images/hairband2.jpg"
},

{
  id: 128,
  name: "Cute Pink Bow Hair Band",
  price: 45,
  mrp: 149,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Cute pink bow hair band with lace detailing and soft pom-pom tassels, perfect for kids styling, birthdays and aesthetic looks.",
  bestseller: true,

  badge: "Cute",

  image: "images/hairband3.jpg"
},

{
  id: 129,
  name: "Kawaii Purple Bow Hair Band",
  price: 85,
  mrp: 199,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Adorable kawaii purple bow hair band with cute cartoon detailing and soft ribbon styling, perfect for aesthetic outfits and cute party looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/hairband4.jpg"
},

{
  id: 130,
  name: "Golden Floral Crystal Hair Band",
  price: 85,
  mrp: 249,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Elegant golden floral hair band with crystal bead detailing and premium handcrafted design, perfect for weddings and festive hairstyles.",
  bestseller: true,

  badge: "Elegant",

  image: "images/hairband5.jpg"
},

{
  id: 131,
  name: "Pink Crystal Beads Hair Band",
  price: 85,
  mrp: 249,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Stylish pink crystal beads hair band with soft pastel detailing and sparkling finish, perfect for parties and aesthetic hairstyles.",
  bestseller: true,

  badge: "Cute",

  image: "images/hairband6.jpg"
},

{
  id: 132,
  name: "Silver Traditional Jhumka Hair Band",
  price: 110,
  mrp: 299,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Traditional silver hair band with multicolor stone detailing and hanging jhumka charm, perfect for festive occasions and ethnic styling.",
  bestseller: true,

  badge: "Traditional",

  image: "images/hairband7.jpg"
},

{
  id: 133,
  name: "Golden Traditional Jhumka Hair Band",
  price: 110,
  mrp: 299,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Beautiful golden traditional hair band with colorful stone detailing and elegant hanging jhumka charm, perfect for festive and ethnic looks.",
  bestseller: true,

  badge: "Festive",

  image: "images/hairband8.jpg"
},

{
  id: 134,
  name: "Pearl Crystal Designer Hair Band",
  price: 35,
  mrp: 149,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Elegant pearl crystal designer hair band with premium floral detailing and stylish finish, perfect for parties, weddings and everyday glam looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/hairband9.jpg"
},

/*dailybeauty*/

/*kajal*/

{
  id: 135,
  name: "Lakme Eyeconic Kajal Deep Black",
  price: 189,
  mrp: 210,
  category: "DailyBeauty",
  subcategory: "Kajal",
  desc: "Smudge-proof and waterproof deep black kajal with smooth glide formula that delivers intense eye definition and long-lasting wear for everyday use.",
  bestseller: true,

  badge: "Waterproof",

  image: "images/kajal1.jpg"
},

{
  id: 136,
  name: "Lotus Colorkick Intense Color Kajal Jet Black",
  price: 179,
  mrp: 199,
  category: "DailyBeauty",
  subcategory: "Kajal",
  desc: "Intense jet black kajal with smooth glide formula and 8-hour long-lasting stay that gives bold eye definition with smudge-resistant finish.",
  bestseller: true,

  badge: "8H Stay",

  image: "images/kajal2.jpg"
},

{
  id: 137,
  name: "MARS Kohl Of Fame Kajal",
  price: 159,
  mrp: 179,
  category: "DailyBeauty",
  subcategory: "Kajal",
  desc: "Highly pigmented deep black kajal with smooth glide formula that delivers bold eye definition, smudge-proof wear and long-lasting intense color.",
  bestseller: true,

  badge: "Smudge Proof",

  image: "images/kajal3.jpg"
},

{
  id: 138,
  name: "Swiss Beauty Kohl Kajal Sharpenable",
  price: 239,
  mrp: 269,
  category: "DailyBeauty",
  subcategory: "Kajal",
  desc: "Sharpenable deep black kohl kajal with creamy smooth texture that delivers precise application, intense pigmentation and long-lasting eye definition.",
  bestseller: true,

  badge: "Intense Black",

  image: "images/kajal4.jpg"
},

{
  id: 139,
  name: "Blue Heaven 2X Intense Black Kajal & Eyeliner",
  price: 135,
  mrp: 150,
  category: "DailyBeauty",
  subcategory: "Kajal",
  desc: "2-in-1 kajal and eyeliner with intense black pigment, smooth glide formula and long-lasting smudge-resistant finish for bold eye looks.",
  bestseller: true,

  badge: "2-in-1",

  image: "images/kajal5.jpg"
},


/*lipstick*/

{
  id: 140,
  name: "Swiss Beauty Stay Maxx Lip Crayon",
  price: 270,
  mrp: 299,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Ultra matte lip crayon with waterproof and smudge-proof formula that delivers rich color payoff, lightweight comfortable wear and long-lasting 12-hour stay.",
  bestseller: true,

  badge: "12H Stay",

  image: "images/staymaxx1.jpg",

  shades: [
    { code: "01", name: "Orange Red", color: "#dc604f", image: "images/staymaxx1.jpg" },
    { code: "02", name: "Smoke Red", color: "#b53b43", image: "images/staymaxx2.jpg" },
    { code: "03", name: "Red Letter", color: "#c23640", image: "images/staymaxx3.jpg" },
    { code: "04", name: "Red Flag", color: "#c84851", image: "images/staymaxx4.jpg" },
    { code: "05", name: "Hot Red", color: "#c53a43", image: "images/staymaxx5.jpg" },
    { code: "06", name: "Bloodshot Maroon", color: "#742b38", image: "images/staymaxx6.jpg" },
    { code: "07", name: "Pink Rose", color: "#a95576", image: "images/staymaxx7.jpg" },
    { code: "08", name: "Plum Pick", color: "#934d7c", image: "images/staymaxx8.jpg" },

    { code: "09", name: "Fuchsia Pink", color: "#d2448c", image: "images/staymaxx9.jpg" },
    { code: "10", name: "Pink Up", color: "#f05f56", image: "images/staymaxx10.jpg" },
    { code: "11", name: "Plum House", color: "#763456", image: "images/staymaxx11.jpg" },
    { code: "12", name: "Burgundy", color: "#762b49", image: "images/staymaxx12.jpg" },
    { code: "13", name: "Dynamite Berry", color: "#873d52", image: "images/staymaxx13.jpg" },
    { code: "14", name: "Ash Red", color: "#9b5b54", image: "images/staymaxx14.jpg" },
    { code: "15", name: "Murphy Wine", color: "#68303f", image: "images/staymaxx15.jpg" },
    { code: "16", name: "Night Out", color: "#874b58", image: "images/staymaxx16.jpg" },

    { code: "17", name: "Bare", color: "#8a584a", image: "images/staymaxx17.jpg" },
    { code: "18", name: "Mauve On", color: "#815564", image: "images/staymaxx18.jpg" },
    { code: "19", name: "Artist Nude", color: "#9a6960", image: "images/staymaxx19.jpg" },
    { code: "20", name: "Peach Love", color: "#c57b68", image: "images/staymaxx20.jpg" },
    { code: "21", name: "Brownie Point", color: "#86574a", image: "images/staymaxx21.jpg" },
    { code: "22", name: "Coffee", color: "#9a6858", image: "images/staymaxx22.jpg" },
    { code: "23", name: "Choco-bar", color: "#75493f", image: "images/staymaxx23.jpg" },
    { code: "24", name: "Purple Villain", color: "#a2558b", image: "images/staymaxx24.jpg" }
  ],
  featured:true
},



  {
  id: 141,
  name: "Swiss Beauty Non-Transfer Waterproof Lipstick",
  price: 360,
  mrp: 399,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Soft matte lipstick with waterproof and non-transfer formula that delivers intense color payoff, smooth application and long-lasting comfortable wear.",
  bestseller: true,

  badge: "Non-Transfer",

  image: "images/swiss-lipstick401.jpg",

  shades: [
    { code: "01", name: "Pink Blossom", color: "#c65a84", image: "images/swiss-lipstick401.jpg" },
    { code: "02", name: "Loud Pink", color: "#cf4d7f", image: "images/swiss-lipstick402.jpg" },
    { code: "03", name: "Cupid Pink", color: "#b74a72", image: "images/swiss-lipstick403.jpg" },
    { code: "04", name: "Vivid Magenta", color: "#b33b64", image: "images/swiss-lipstick404.jpg" },
    { code: "05", name: "Orange Red", color: "#cf533f", image: "images/swiss-lipstick405.jpg" },
    { code: "06", name: "Hot Red", color: "#c23037", image: "images/swiss-lipstick406.jpg" },
    { code: "07", name: "Russian Red", color: "#b11d2b", image: "images/swiss-lipstick407.jpg" },
    { code: "08", name: "Blood Red", color: "#971f2b", image: "images/swiss-lipstick408.jpg" },
    { code: "09", name: "Smoking Red", color: "#a12b40", image: "images/swiss-lipstick409.jpg" },
    { code: "10", name: "Wine Red", color: "#5c1c2a", image: "images/swiss-lipstick410.jpg" },

    { code: "11", name: "Magic Maroon", color: "#782f41", image: "images/swiss-lipstick411.jpg" },
    { code: "12", name: "Ox Blood", color: "#581d28", image: "images/swiss-lipstick412.jpg" },
    { code: "13", name: "Royal Maroon", color: "#70303b", image: "images/swiss-lipstick413.jpg" },
    { code: "14", name: "Brown Maroon", color: "#6b4842", image: "images/swiss-lipstick414.jpg" },
    { code: "15", name: "Bare", color: "#bc7f8d", image: "images/swiss-lipstick415.jpg" },
    { code: "16", name: "Mouve Taupe", color: "#88646f", image: "images/swiss-lipstick416.jpg" },
    { code: "17", name: "Bronze", color: "#613b3a", image: "images/swiss-lipstick417.jpg" },
    { code: "18", name: "Ruby Nude", color: "#966574", image: "images/swiss-lipstick418.jpg" },
    { code: "19", name: "Choco-Bar", color: "#633f39", image: "images/swiss-lipstick419.jpg" },
    { code: "20", name: "Dark Brown", color: "#4a3328", image: "images/swiss-lipstick420.jpg" },

    { code: "21", name: "Lust On", color: "#ad4674", image: "images/swiss-lipstick421.jpg" },
    { code: "22", name: "Burgundy", color: "#781d46", image: "images/swiss-lipstick422.jpg" },
    { code: "23", name: "Purple Villain", color: "#6a4678", image: "images/swiss-lipstick423.jpg" },
    { code: "24", name: "Mulberry", color: "#71465c", image: "images/swiss-lipstick424.jpg" },
    { code: "25", name: "Pink Sugar", color: "#d06f9d", image: "images/swiss-lipstick425.jpg" },
    { code: "26", name: "Mellow Drama", color: "#904a6f", image: "images/swiss-lipstick426.jpg" },
    { code: "27", name: "Fuchsia Magenta", color: "#c62b71", image: "images/swiss-lipstick427.jpg" },
    { code: "28", name: "Reseote", color: "#c85079", image: "images/swiss-lipstick428.jpg" },
    { code: "29", name: "Coral Crush", color: "#d36063", image: "images/swiss-lipstick429.jpg" },
    { code: "30", name: "Spice Nude", color: "#b08982", image: "images/swiss-lipstick430.jpg" }
  ]
},

{
  id: 142,
  name: "Swiss Beauty Pure Matte Lipstick",
  price: 210,
  mrp: 229,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Creamy matte lipstick with rich color payoff and lightweight comfortable formula that delivers smooth application and long-lasting non-drying wear.",
  bestseller: true,

  badge: "Pure Matte",

  image: "images/purematte201.jpg",

  shades: [
    { code: "01", name: "Ruby Red", color: "#9f3b46", image: "images/purematte201.jpg" },
    { code: "02", name: "Peach N Cream", color: "#b45f69", image: "images/purematte202.jpg" },
    { code: "03", name: "Hazelnut", color: "#7b4f55", image: "images/purematte203.jpg" },
    { code: "04", name: "Fuchsia Pink", color: "#b23e67", image: "images/purematte204.jpg" },
    { code: "05", name: "Lush Pink", color: "#c24b7a", image: "images/purematte205.jpg" },
    { code: "06", name: "Coral Red", color: "#b3484b", image: "images/purematte206.jpg" },
    { code: "07", name: "Raspberry", color: "#7c4056", image: "images/purematte207.jpg" },
    { code: "08", name: "Orange Red", color: "#b45345", image: "images/purematte208.jpg" },

    { code: "09", name: "Pink Blossom", color: "#c34f7a", image: "images/purematte209.jpg" },
    { code: "10", name: "Berry Magic", color: "#74415c", image: "images/purematte210.jpg" },
    { code: "11", name: "Maroon", color: "#7b3c4a", image: "images/purematte211.jpg" },
    { code: "12", name: "Berry Rain", color: "#7f3451", image: "images/purematte212.jpg" },
    { code: "13", name: "Bare", color: "#b66b72", image: "images/purematte213.jpg" },
    { code: "14", name: "Caramel", color: "#9a6058", image: "images/purematte214.jpg" },
    { code: "15", name: "Nude Cocoa", color: "#6f5048", image: "images/purematte215.jpg" },
    { code: "16", name: "Lust On", color: "#b54d77", image: "images/purematte216.jpg" },

    { code: "17", name: "Apricot", color: "#c85f6b", image: "images/purematte217.jpg" },
    { code: "18", name: "Pale Pink", color: "#d38da1", image: "images/purematte218.jpg" },
    { code: "19", name: "Hot Pink", color: "#c5487d", image: "images/purematte219.jpg" },
    { code: "20", name: "Smoking Red", color: "#9f3f4a", image: "images/purematte220.jpg" },
    { code: "21", name: "Hot Red", color: "#b44648", image: "images/purematte221.jpg" },
    { code: "22", name: "Hot Nude", color: "#9a6a63", image: "images/purematte222.jpg" },
    { code: "23", name: "Mellow Rose", color: "#9a5d84", image: "images/purematte223.jpg" },
    { code: "24", name: "Red Wine", color: "#7a3347", image: "images/purematte224.jpg" },

    { code: "25", name: "Mocha", color: "#6a4740", image: "images/purematte225.jpg" },
    { code: "26", name: "Espresso", color: "#5c3f39", image: "images/purematte226.jpg" },
    { code: "27", name: "Coffee", color: "#7a544b", image: "images/purematte227.jpg" },
    { code: "28", name: "Bold Wine", color: "#a03d5a", image: "images/purematte228.jpg" },
    { code: "29", name: "Brown", color: "#7a5349", image: "images/purematte229.jpg" },
    { code: "30", name: "Harmoniya", color: "#6d4b44", image: "images/purematte230.jpg" }
  ]
},

{
  id: 143,
  name: "Hilary Rhoda Slay All Day Matte Lipstick",
  price: 270,
  mrp: 299,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Transfer-proof matte lipstick with buttery smooth texture that delivers intense color payoff, one-stroke coverage and comfortable long-lasting wear.",
  bestseller: true,

  badge: "Transfer-Proof",
  badgeClass: "transfer",

  image: "images/slaymatte01.jpg",

  shades: [
    { code: "01", name: "Bubblegum", color: "#944652", image: "images/slaymatte01.jpg" },
    { code: "02", name: "Dusty Rose", color: "#c98b8d", image: "images/slaymatte02.jpg" },
    { code: "03", name: "Light Nude", color: "#b68478", image: "images/slaymatte03.jpg" },
    { code: "04", name: "Terracotta", color: "#ab7a73", image: "images/slaymatte04.jpg" },
    { code: "05", name: "Cinnamon", color: "#aa7474", image: "images/slaymatte05.jpg" },
    { code: "06", name: "Mulberry", color: "#a86c80", image: "images/slaymatte06.jpg" },

    { code: "07", name: "Wild Strawberry", color: "#9f3140", image: "images/slaymatte07.jpg" },
    { code: "08", name: "Flamingo", color: "#cf304f", image: "images/slaymatte08.jpg" },
    { code: "09", name: "Crimson Red", color: "#c83b3d", image: "images/slaymatte09.jpg" },
    { code: "10", name: "Scarlet", color: "#9f4d55", image: "images/slaymatte10.jpg" },
    { code: "11", name: "Dark Red", color: "#b34d5a", image: "images/slaymatte11.jpg" },
    { code: "12", name: "Merlot", color: "#7d5c73", image: "images/slaymatte12.jpg" }
  ]
},



{
  id: 144,
  name: "Sugar Pop Matte Lipstick",
  price: 270,
  mrp: 299,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Non-drying satin matte lipstick with rich pigment, smooth application and long-lasting comfortable wear for everyday glam looks.",
  bestseller: true,

  badge: "Satin Matte",

  image: "images/sugarpopmatte1.jpg",

  shades: [
    { code: "01", name: "Taupe", color: "#c56f82", image: "images/sugarpopmatte1.jpg" },
    { code: "02", name: "Candy", color: "#d76579", image: "images/sugarpopmatte2.jpg" },
    { code: "03", name: "Scarlet", color: "#c96363", image: "images/sugarpopmatte3.jpg" },
    { code: "04", name: "Caramel", color: "#d58a68", image: "images/sugarpopmatte4.jpg" },
    { code: "05", name: "Chocolate", color: "#7b635d", image: "images/sugarpopmatte5.jpg" }
  ]
},

{
  id: 145,
  name: "Sugar Pop Matte Lipcolour",
  price: 225,
  mrp: 249,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Super-pigmented matte lipcolour enriched with Vitamin E that delivers smudge-proof, non-drying and long-lasting comfortable wear.",
  bestseller: true,

  badge: "Smudge-Proof",

  image: "images/sugarlip1.jpg",

  shades: [
    { code: "01", name: "Chilli", color: "#d96d7b", image: "images/sugarlip1.jpg" },
    { code: "02", name: "Mauve", color: "#ae8083", image: "images/sugarlip2.jpg" },
    { code: "03", name: "Peony", color: "#df4d93", image: "images/sugarlip3.jpg" },
    { code: "04", name: "Raspberry", color: "#b04d74", image: "images/sugarlip4.jpg" },
    { code: "05", name: "Mahogany", color: "#a7676c", image: "images/sugarlip5.jpg" },

    { code: "06", name: "Garnet", color: "#d84f69", image: "images/sugarlip6.jpg" },
    { code: "07", name: "Wine", color: "#c75068", image: "images/sugarlip7.jpg" },
    { code: "08", name: "Crimson", color: "#cf5872", image: "images/sugarlip8.jpg" },
    { code: "09", name: "Mulberry", color: "#9c6675", image: "images/sugarlip9.jpg" },
    { code: "10", name: "Rosewood", color: "#ca9089", image: "images/sugarlip10.jpg" },

    { code: "11", name: "Ruby", color: "#a75d6a", image: "images/sugarlip11.jpg" },
    { code: "12", name: "Rust", color: "#d88da4", image: "images/sugarlip12.jpg" },
    { code: "13", name: "Magenta", color: "#b649a6", image: "images/sugarlip13.jpg" },
    { code: "14", name: "Brick", color: "#a14d6e", image: "images/sugarlip14.jpg" },
    { code: "15", name: "Flamingo", color: "#b75d97", image: "images/sugarlip15.jpg" },

    { code: "16", name: "Terracotta", color: "#d78683", image: "images/sugarlip16.jpg" },
    { code: "17", name: "Cocoa", color: "#a46d68", image: "images/sugarlip17.jpg" },
    { code: "18", name: "Maple", color: "#c96f9d", image: "images/sugarlip18.jpg" },
    { code: "19", name: "Cranberry", color: "#9a687f", image: "images/sugarlip19.jpg" },
    { code: "20", name: "Poppy", color: "#d95b9b", image: "images/sugarlip20.jpg" }
  ]
},

{
  id: 146,
  name: "SUGAR POP UltraStay Transferproof Lipstick",
  price: 179,
  mrp: 229,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Ultra matte transferproof lipstick with intense pigment, lightweight texture and long-lasting smudge-resistant finish for all-day comfortable wear.",
  bestseller: true,

  badge: "Transfer-Proof",

  image: "images/sugarpop-ultrastay1.jpg",

  shades: [
  {
    code: "01",
    name: "Pink Paradise",
    color: "#c76685",
    image: "images/sugarpop-ultrastay1.jpg"
  },
  {
    code: "02",
    name: "Floral Fantasy",
    color: "#c87493",
    image: "images/sugarpop-ultrastay2.jpg"
  },
  {
    code: "03",
    name: "Coral Delight",
    color: "#ea6d78",
    image: "images/sugarpop-ultrastay3.jpg"
  },
  {
    code: "04",
    name: "Garnet Glam",
    color: "#df2736",
    image: "images/sugarpop-ultrastay4.jpg"
  },
  {
    code: "05",
    name: "Rustic Rose",
    color: "#a55c70",
    image: "images/sugarpop-ultrastay5.jpg"
  },
  {
    code: "06",
    name: "Autumn Amber",
    color: "#c96d63",
    image: "images/sugarpop-ultrastay6.jpg"
  },
  {
    code: "09",
    name: "Cocoa Crush",
    color: "#b45d49",
    image: "images/sugarpop-ultrastay9.jpg"
  },
  {
    code: "10",
    name: "Red Rebel",
    color: "#ea2027",
    image: "images/sugarpop-ultrastay10.jpg"
  },
  {
    code: "13",
    name: "Fuchsia Fling",
    color: "#f23893",
    image: "images/sugarpop-ultrastay13.jpg"
  },
  {
    code: "14",
    name: "Bronze Beauty",
    color: "#ab7165",
    image: "images/sugarpop-ultrastay14.jpg"
  },
  {
    code: "15",
    name: "Natural Nude",
    color: "#d79a8f",
    image: "images/sugarpop-ultrastay15.jpg"
  },
  {
    code: "16",
    name: "Petal Perfection",
    color: "#cf8b97",
    image: "images/sugarpop-ultrastay16.jpg"
  },
  {
    code: "18",
    name: "Soft Spice",
    color: "#9d6254",
    image: "images/sugarpop-ultrastay18.jpg"
  }
]
},

{
  id: 147,
  name: "Swiss Beauty Mudpie Lipstick",
  price: 270,
  mrp: 299,
  category: "DailyBeauty",
  subcategory: "Lipstick",
  desc: "Soft mousse matte lipstick infused with hyaluronic acid that delivers intense pigment, lightweight comfort and long-lasting non-transfer finish.",
  bestseller: true,

  badge: "Mousse Matte",
  badgeClass: "matte",

  image: "images/swissbeauty-mudpie1.jpg",

  shades: [
  {
  code: "01",
  name: "CEO Chic",
  color: "#9f6f79",
  image: "images/swissbeauty-mudpie1.jpg"
},
{
  code: "02",
  name: "Visionary Vibe",
  color: "#c97b6d",
  image: "images/swissbeauty-mudpie2.jpg"
},
  {
    code: "03",
    name: "No Drama Queen",
    color: "#be7091",
    image: "images/swissbeauty-mudpie3.jpg"
  },
  {
    code: "04",
    name: "Grace Mode",
    color: "#b36a84",
    image: "images/swissbeauty-mudpie4.jpg"
  },
  {
    code: "05",
    name: "Pretty Hustler",
    color: "#ad5d78",
    image: "images/swissbeauty-mudpie5.jpg"
  },
{
  code: "06",
  name: "Boardroom Beauty",
  color: "#9a6570",
  image: "images/swissbeauty-mudpie6.jpg"
},
{
  code: "07",
  name: "Rise & Shine",
  color: "#bb705f",
  image: "images/swissbeauty-mudpie7.jpg"
},
  {
    code: "08",
    name: "Miss Ambitious",
    color: "#8d4465",
    image: "images/swissbeauty-mudpie8.jpg"
  },
  {
    code: "09",
    name: "Trend Starter",
    color: "#b46b82",
    image: "images/swissbeauty-mudpie9.jpg"
  },
  {
    code: "10",
    name: "Lady Luxe",
    color: "#b05b7b",
    image: "images/swissbeauty-mudpie10.jpg"
  },
  {
    code: "11",
    name: "Glampreneur",
    color: "#873557",
    image: "images/swissbeauty-mudpie11.jpg"
  },
  {
    code: "12",
    name: "Rule Breaker",
    color: "#6d2446",
    image: "images/swissbeauty-mudpie12.jpg"
  },
  {
    code: "13",
    name: "Limitless",
    color: "#97596b",
    image: "images/swissbeauty-mudpie13.jpg"
  },
  {
    code: "14",
    name: "Shero",
    color: "#b85671",
    image: "images/swissbeauty-mudpie14.jpg"
  },
  {
    code: "15",
    name: "She's Fearless",
    color: "#c94765",
    image: "images/swissbeauty-mudpie15.jpg"
  },
  {
    code: "16",
    name: "Innovator",
    color: "#b64b63",
    image: "images/swissbeauty-mudpie16.jpg"
  },
  {
    code: "17",
    name: "Alpha Aura",
    color: "#cf4f67",
    image: "images/swissbeauty-mudpie17.jpg"
  },
  {
    code: "18",
    name: "Winning Move",
    color: "#86496d",
    image: "images/swissbeauty-mudpie18.jpg"
  }
]
},

/*sindoor*/

{
  id: 148,
  name: "Swiss Beauty Tradition Liquid Sindoor| Smudge-Proof | Long-Lasting",
  price: 116,
  mrp: 129,
  category: "DailyBeauty",
  subcategory: "Sindoor",
  desc: "Traditional liquid sindoor with rich color payoff and smooth quick-dry formula that delivers long-lasting vibrant finish for everyday traditional wear.",
  bestseller: true,

  badge: "Long Lasting",

  image: "images/sindoor1.jpg",

  shades: [
    {
  code: "01",
  name: "Hot Red",
  color: "#c90000",
  image: "images/sindoor1.jpg"
},
{
  code: "02",
  name: "Jewel Maroon",
  color: "#7a0018",
  image: "images/sindoor2.jpg"
}
]
},



/*cleature*/

{
  id: 149,
  name: "Luxury Multicolor Crystal Flower Hair Cleature",
  price: 122,
  mrp: 135,
  category: "DailyBeauty",
  subcategory: "Cleature",
  desc: "Elegant luxury hair cleature with multicolor crystal stone detailing and premium gold finish that gives a stylish strong hold for everyday and party hairstyles.",
  bestseller: true,

  badge: "Luxury",

  image: "images/cleature1.jpg"
},

{
  id: 150,
  name: "Golden Crystal Floral Hair Cleature",
  price: 122,
  mrp: 135,
  category: "DailyBeauty",
  subcategory: "Cleature",
  desc: "Premium golden floral hair cleature with sparkling crystal detailing and strong grip design that adds an elegant touch to buns and casual hairstyles.",
  bestseller: true,

  badge: "Elegant",

  image: "images/cleature2.jpg"
},

{
  id: 151,
  name: "Butterfly Pearl Crystal Hair Cleature",
  price: 180,
  mrp: 200,
  category: "DailyBeauty",
  subcategory: "Cleature",
  desc: "Beautiful butterfly hair cleature with pearl tassel detailing and colorful crystal stones that creates a stylish premium look for parties and festive occasions.",
  bestseller: true,

  badge: "Trending",

  image: "images/cleature3.jpg"
},

{
  id: 152,
  name: "Minimal Brown Matte Hair Cleature",
  price: 35,
  mrp: 40,
  category: "DailyBeauty",
  subcategory: "Cleature",
  desc: "Minimal matte finish hair cleature with lightweight strong grip design that comfortably holds hair in place for everyday casual styling.",
  bestseller: true,

  badge: "Daily Use",

  image: "images/cleature4.jpg"
},

{
  id: 153,
  name: "Transparent Bubble Hair Cleature",
  price: 50,
  mrp: 55,
  category: "DailyBeauty",
  subcategory: "Cleature",
  desc: "Trendy transparent bubble design hair cleature with lightweight strong hold and glossy finish, perfect for aesthetic everyday hairstyles.",
  bestseller: true,

  badge: "Aesthetic",

  image: "images/cleature5.jpg"
},

{
  id: 154,
  name: "Classic Black Matte Hair Cleature",
  price: 36,
  mrp: 40,
  category: "DailyBeauty",
  subcategory: "Cleature",
  desc: "Classic black matte hair cleature with durable strong grip design that keeps hair secure and comfortable for daily styling and casual wear.",
  bestseller: true,

  badge: "Strong Hold",

  image: "images/cleature6.jpg"
},

/*hair clips*/

{
  id: 155,
  name: "Jatin Black Spring Steel Hair Pins",
  price: 10,
  mrp: 25,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Strong spring steel black hair pins with secure grip and lightweight design that keeps hairstyles neatly in place for everyday use.",
  bestseller: true,

  badge: "Strong Hold",

  image: "images/hairclip1.jpg"
},

{
  id: 157,
  name: "J.P Black Hair Clips Set Of 12",
  price: 30,
  mrp: 35,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Durable black hair clips set with non-slip grip and lightweight comfortable design, perfect for everyday styling and casual hairstyles.",
  bestseller: true,

  badge: "Set of 12",

  image: "images/hairclip3.jpg"
},

{
  id: 158,
  name: "Black Korean Snap Hair Clips Set of 12",
  price: 25,
  mrp: 30,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Minimal black Korean snap hair clips with glossy finish and comfortable strong hold for everyday styling and trendy looks.",
  bestseller: true,

  badge: "Korean Style",

  image: "images/hairclip4.jpg"
},

{
  id: 159,
  name: "H.R Black Glossy Hair Clips Set of 12",
  price: 30,
  mrp: 35,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Premium glossy black hair clips with durable build and secure grip design that keeps hair comfortably in place all day.",
  bestseller: true,

  badge: "Glossy Finish",

  image: "images/hairclip5.jpg"
},

{
  id: 160,
  name: "Minimal Metallic Hair Bakal Clip Set of 6",
  price: 60,
  mrp: 99,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Minimal metallic hair bakal clip with sleek premium finish and lightweight strong hold design for elegant everyday hairstyles and buns.",
  bestseller: true,

  badge: "Minimal",

  image: "images/hairclip6.jpg"
},

{
  id: 161,
  name: "J.P Original Black Hair Pins Set Of 12",
  price: 49,
  mrp: 99,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Original black hair pins set with durable non-slip design and lightweight comfortable grip for everyday hairstyles and secure hold.",
  bestseller: true,

  badge: "Set of 10",

  image: "images/hairclip7.jpg"
},

{
  id: 162,
  name: "Minimal Metallic Hair Bakal",
  price: 15,
  mrp: 39,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Minimal metallic hair bakal with sleek premium finish and strong lightweight hold for elegant buns, twists and everyday hairstyles.",
  bestseller: true,

  badge: "Minimal",

  image: "images/hairclip8.jpg"
},

{
  id: 163,
  name: "Classic Black Hair Bakal Set",
  price: 29,
  mrp: 39,
  category: "DailyBeauty",
  subcategory: "Hair Clips",
  desc: "Classic black hair bakal set with smooth glossy finish and durable strong hold design for comfortable all-day hairstyling.",
  bestseller: true,

  badge: "Strong Hold",

  image: "images/hairclip9.jpg"
},


/*eyebrow pencil*/



{
  id: 164,
  name: "Swiss Beauty Eyebrow Pencil With Brush",
  price: 79,
  mrp: 129,
  category: "DailyBeauty",
  subcategory: "Eyebrow Pencil",
  desc: "Smooth eyebrow pencil with built-in brow brush that helps shape, define and fill brows naturally with long-lasting comfortable wear.",
  bestseller: true,

  badge: "Natural Finish",

  image: "images/eyebrow4.jpg",

  shades: [
  {
    code: "01",
    name: "Black",
    color: "#0d0d0d",
    image: "images/eyebrow4.jpg"
  },
  {
    code: "02",
    name: "Brown",
    color: "#6a4a43",
    image: "images/eyebrow5.jpg"
  }
]
},

// ----- Lip Liner -----

{
  id: 165,
  name: "Swiss Beauty Bold Matt Lip Liner",
  price: 60,
  mrp: 69,
  category: "DailyBeauty",
  subcategory: "Lip Liner",
  desc: "Long-lasting matte lip liner with smooth glide formula that defines lips perfectly, delivers rich color payoff and provides a non-drying comfortable finish.",
  bestseller: true,

  badge: "Matte Finish",

  image: "images/lipliner1.jpg",

  shades: [
    { code: "01", name: "Shade01", color: "#AE3243", image: "images/lipliner1.jpg" },
    { code: "02", name: "Shade02", color: "#6C383C", image: "images/lipliner2.jpg" },
    { code: "03", name: "Shade03", color: "#966156", image: "images/lipliner3.jpg" },
    { code: "04", name: "Shade04", color: "#BA3D4B", image: "images/lipliner4.jpg" },
    { code: "05", name: "Shade05", color: "#BF3642", image: "images/lipliner5.jpg" },
    { code: "06", name: "Shade06", color: "#793A30", image: "images/lipliner6.jpg" },

    { code: "07", name: "Shade07", color: "#B44A57", image: "images/lipliner7.jpg" },
    { code: "08", name: "Shade08", color: "#E04727", image: "images/lipliner8.jpg" },
    { code: "09", name: "Shade09", color: "#6A2F3D", image: "images/lipliner9.jpg" },
    { code: "10", name: "Shade10", color: "#E44C82", image: "images/lipliner10.jpg" },
    { code: "11", name: "Shade11", color: "#8D4B70", image: "images/lipliner11.jpg" },
    { code: "12", name: "Shade12", color: "#6A463D", image: "images/lipliner12.jpg" },

    { code: "13", name: "Shade13", color: "#B65F69", image: "images/lipliner13.jpg" },
    { code: "14", name: "Shade14", color: "#5A342F", image: "images/lipliner14.jpg" },
    { code: "15", name: "Shade15", color: "#7B4B68", image: "images/lipliner15.jpg" }
  ]
},

/*lipbalm*/

{
  id: 166,
  name: "Hilary Rhoda Clear & Tint Lip Balm",
  price: 180,
  mrp: 199,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "2-sided clear & tint lip balm infused with Aloe Vera & Shea Butter that deeply hydrates, nourishes and glides smoothly on lips for soft natural glossy finish.",
  bestseller: true,

  badge: "2-Sided Balm",

  image: "images/hr-lipbalm1.jpg",

  shades: [
  {
    code: "01",
    name: "Rose Love",
    color: "#f4b1bc",
    image: "images/hr-lipbalm1.jpg"
  },
  {
    code: "02",
    name: "Pink Love",
    color: "#ff255d",
    image: "images/hr-lipbalm2.jpg"
  },
  {
    code: "03",
    name: "Coral Love",
    color: "#9a3b2f",
    image: "images/hr-lipbalm3.jpg"
  },
  {
    code: "04",
    name: "Barbie Pink Love",
    color: "#ff0d88",
    image: "images/hr-lipbalm4.jpg"
  },
  {
    code: "05",
    name: "Choco Love",
    color: "#63181d",
    image: "images/hr-lipbalm5.jpg"
  },
  {
    code: "06",
    name: "Red Love",
    color: "#d10012",
    image: "images/hr-lipbalm6.jpg"
  }
],
featured:true
},

{
  id: 167,
  name: "Hilary Rhoda Tinted PH Color Changing Lip Balm",
  price: 122,
  mrp: 149,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "PH color changing lip balm enriched with Grape Seed Extract that nourishes, moisturises and hydrates dry & chapped lips while giving a natural tinted pink glow.",
  bestseller: true,

  badge: "PH Color Changing",

  image: "images/hr-phlipbalm1.jpg"
},

{
  id: 168,
  name: "Hilary Rhoda Colour Gel Lipstick With Gold Leaf",
  price: 270,
  mrp: 299,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "Hydrating colour gel lipstick infused with luxurious gold leaf that glides smoothly on lips, delivers glossy shine, rich tint and nourishes lips with a lightweight jelly texture.",
  bestseller: true,

  badge: "Gold Leaf",

  image: "images/hr-gellipstick1.jpg",

  shades: [
    {
      code: "01",
      name: "Orange Glow",
      color: "#ff7a3d",
      image: "images/hr-gellipstick1.jpg"
    },
    {
      code: "02",
      name: "Pink Glow",
      color: "#ff9aa5",
      image: "images/hr-gellipstick2.jpg"
    },
    {
      code: "03",
      name: "Red Glow",
      color: "#ff3a32",
      image: "images/hr-gellipstick3.jpg"
    }
  ]
},

{
  id: 169,
  name: "MARS Full Of Water Sheer Tinted Lip Balm",
  price: 81,
  mrp: 89,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "Sheer tinted lip balm enriched with Shea Butter that deeply hydrates, moisturises and nourishes lips with a lightweight long-lasting glossy formula.",
  bestseller: true,

  badge: "Sheer Tint",

  image: "images/mars-waterbalm1.jpg",

  shades: [
    {
      code: "01",
      name: "Peachy Pie",
      color: "#d9967d",
      image: "images/mars-waterbalm1.jpg"
    },
    {
      code: "02",
      name: "Strawberry Crush",
      color: "#e6b6c9",
      image: "images/mars-waterbalm2.jpg"
    },
    {
      code: "03",
      name: "Cherry Love",
      color: "#d94b4f",
      image: "images/mars-waterbalm3.jpg"
    }
  ]
},

{
  id: 170,
  name: "Hilary Rhoda Colour Splash Lip Balm",
  price: 84,
  mrp: 99,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "Moisturizing lip treatment enriched with Vitamin E & Cocoa Butter that provides intense hydration, SPF-15 protection and keeps dry chapped lips soft & nourished.",
  bestseller: true,

  badge: "SPF-15",

  image: "images/hr-splashbalm1.jpg",

  shades: [
  {
    code: "01",
    name: "Coffee",
    color: "#9c5b4d",
    image: "images/hr-splashbalm1.jpg"
  },
  {
    code: "02",
    name: "Strawberry",
    color: "#d81d67",
    image: "images/hr-splashbalm2.jpg"
  },
  {
    code: "03",
    name: "Apricot",
    color: "#ef847d",
    image: "images/hr-splashbalm3.jpg"
  },
  {
    code: "04",
    name: "Rose",
    color: "#ec8db6",
    image: "images/hr-splashbalm4.jpg"
  }
]
},

{
  id: 171,
  name: "Swiss Beauty Kiss Kandy Tinted Lip Balm",
  price: 113,
  mrp: 119,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "Moisturising non-sticky tinted lip balm enriched with Olive Oil & Vitamin E that keeps lips soft, smooth, hydrated and nourished all day long.",
  bestseller: true,

  badge: "Olive Oil",

  image: "images/swiss-kisskandy1.jpg",

  shades: [
  {
    code: "01",
    name: "Peach",
    color: "#ee9b86",
    image: "images/swiss-kisskandy1.jpg"
  },
  {
    code: "02",
    name: "Cherry",
    color: "#d52f69",
    image: "images/swiss-kisskandy2.jpg"
  },
  {
    code: "03",
    name: "Coffee Bean",
    color: "#8b5b47",
    image: "images/swiss-kisskandy3.jpg"
  }
]
},


/*nosestrip*/

{
  id: 172,
  name: "Hilary Rhoda Deep Cleanse Nose Strips",
  price: 185,
  mrp: 199,
  category: "DailyBeauty",
  subcategory: "Nose Strip",
  desc: "Deep cleansing nose strips that help remove blackheads, whiteheads and excess oil while unclogging pores instantly for cleaner and smoother skin.",

  bestseller: true,

  badge: "Oil Control",

  image: "images/hr-nosestrip1.jpg",

  shades: [
    {
      name: "Charcoal",
      color: "#4b4b4b",
      image: "images/hr-nosestrip1.jpg"
    },
    {
      name: "Rose",
      color: "#d97ab3",
      image: "images/hr-nosestrip2.jpg"
    }
  ]
},



/*personal care*/
/*face cream*/

{
  id: 173,

  name: "Glow & Lovely Renew Bright Multivitamin Serum In Cream",
  price: 70,
  mrp: 72,

  category: "PersonalCare",

  subcategory: "Face Cream",

  desc: "Multivitamin serum cream enriched with Vitamins B, C and E that helps renew skin cells, improves brightness and gives healthy glowing skin with a clinically proven dermatologically tested formula.",

  bestseller: true,

  badge: "Brightening",

  image: "images/glowlovely1.jpg",

  sizes: [

    {
      size: "25g",
      price: 70,
      mrp: 72,
      image: "images/glowlovely1.jpg"
    },

    {
      size: "50g",
      price: 145,
      mrp: 149,
      image: "images/glowlovely1.jpg"
    }

  ]
},

{
  id: 174,
  name: "Elements Multi-Action Complexion Cream | Naturo-Mineral Complex | For All Skin Types - 100g",
  price: 355,
  mrp: 374,
  category: "PersonalCare",
  subcategory: "Face Cream",
  desc: "Multi-action complexion cream enriched with naturo-mineral complex that helps nourish skin, improve texture and provide a smooth healthy glow for all skin types.",
  bestseller: true,

  badge: "All Skin Types",

  image: "images/complexioncream1.jpg"
},

{
  id: 175,
  name: "Himalaya Natural Glow Face Cream with Kesar & Vitamin E",
  price: 50,
  mrp: 55,
  category: "PersonalCare",
  subcategory: "Face Cream",
  desc: "Natural glow face cream enriched with kesar and Vitamin E that helps provide even-toned radiant skin with a non-greasy phyto-vitamin formula and UV protection.",
  bestseller: true,

  badge: "Natural Glow",

  image: "images/himalaya-glowcream25.jpg",

  sizes: [
    {
      size: "25g",
      price: 50,
      mrp: 55,
      image: "images/himalaya-glowcream25.jpg"
    },
    {
      size: "50g",
      price: 95,
      mrp: 100,
      image: "images/himalaya-glowcream50.jpg"
    }
  ]
},
/*
{
  id: 176,
  name: "Ayur Herbal Cold Cream with Aloe Vera",
  price: 95,
  mrp: 100,
  category: "PersonalCare",
  subcategory: "Face Cream",
  desc: "Herbal cold cream enriched with aloe vera that deeply moisturizes dry skin, protects from winter dryness and keeps skin soft, smooth and nourished.",
  bestseller: true,

  badge: "Aloe Vera",

  image: "images/ayur-coldcream50.jpg",

  sizes: [
    {
      size: "100ml",
      price: 95,
      mrp: 100,
      image: "images/ayur-coldcream50.jpg"
    },
    {
      size: "150ml",
      price: 145,
      mrp: 150,
      image: "images/ayur-coldcream50.jpg"
    }
  ]
},
*/
{
  id: 177,
  name: "Lakme 9 to 5 CC Cream Beige with 3% Niacinamide Complex SPF 30 PA++",
  price: 110,
  mrp: 115,
  category: "PersonalCare",
  subcategory: "Face Cream",
  desc: "Lightweight CC cream enriched with 3% niacinamide complex that helps brighten skin, evens skin tone and provides natural coverage with SPF 30 PA++ protection.",
  bestseller: true,

  badge: "SPF 30",

  image: "images/lakme-cccream9g.jpg",

  sizes: [
    {
      size: "9g",
      price: 110,
      mrp: 115,
      image: "images/lakme-cccream9g.jpg"
    },
    {
      size: "30g",
      price: 370,
      mrp: 399,
      image: "images/lakme-cccream9g.jpg"
    }
  ]
},

{
  id: 178,
  name: "POND'S BB+ Cream Instant Spot Coverage + Light Make-up Glow Natural",
  price: 95,
  mrp: 99,
  category: "PersonalCare",
  subcategory: "Face Cream",
  desc: "Lightweight BB+ cream that provides instant spot coverage, natural makeup glow and an even skin tone with a smooth non-greasy finish for daily use.",
  bestseller: true,

  badge: "Instant Glow",

  image: "images/ponds-bbcream9g.jpg",

  sizes: [
    {
      size: "9g",
      price: 95,
      mrp: 99,
      image: "images/ponds-bbcream9g.jpg"
    },
    {
      size: "18g",
      price: 234,
      mrp: 207,
      image: "images/ponds-bbcream9g.jpg"
    }
  ]
},





{
  id: 179,
  name: "Olay Natural Aura Cream With Vitamin B3, Pro B5, E & UV Protection",
  price: 95,
  mrp: 99,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Lightweight nourishing cream enriched with Vitamin B3, Pro B5 and Vitamin E that helps brighten skin, improve softness and provides UV protection for a healthy natural glow.",

  bestseller: true,

  badge: "UV Protection",

  image: "images/olay-naturalaura20g.jpg",

  sizes: [
    {
      size: "20g",
      price: 95,
      mrp: 99,
      image: "images/olay-naturalaura20g.jpg"
    }
  ]
},

{
  id: 180,
  name: "Lotus Herbals WhiteGlow Skin Whitening & Brightening Gel Cream With Niacinamide",
  price: 95,
  mrp: 99,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Lightweight gel cream enriched with Niacinamide that helps hydrate skin, reduce dark spots and tanning while giving a radiant bright glow for all skin types.",

  bestseller: true,

  badge: "Radiant Glow",

  image: "images/lotus-whiteglow15g.jpg",

  sizes: [
    {
      size: "15g",
      price: 95,
      mrp: 99,
      image: "images/lotus-whiteglow15g.jpg"
    },
    {
      size: "35g",
      price: 255,
      mrp: 275,
      image: "images/lotus-whiteglow35g.jpg"
    }
  ]
},

{
  id: 181,
  name: "Garnier Skin Naturals Bright Complete Vitamin C Serum UV Cream",
  price: 105,
  mrp: 109,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Vitamin C enriched day cream with UV protection that helps brighten skin, reduce dullness and protect from sun damage while keeping skin soft and hydrated.",

  bestseller: true,

  badge: "Vitamin C",

  image: "images/garnier-vitc23g.jpg",

  sizes: [
    {
      size: "23g",
      price: 105,
      mrp: 109,
      image: "images/garnier-vitc23g.jpg"
    },
    {
      size: "45g",
      price: 225,
      mrp: 249,
      image: "images/garnier-vitc23g.jpg"
    }
  ]
},



{
  id: 182,
  name: "LAKMÉ Perfect Radiance Brightening Day Cream With Niacinamide",
  price: 110,
  mrp: 115,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Brightening day cream enriched with Niacinamide that helps reduce pigmentation, deeply moisturizes skin and enhances natural radiance for a healthy glowing look.",

  bestseller: true,

  badge: "Brightening",

  image: "images/lakme-radiance15g.jpg",

  sizes: [
    {
      size: "15g",
      price: 110,
      mrp: 115,
      image: "images/lakme-radiance15g.jpg"
    }
  ]
},

{
  id: 183,
  name: "Pond's Bright Beauty Light Cream With UV Filter & Niasorcinol ",
  price: 120,
  mrp: 125,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Lightweight brightening cream enriched with Niasorcinol that helps fade dark spots, brighten skin tone and provide UV protection for a healthy radiant glow.",

  bestseller: true,

  badge: "Dark Spot Fade",

  image: "images/ponds-brightbeauty20g.jpg",

  sizes: [
    {
      size: "20g",
      price: 120,
      mrp: 125,
      image: "images/ponds-brightbeauty20g.jpg"
    },
    {
      size: "35g",
      price: 195,
      mrp: 199,
      image: "images/ponds-brightbeauty20g.jpg"
    }
  ]
},

{
  id: 184,
  name: "White Tone Face Cream For Women",
  price: 45,
  mrp: 48,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Lightweight oil-free face cream that helps give instantly brighter, even-toned and smooth looking skin with a non-greasy finish for daily use.",

  bestseller: true,

  badge: "Oil-Free",

  image: "images/whitetone15g.jpg",

  sizes: [
    {
      size: "15g",
      price: 45,
      mrp: 48,
      image: "images/whitetone15g.jpg"
    },
    {
      size: "25g",
      price: 70,
      mrp: 75,
      image: "images/whitetone15g.jpg"
    }
  ]
},


{
  id: 185,
  name: "BoroPlus Ayurvedic Antiseptic Cream With 10 Super Herbs",
  price: 40,
  mrp: 42,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Ayurvedic antiseptic cream enriched with 10 super herbs that helps heal dry skin, provides 24-hour moisturisation and keeps face, hands and body soft, healthy and protected.",

  bestseller: true,

  badge: "24Hr Moisture",

  image: "images/boroplus19ml.jpg",

  sizes: [
    {
      size: "19ml",
      price: 40,
      mrp: 42,
      image: "images/boroplus19ml.jpg"
    },
    {
      size: "80ml",
      price: 150,
      mrp: 155,
      image: "images/boroplus19ml.jpg"
    }
  ]
},

{
  id: 186,
  name: "Vicco Turmeric Skin Cream With Turmeric & Sandalwood Oil",
  price: 80,
  mrp: 83,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Ayurvedic skin cream enriched with Turmeric and Sandalwood Oil that helps control acne, improve skin glow and keep skin healthy, smooth and naturally radiant.",

  bestseller: true,

  badge: "Ayurvedic Care",

  image: "images/vicco15g.jpg",

  sizes: [
    {
      size: "15g",
      price: 80,
      mrp: 83,
      image: "images/vicco15g.jpg"
    },
    {
      size: "30g",
      price: 135,
      mrp: 141,
      image: "images/vicco15g.jpg"
    }
  ]
},

{
  id: 187,
  name: "Glow & Lovely BB Cream Make up + Multivitamin Cream Shade 01",
  price: 60,
  mrp: 64,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Lightweight BB cream enriched with multivitamins that provides natural makeup coverage, instant glow and an even skin tone with a smooth non-greasy finish for daily use.",

  bestseller: true,

  badge: "BB Glow",

  image: "images/glowlovely-bb9g.jpg",

  sizes: [
    {
      size: "9g",
      price: 60,
      mrp: 64,
      image: "images/glowlovely-bb9g.jpg"
    }
  ]
},

{
  id: 188,
  name: "AcneStar Gel",
  price: 115,
  mrp: 121,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Lightweight acne care gel that helps reduce pimples, control excess oil and soothe skin while supporting a clearer and healthier looking complexion.",

  bestseller: true,

  badge: "Acne Care",

  image: "images/acnestar22g.jpg",

  sizes: [
    {
      size: "22g",
      price: 115,
      mrp: 121,
      image: "images/acnestar22g.jpg"
    }
  ]
},

{
  id: 189,
  name: "Smart & Handsome Brightening Cream For Men",
  price: 40,
  mrp: 40,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Brightening cream specially designed for men that helps reduce dullness, moisturize skin and give a fresh brighter look with a smooth non-sticky finish.",

  bestseller: true,

  badge: "For Men",

  image: "images/smarthandsome15g.jpg",

  sizes: [
    {
      size: "15g",
      price: 40,
      mrp: 40,
      image: "images/smarthandsome15g.jpg"
    }
  ]
},



{
  id: 190,
  name: "Joy Skin Fruits Moisturizer With Apple, Jojoba & Almond Oil",
  price: 80,
  mrp: 85,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Quick absorbing non-sticky moisturizer enriched with Apple, Jojoba & Almond Oil that deeply nourishes dry skin and keeps face, hands and body soft, smooth and healthy during winters.",

  bestseller: true,

  badge: "Winter Care",

  image: "images/joy-skinfruits50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 80,
      mrp: 85,
      image: "images/joy-skinfruits50ml.jpg"
    },
    {
      size: "100ml",
      price: 145,
      mrp: 150,
      image: "images/joy-skinfruits50ml.jpg"
    },
    {
      size: "200ml",
      price: 265,
      mrp: 280,
      image: "images/joy-skinfruits50ml.jpg"
    },
    {
      size: "500ml",
      price: 545,
      mrp: 595,
      image: "images/joy-skinfruits50ml.jpg"
    }
  ]
},

{
  id: 191,
  name: "Joy Hello Sun Sunblock & Anti-Tan Cream SPF 20 PA++",
  price: 110,
  mrp: 110,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Sunblock and anti-tan cream enriched with raspberry seed oil that helps protect skin from UVA & UVB rays, prevents tanning and keeps skin soft with a natural healthy glow.",

  bestseller: true,

  badge: "SPF 20",

  image: "images/joy-hellosun50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 105,
      mrp: 110,
      image: "images/joy-hellosun50ml.jpg"
    }
  ]
},

{
  id: 192,
  name: "Mamaearth Vitamin C Daily Glow Face Cream With Vitamin C & Turmeric",
  price: 225,
  mrp: 249,

  category: "PersonalCare",
  subcategory: "Face Cream",

  desc: "Daily glow face cream enriched with Vitamin C & Turmeric that helps brighten skin, improve illumination and keep skin soft, healthy and naturally radiant.",

  bestseller: true,

  badge: "Daily Glow",

  image: "images/mamaearth-vitc80g.jpg",

  sizes: [
    {
      size: "80g",
      price: 225,
      mrp: 249,
      image: "images/mamaearth-vitc80g.jpg"
    }
  ]
},




/*face wash*/


{
  id: 193,
  name: "Clean & Clear Foaming Face Wash",
  price: 95,
  mrp: 99,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Refreshing foaming face wash that helps remove excess oil, dirt and impurities for clean, fresh and healthy looking skin.",

  bestseller: true,

  badge: "Daily Fresh",

  image: "images/clean-clear-50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 95,
      mrp: 99,
      image: "images/clean-clear-50ml.jpg"
    },
    {
      size: "100ml",
      price: 190,
      mrp: 199,
      image: "images/clean-clear-100ml.jpg"
    }
  ]
},

{
  id: 194,
  name: "Himalaya Purifying Neem Face Wash",
  price: 85,
  mrp: 90,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Soap-free neem face wash specially formulated for acne-prone skin that helps remove impurities, excess oil and prevents pimples for clear and healthy skin.",

  bestseller: true,

  badge: "Acne Care",

  image: "images/himalaya-neem-facewash50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 85,
      mrp: 90,
      image: "images/himalaya-neem-facewash50ml.jpg"
    },
    {
      size: "100ml",
      price: 185,
      mrp: 189,
      image: "images/himalaya-neem-facewash50ml.jpg"
    }
  ]
},

{
  id: 195,
  name: "Himalaya Hydrating Aloe Vera Face Wash",
  price: 89,
  mrp: 95,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Hydrating aloe vera face wash that gently cleanses skin while helping retain moisture for soft, fresh and healthy looking skin.",

  bestseller: false,

  badge: "Hydrating",

  image: "images/himalaya-aloe-vera-facewash50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 89,
      mrp: 95,
      image: "images/himalaya-aloe-vera-facewash50ml.jpg"
    }
  ]
},

{
  id: 196,
  name: "POND'S Bright Beauty Spot Less Fairness Face Wash",
  price: 105,
  mrp: 109,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Brightening face wash that helps remove dead skin cells, dirt and dark spots for fresh, clean and glowing skin.",

  bestseller: true,

  badge: "Glow Boost",

  image: "images/ponds-bright-beauty-facewash50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 105,
      mrp: 109,
      image: "images/ponds-bright-beauty-facewash50g.jpg"
    },
    {
      size: "100g",
      price: 199,
      mrp: 209,
      image: "images/ponds-bright-beauty-facewash50g.jpg"
    }
  ]
},

{
  id: 197,
  name: "Pond's Bright Miracle Detox Facewash",
  price: 125,
  mrp: 130,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Detox facewash that helps deeply cleanse dirt, pollution and excess oil while giving skin a fresh, bright and healthy glow.",

  bestseller: false,

  badge: "Detox Care",

  image: "images/ponds-bright-miracle-detox50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 125,
      mrp: 130,
      image: "images/ponds-bright-miracle-detox50g.jpg"
    },
    {
      size: "100g",
      price: 225,
      mrp: 240,
      image: "images/ponds-bright-miracle-detox50g.jpg"
    }
  ]
},

{
  id: 198,
  name: "Garnier Skin Naturals Bright Complete Facewash",
  price: 95,
  mrp: 99,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Cleansing and brightening facewash enriched with brightening ingredients that helps remove dirt, excess oil and dullness for clean and radiant skin.",

  bestseller: true,

  badge: "Brightening",

  image: "images/garnier-bright-complete50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 95,
      mrp: 99,
      image: "images/garnier-bright-complete50g.jpg"
    },
    {
      size: "100g",
      price: 210,
      mrp: 225,
      image: "images/garnier-bright-complete50g.jpg"
    },
    {
      size: "150g",
      price: 329,
      mrp: 349,
      image: "images/garnier-bright-complete50g.jpg"
    }
  ]
},

{
  id: 199,
  name: "Glow & Lovely Bright Glow Facewash",
  price: 72,
  mrp: 79,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Bright glow facewash that helps cleanse dirt, excess oil and dullness for fresh, glowing and healthy looking skin.",

  bestseller: false,

  badge: "Glow Care",

  image: "images/glow-lovely-bright-glow50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 72,
      mrp: 79,
      image: "images/glow-lovely-bright-glow50g.jpg"
    },
    {
      size: "100g",
      price: 149,
      mrp: 160,
      image: "images/glow-lovely-bright-glow50g.jpg"
    }
  ]
},

{
  id: 200,
  name: "Patanjali Saundarya Face Wash",
  price: 65,
  mrp: 70,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Herbal face wash enriched with natural ingredients that helps deeply cleanse skin, remove impurities and provide a fresh natural glow.",

  bestseller: false,

  badge: "Herbal Care",

  image: "images/patanjali-saundarya60g.jpg",

  sizes: [
    {
      size: "60g",
      price: 65,
      mrp: 70,
      image: "images/patanjali-saundarya60g.jpg"
    },
    {
      size: "100g",
      price: 99,
      mrp: 105,
      image: "images/patanjali-saundarya100g.jpg"
    }
  ]
},

{
  id: 201,
  name: "Acnestar Face Wash",
  price: 145,
  mrp: 150,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Deep cleansing face wash specially formulated for acne-prone skin that helps remove excess oil, dirt and impurities for fresh and clear skin.",

  bestseller: false,

  badge: "Acne Control",

  image: "images/acnestar-facewash50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 145,
      mrp: 150,
      image: "images/acnestar-facewash50g.jpg"
    }
  ]
},

{
  id: 202,
  name: "O3+ Brightening Face Wash",
  price: 269,
  mrp: 285,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Soap-free brightening face wash enriched with Niacinamide, Aloe Vera and Cucumber that helps remove tan, dirt and dullness while keeping skin fresh, hydrated and glowing.",

  bestseller: true,

  badge: "Brightening",

  image: "images/o3-brightening-facewash50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 269,
      mrp: 285,
      image: "images/o3-brightening-facewash50g.jpg"
    }
  ]
},

{
  id: 203,
  name: "O3+ Alpha Men Acno D-TAN Face Wash",
  price: 229,
  mrp: 245,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Detan face wash with Tea Tree specially designed for oily skin that helps remove tan, acne, dirt and excess oil for clean, fresh and healthy looking skin.",

  bestseller: false,

  badge: "D-TAN",

  image: "images/o3-alpha-men-acno-dtan100g.jpg",

  sizes: [
    {
      size: "100g",
      price: 229,
      mrp: 245,
      image: "images/o3-alpha-men-acno-dtan100g.jpg"
    }
  ]
},

{
  id: 204,
  name: "DOT & KEY Vitamin C + E Super Bright Gel Face Wash",
  price: 235,
  mrp: 249,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Super bright gel face wash enriched with Triple Vitamin C and Vitamin E that helps deeply cleanse skin, remove dullness and provide a healthy glowing look for all skin types.",

  bestseller: true,

  badge: "Vitamin C",

  image: "images/dot-key-barrier-repair1.jpg",

  sizes: [
    {
      size: "100ml",
      price: 235,
      mrp: 249,
      image: "images/dot-key-barrier-repair1.jpg"
    }
  ]
},

{
  id: 205,
  name: "Dot & Key Barrier Repair Face Wash",
  price: 235,
  mrp: 249,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Barrier repair face wash enriched with 5 Ceramides and Hyaluronic Acid that gently cleanses skin while helping repair the damaged skin barrier and providing long-lasting hydration for normal, dry, combination and sensitive skin.",

  bestseller: true,

  badge: "Barrier Repair",

  image: "images/dot-key-barrier-repair2.jpg",

  sizes: [
    {
      size: "100ml",
      price: 235,
      mrp: 249,
      image: "images/dot-key-barrier-repair2.jpg"
    }
  ]
},
{
  id: 206,
  name: "Dot & Key CICA Face Wash",
  price: 235,
  mrp: 249,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Oil control face wash with 2% Salicylic Acid, CICA, Green Tea and Zinc that helps cleanse pores, control excess oil and reduce acne for fresh and healthy looking skin. Suitable for oily and sensitive skin.",

  bestseller: true,

  badge: "Acne Control",

  image: "images/dot-key-barrier-repair3.jpg",

  sizes: [
    {
      size: "100ml",
      price: 235,
      mrp: 249,
      image: "images/dot-key-barrier-repair3.jpg"
    }
  ]
},
{
  id: 207,
  name: "Dot & Key Watermelon Cooling Gel Face Wash",
  price: 235,
  mrp: 249,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Cooling gel face wash enriched with Watermelon, Vitamin C and Cucumber that helps remove excess oil, dirt and impurities while keeping skin fresh, glowing and hydrated. Suitable for combination and oily skin.",

  bestseller: true,

  badge: "Cooling Fresh",

  image: "images/dot-key-barrier-repair4.jpg",

  sizes: [
    {
      size: "100ml",
      price: 235,
      mrp: 249,
      image: "images/dot-key-barrier-repair4.jpg"
    }
  ]
},

{
  id: 208,
  name: "Lotus Herbals 3 in 1 Deep Cleansing Facial Foam",
  price: 185,
  mrp: 210,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "3 in 1 deep cleansing facial foam that helps control oil, reduce acne, fade dark spots and deeply cleanse skin for a fresh, healthy and radiant look.",
  bestseller: true,

  badge: "Oil Control",

  image: "images/lotus-facewash1.jpg",

  sizes: [
    {
      size: "50ml",
      price: 179,
      mrp: 185,
      image: "images/lotus-facewash1.jpg"
    },
    {
      size: "100ml",
      price: 275,
      mrp: 295,
      image: "images/lotus-facewash1.jpg"
    }
  ]
},

{
  id: 209,
  name: "Swiss Beauty Care Glow Fusion Face Wash",
  price: 179,
  mrp: 189,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Glow-enhancing face wash enriched with 2% Niacinamide and Marigold Extract that deeply yet gently cleanses skin, removes impurities, controls excess oil and helps improve skin texture for a fresh radiant glow.",
  bestseller: true,

  badge: "Niacinamide",

  image: "images/swiss-facewash1.jpg",

  sizes: [
    {
      size: "100gm",
      price: 179,
      mrp: 189,
      image: "images/swiss-facewash1.jpg"
    }
  ]
},

{
  id: 210,
  name: "WOW Brightening Vitamin C Face Wash",
  price: 249,
  mrp: 269,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Brightening face wash enriched with Vitamin C that deeply cleanses skin, removes dirt and excess oil, helps reduce dullness and gives a fresh radiant glow for healthy-looking skin.",
  bestseller: true,

  badge: "Vitamin C",

  image: "images/wow-facewash1.jpg",

  sizes: [
    {
      size: "100ml",
      price: 249,
      mrp: 269,
      image: "images/wow-facewash1.jpg"
    }
  ]
},

{
  id: 211,
  name: "Lakmé Blush and Glow Face Wash",
  price: 249,
  mrp: 269,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Refreshing face wash enriched with fruit antioxidants that gently cleanses skin, removes dirt and excess oil, and leaves skin fresh, soft and naturally glowing after every wash.",
  bestseller: true,

  badge: "Fruit Glow",

  image: "images/lakme-facewash1.jpg",

  sizes: [
    {
      size: "100g",
      price: 249,
      mrp: 269,
      image: "images/lakme-facewash1.jpg"
    }
  ]
},

{
  id: 212,
  name: "Joy Skin Fruits Spots & Tan Clear Face Wash",
  price: 145,
  mrp: 160,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Tan removal face wash enriched with Papaya and Vitamins C & A that deeply cleanses skin, helps reduce spots and tanning, removes excess oil and gives a healthy natural glow.",
  bestseller: true,

  badge: "Tan Clear",

  image: "images/joy-facewash1.jpg",

  sizes: [
    {
      size: "100ml",
      price: 145,
      mrp: 160,
      image: "images/joy-facewash1.jpg"
    }
  ]
},

{
  id: 213,
  name: "Cetaphil Gentle Skin Hydrating Face Wash",
  price: 405,
  mrp: 429,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Gentle hydrating face wash enriched with Niacinamide, Vitamin B5 and glycerin that cleanses without drying, helps maintain skin moisture barrier and keeps sensitive dry to normal skin soft, calm and hydrated.",
  bestseller: true,

  badge: "Sensitive Skin",

  image: "images/cetaphil-facewash1.jpg",

  sizes: [
    {
      size: "125ml",
      price: 405,
      mrp: 629,
      image: "images/cetaphil-facewash1.jpg"
    }
  ]
},

{
  id: 214,
  name: "Cetaphil Oily Skin Cleanser Face Wash",
  price: 649,
  mrp: 699,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Deep cleansing foaming face wash specially formulated for oily and acne-prone sensitive skin that removes excess oil, dirt and impurities without irritation while maintaining the skin’s natural pH balance.",
  bestseller: true,
  featured:true,

  badge: "Oily Skin",

  image: "images/cetaphil-facewash2.jpg",

  sizes: [
    {
      size: "125ml",
      price: 649,
      mrp: 699,
      image: "images/cetaphil-facewash2.jpg"
    }
  ]
},

{
  id: 215,
  name: "Mamaearth Ubtan Natural Glow Face Wash With Turmeric & Saffron",
  price: 249,
  mrp: 269,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Natural glow face wash enriched with turmeric and saffron that helps remove tan, deeply cleanse skin and enhance natural radiance while keeping skin soft and refreshed.",
  bestseller: true,

  badge: "Tan Removal",

  image: "images/mamaearth-facewash1.jpg"
},

{
  id: 216,
  name: "Mamaearth Rice Dewy Bright Face Wash With Rice Water & Niacinamide for Glass Skin",
  price: 265,
  mrp: 285,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Gentle rice face Wash enriched with rice water and niacinamide that exfoliates dead skin cells, deeply cleans pores and helps reveal smooth, glowing glass skin.",
  bestseller: true,

  badge: "Glass Skin",

  image: "images/mamaearth-ricescrub1.jpg"
},

{
  id: 217,
  name: "Mamaearth Neem Pimple Clear Face Wash With Neem & Salicylic Acid",
  price: 305,
  mrp: 349,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Neem face wash enriched with salicylic acid that helps fight pimples, reduce acne marks, deeply cleanse pores and control excess oil for clear and healthy-looking skin.",
  bestseller: true,

  badge: "Pimples & Marks",

  image: "images/mamaearth-neemfacewash1.jpg"
},

{
  id: 218,
  name: "Mamaearth Tea Tree Pimple Control Face Wash With Tea Tree & Salicylic Acid",
  price: 265,
  mrp: 285,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Tea tree face wash enriched with salicylic acid that helps control pimples, reduce excess oil and deeply cleanse pores for fresh, clear and acne-free skin.",
  bestseller: true,

  badge: "Acne Control",

  image: "images/mamaearth-teatreefacewash1.jpg"
},

{
  id: 219,
  name: "Mamaearth Vitamin C Face Wash with Vitamin C & Turmeric",
  price: 265,
  mrp: 285,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Brightening face wash enriched with Vitamin C and Turmeric that deeply cleanses skin, removes dirt and excess oil, helps even skin tone and gives a healthy natural glow.",
  bestseller: true,

  badge: "Glow Boost",

  image: "images/mamaearth-vitc-facewash.jpg"
},

{
  id: 220,
  name: "SUGAR POP Vitamin C & Tea Tree Oil-Control Face Wash",
  price: 149,
  mrp: 159,
  category: "PersonalCare",
  subcategory: "Facewash",
  desc: "Oil-control face wash enriched with Vitamin C and Tea Tree that deeply cleanses skin, removes excess oil and impurities, helps brighten dull skin and keeps skin fresh and refreshed.",
  bestseller: true,

  badge: "Oil-Control",

  image: "images/sugarpop-vitc-facewash.jpg"
},


/*Moisturizer*/

{
  id: 221,
  name: "Ayur Herbal Cold Cream with Aloe Vera",
  price: 95,
  mrp: 100,
  category: "PersonalCare",
  subcategory: "Moisturizer",
  desc: "Herbal cold cream enriched with aloe vera that deeply moisturizes dry skin, protects from winter dryness and keeps skin soft, smooth and nourished.",
  bestseller: true,

  badge: "Aloe Vera",

  image: "images/ayur-coldcream50.jpg",

  sizes: [
    {
      size: "100ml",
      price: 95,
      mrp: 100,
      image: "images/ayur-coldcream50.jpg"
    },
    {
      size: "150ml",
      price: 145,
      mrp: 150,
      image: "images/ayur-coldcream50.jpg"
    }
  ]
},

{
  id: 222,
  name: "NIVEA Soft Light Moisturizer Cream With Vitamin E & Jojoba Oil",
  price: 159,
  mrp: 165,

  category: "PersonalCare",
  subcategory: "Moisturizer",

  desc: "Lightweight non-sticky moisturizer enriched with Vitamin E & Jojoba Oil that keeps skin soft, smooth and deeply hydrated for face, hands and body.",

  bestseller: true,

  badge: "Non-Sticky",

  image: "images/nivea-soft50.jpg",

  sizes: [
    {
      size: "50ml",
      price: 159,
      mrp: 165,
      image: "images/nivea-soft50.jpg"
    },
    {
      size: "100ml",
      price: 270,
      mrp: 290,
      image: "images/nivea-soft100.jpg"
    },
    {
      size: "200ml",
      price: 450,
      mrp: 499,
      image: "images/nivea-soft200.jpg"
    }
  ]
},

{
  id: 223,
  name: "POND'S Light Moisturiser With Cera-Hyamino For 5X Dryness Repair",
  price: 58,
  mrp: 60,

  category: "PersonalCare",
  subcategory: "Moisturizer",

  desc: "Lightweight moisturizer enriched with Cera-Hyamino technology that helps repair dryness, deeply hydrates skin and keeps it soft, smooth and healthy for all skin types.",

  bestseller: true,

  badge: "5X Dryness Repair",

  image: "images/ponds-lightmoisturiser25ml.jpg",

  sizes: [
    {
      size: "25ml",
      price: 58,
      mrp: 60,
      image: "images/ponds-lightmoisturiser25ml.jpg"
    },
    {
      size: "75ml",
      price: 145,
      mrp: 150,
      image: "images/ponds-lightmoisturiser25ml.jpg"
    }
  ]
},

{
  id: 224,
  name: "LAKMÉ Peach Milk Soft Crème Moisturizer With 24Hr Moisture Lock",
  price: 65,
  mrp: 69,

  category: "PersonalCare",
  subcategory: "Moisturizer",

  desc: "Lightweight peach milk moisturizer enriched with nourishing ingredients that provides 24-hour moisture lock, keeping skin soft, smooth and glowing without feeling greasy.",

  bestseller: true,

  badge: "24Hr Moisture",

  image: "images/lakme-peachmilk25g.jpg",

  sizes: [
    {
      size: "25g",
      price: 65,
      mrp: 69,
      image: "images/lakme-peachmilk25g.jpg"
    },
    {
      size: "50g",
      price: 149,
      mrp: 155,
      image: "images/lakme-peachmilk25g.jpg"
    },
    {
      size: "100g",
      price: 296,
      mrp: 328,
      image: "images/lakme-peachmilk25g.jpg"
    }
  ]
},

{
  id: 225,
  name: "Joy Honey & Almonds Deep Nourishing Moisturizer",
  price: 80,
  mrp: 85,

  category: "PersonalCare",
  subcategory: "Moisturizer",

  desc: "Deep nourishing moisturizer enriched with Honey & Almonds that helps retain natural moisture balance, keeps skin soft and smooth and provides natural sunscreen protection for dry skin.",

  bestseller: true,

  badge: "Deep Nourishing",

  image: "images/joy-honey50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 80,
      mrp: 85,
      image: "images/joy-honey50g.jpg"
    },
    {
      size: "100g",
      price: 145,
      mrp: 150,
      image: "images/joy-honey50g.jpg"
    },
    {
      size: "200g",
      price: 225,
      mrp: 240,
      image: "images/joy-honey50g.jpg"
    }
  ]
},

{
  id: 226,
  name: "Joy Skin Fruits Moisturizer With Apple, Jojoba & Almond Oil",
  price: 80,
  mrp: 85,

  category: "PersonalCare",
  subcategory: "Moisturizer",

  desc: "Quick absorbing non-sticky moisturizer enriched with Apple, Jojoba & Almond Oil that deeply nourishes dry skin and keeps face, hands and body soft, smooth and healthy during winters.",

  bestseller: true,

  badge: "Winter Care",

  image: "images/joy-skinfruits50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 80,
      mrp: 85,
      image: "images/joy-skinfruits50ml.jpg"
    },
    {
      size: "100ml",
      price: 145,
      mrp: 150,
      image: "images/joy-skinfruits50ml.jpg"
    },
    {
      size: "200ml",
      price: 265,
      mrp: 280,
      image: "images/joy-skinfruits50ml.jpg"
    },
    {
      size: "500ml",
      price: 545,
      mrp: 595,
      image: "images/joy-skinfruits50ml.jpg"
    }
  ]
},


/*sunscreen*/

{
  id: 227,
  name: "WOW Skin Science Sunscreen Gel SPF 55 PA++++",
  price: 305,
  mrp: 349,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight sunscreen gel enriched with Glutathione and Aloe Vera Extract that provides SPF 55 PA++++ broad spectrum UVA & UVB protection with quick absorption, no white cast and a non-greasy finish for all skin types.",

  bestseller: true,

  badge: "SPF 55 PA++++",

  image: "images/wow-sunscreen50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 305,
      mrp: 349,
      image: "images/wow-sunscreen50ml.jpg"
    },
    {
      size: "80ml",
      price: 459,
      mrp: 499,
      image: "images/wow-sunscreen80ml.jpg"
    }
  ]
},

{
  id: 228,
  name: "Dot & Key Strawberry Dew Tinted Sunscreen SPF 50+ PA++++",
  price: 525,
  mrp: 549,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Ultra-light tinted sunscreen enriched with Niacinamide and new-age UV filters that provides SPF 50+ PA++++ broad spectrum protection while brightening skin, blending easily and giving a natural non-sticky finish with no white cast.",

  bestseller: true,

  badge: "Tinted Sunscreen",

  image: "images/dotkey-strawberry-sunscreen50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 525,
      mrp: 549,
      image: "images/dotkey-strawberry-sunscreen50ml.jpg"
    }
  ],
  featured:true
},

{
  id: 229,
  name: "Dot & Key Vitamin C + E Super Bright Sunscreen SPF 50 PA++++",
  price: 425,
  mrp: 445,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight brightening sunscreen enriched with Vitamin C & E that provides SPF 50 PA++++ broad spectrum UVA & UVB protection while helping boost skin glow, reduce dullness and deliver a non-greasy finish for everyday use.",

  bestseller: true,

  badge: "Vitamin C Glow",

  image: "images/dotkey-vitc-sunscreen50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 425,
      mrp: 445,
      image: "images/dotkey-vitc-sunscreen50g.jpg"
    }
  ]
},

{
  id: 230,
  name: "Dot & Key Watermelon Cooling Sunscreen SPF 50 PA++++",
  price: 425,
  mrp: 445,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Cooling lightweight sunscreen enriched with Watermelon and Hyaluronic Acid that provides SPF 50 PA++++ broad spectrum UVA & UVB protection while deeply hydrating skin, reducing dryness and delivering a fresh non-sticky finish.",

  bestseller: true,

  badge: "Cooling Sunscreen",

  image: "images/dotkey-watermelon-sunscreen50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 425,
      mrp: 445,
      image: "images/dotkey-watermelon-sunscreen50g.jpg"
    }
  ]
},

{
  id: 231,
  name: "Dot & Key Blueberry Hydrate Barrier Repair Sunscreen SPF 50 PA++++",
  price: 575,
  mrp: 595,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Hydrating barrier repair sunscreen enriched with Blueberry and Ceramides that provides SPF 50 PA++++ broad spectrum UVA & UVB protection while strengthening the skin barrier, locking in moisture and delivering a soft non-greasy finish.",

  bestseller: true,

  badge: "Barrier Repair",

  image: "images/dotkey-blueberry-sunscreen80g.jpg",

  sizes: [
    {
      size: "80g",
      price: 575,
      mrp: 595,
      image: "images/dotkey-blueberry-sunscreen80g.jpg"
    }
  ]
},



{
  id: 232,
  name: "VLCC De-Tan Sunscreen Gel Cream SPF 60 PA+++",
  price: 615,
  mrp: 649,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Water resistant sunscreen gel cream that provides SPF 60 PA+++ broad spectrum UVA & UVB protection while helping reduce tanning, protecting skin from sun damage and delivering a lightweight non-sticky finish.",

  bestseller: true,

  badge: "De-Tan Formula",

  image: "images/vlcc-detan-sunscreen110g.jpg",

  sizes: [
    {
      size: "110g",
      price: 649,
      mrp: 699,
      image: "images/vlcc-detan-sunscreen110g.jpg"
    }
  ]
},

{
  id: 233,
  name: "VLCC Radiance Pro Sun Screen Gel SPF 30 PA+++",
  price: 265,
  mrp: 285,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight sunscreen gel that provides SPF 30 PA+++ broad spectrum UVA & UVB protection while helping maintain skin radiance, controlling excess oil and delivering a fresh non-sticky finish for everyday use.",

  bestseller: true,

  badge: "Radiance Boost",

  image: "images/vlcc-radiance-sunscreen50g.jpg",

  sizes: [
    {
      size: "50g",
      price: 265,
      mrp: 285,
      image: "images/vlcc-radiance-sunscreen50g.jpg"
    }
  ]
},

{
  id: 234,
  name: "VLCC Fair + Glow Sun Screen Lotion SPF 20 PA++",
  price: 179,
  mrp: 199,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Brightening sunscreen lotion that provides SPF 20 PA++ broad spectrum UVA & UVB protection while helping reduce tanning, enhancing skin glow and delivering a lightweight non-greasy finish for daily sun protection.",

  bestseller: true,

  badge: "Brightening Formula",

  image: "images/vlcc-fairglow-sunscreen50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 179,
      mrp: 199,
      image: "images/vlcc-fairglow-sunscreen50ml.jpg"
    }
  ]
},

{
  id: 235,
  name: "LOTUS HERBALS Safe Sun Sunscreen With Black Plum Extract",
  price: 245,
  mrp: 399,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight sunscreen enriched with Black Plum Extract that helps protect skin from harmful UVA & UVB rays while nourishing the skin and providing a fresh non-sticky finish for daily use.",

  bestseller: true,

  badge: "Safe Sun",

  image: "images/lotus-safe-sun1.jpg",

  sizes: [
    {
      size: "SPF-30",
      price: 225,
      mrp: 245,
      image: "images/lotus-safe-sun1.jpg"
    },
    {
      size: "SPF-50",
      price: 425,
      mrp: 450,
      image: "images/lotus-safe-sun2.jpg"
    }
  ]
},

{
  id: 236,
  name: "Mamaearth Rice Water Dewy Sunscreen With SPF 50 PA++++",
  price: 469,
  mrp: 499,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight dewy sunscreen enriched with rice water that provides SPF 50 PA++++ protection against harmful UVA & UVB rays, helps prevent tanning, gives a glass skin glow and leaves no white cast for all skin types.",

  bestseller: true,

  badge: "Glass Skin Glow",

  image: "images/mamaearth-ricewater-sunscreen1.jpg",

  sizes: [
    {
      size: "50g",
      price: 469,
      mrp: 499,
      image: "images/mamaearth-ricewater-sunscreen1.jpg"
    }
  ]
},

{
  id: 237,
  name: "Mamaearth Ubtan Detan Sunscreen With Turmeric & Saffron",
  price: 369,
  mrp: 399,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight non-greasy sunscreen enriched with turmeric and saffron that provides SPF 50 PA++++ protection against harmful UVA & UVB rays, helps prevent tanning, brightens skin and leaves no white cast for all skin types.",

  bestseller: true,

  badge: "Detan Care",

  image: "images/mamaearth-ubtan-sunscreen1.jpg",

  sizes: [
    {
      size: "50g",
      price: 369,
      mrp: 399,
      image: "images/mamaearth-ubtan-sunscreen1.jpg"
    }
  ]
},

{
  id: 238,
  name: "The Derma Co 1% Hyaluronic Sunscreen Aqua Gel SPF 50 PA++++",
  price: 469,
  mrp: 499,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Hydrating aqua gel sunscreen enriched with 1% hyaluronic acid that provides SPF 50 PA++++ broad spectrum UVA & UVB protection along with blue light protection while keeping skin lightweight, non-greasy and free from white cast.",

  bestseller: true,

  badge: "Aqua Gel",

  image: "images/dermaco-hyaluronic-sunscreen1.jpg",

  sizes: [
    {
      size: "50g",
      price: 469,
      mrp: 499,
      image: "images/dermaco-hyaluronic-sunscreen1.jpg"
    }
  ]
},

{
  id: 239,
  name: "Garnier Super UV Invisible Serum Sunscreen SPF 50 PA++++",
  price: 325,
  mrp: 349,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Lightweight invisible serum sunscreen enriched with Vitamin C that provides SPF 50 PA++++ broad spectrum UVA & UVB protection while helping prevent tanning, leaving no white cast and giving a non-greasy finish suitable for all skin types.",

  bestseller: true,

  badge: "Invisible Serum",

  image: "images/garnier-superuv-sunscreen1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 325,
      mrp: 349,
      image: "images/garnier-superuv-sunscreen1.jpg"
    }
  ]
},

{
  id: 240,
  name: "Cetaphil Sun SPF 30 Sunscreen Gel",
  price: 1290,
  mrp: 1313,

  category: "PersonalCare",
  subcategory: "Sunscreen",

  desc: "Hydrating sunscreen gel that provides SPF 30 protection against harmful UVA & UVB rays while helping nourish and protect sensitive skin with a lightweight non-greasy formula suitable for daily use.",

  bestseller: true,

  badge: "Sensitive Skin",

  image: "images/cetaphil-sun-sunscreen1.jpg",

  sizes: [
    {
      size: "100ml",
      price: 1290,
      mrp: 1313,
      image: "images/cetaphil-sun-sunscreen1.jpg"
    }
  ],
  featured:true
},

/*face serum*/


{
  id: 241,
  name: "DOT & KEY 10% Vitamin C + E Serum With 5% Niacinamide",
  price: 675,
  mrp: 695,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with 10% Vitamin C, Vitamin E and 5% Niacinamide that helps fade dark spots, reduce hyperpigmentation, improve uneven skin tone and boost natural glow while nourishing the skin with Blood Orange and Pumpkin extracts.",

  bestseller: true,

  badge: "Glow Boost",

  image: "images/dotkey-vitaminc-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 675,
      mrp: 695,
      image: "images/dotkey-vitaminc-serum1.jpg"
    }
  ]
},

{
  id: 242,
  name: "Dot & Key Watermelon 10% Glycolic Serum",
  price: 579,
  mrp: 599,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Glow boosting face serum enriched with 10% Glycolic Acid, Kojic Acid and Watermelon extracts that helps reduce pigmentation, dark spots, dullness and uneven texture while controlling excess oil and sebum for smooth radiant skin.",

  bestseller: true,

  badge: "Glow Serum",

  image: "images/dotkey-watermelon-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 579,
      mrp: 599,
      image: "images/dotkey-watermelon-serum1.jpg"
    }
  ]
},

{
  id: 243,
  name: "DOT & KEY 10% Niacinamide + Strawberry Face Serum",
  price: 579,
  mrp: 599,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Hydrating face serum enriched with 10% Niacinamide, Strawberry extracts, Vitamin B12 and Hyaluronic Acid that helps fade dark spots, reduce hyperpigmentation, minimize pores and smooth dull uneven skin while boosting hydration.",

  bestseller: true,

  badge: "Pore Minimizing",

  image: "images/dotkey-niacinamide-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 579,
      mrp: 599,
      image: "images/dotkey-niacinamide-serum1.jpg"
    }
  ]
},

{
  id: 244,
  name: "Dot & Key Blueberry Hydrate 12% Barrier Boost Serum",
  price: 579,
  mrp: 599,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Barrier repairing face serum enriched with 7 Ceramides, Niacinamide, Hyaluronic Acid and Blueberry extracts that helps deeply hydrate skin, repair the skin barrier, reduce dark spots, brighten dull skin and improve overall skin texture.",

  bestseller: true,

  badge: "Barrier Repair",

  image: "images/dotkey-blueberry-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 579,
      mrp: 599,
      image: "images/dotkey-blueberry-serum1.jpg"
    }
  ]
},

{
  id: 245,
  name: "The Derma Co 10% Vitamin C Face Serum",
  price: 599,
  mrp: 649,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with 10% Vitamin C, 5% Niacinamide and Hyaluronic Acid that helps fade dark spots, reduce pigmentation, boost collagen production and improve skin radiance while keeping skin hydrated and smooth.",

  bestseller: true,

  badge: "Vitamin C Boost",

  image: "images/dermaco-vitc-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 599,
      mrp: 649,
      image: "images/dermaco-vitc-serum1.jpg"
    }
  ],
  featured:true
},

{
  id: 246,
  name: "The Derma Co 2% Salicylic Acid Face Serum",
  price: 229,
  mrp: 249,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Acne control face serum enriched with 2% Salicylic Acid that helps reduce acne, blackheads and excess oil while tightening pores, gently exfoliating skin and soothing inflammation for clearer smoother skin.",

  bestseller: true,

  badge: "Acne Control",

  image: "images/dermaco-salicylic-serum1.jpg",

  sizes: [
    {
      size: "10ml",
      price: 229,
      mrp: 249,
      image: "images/dermaco-salicylic-serum1.jpg"
    }
  ]
},
{
  id: 247,
  name: "Swiss Beauty 24K Gold Face Serum",
  price: 279,
  mrp: 299,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Radiance boosting face serum infused with 24K gold particles that helps nourish skin, improve glow, hydrate deeply and give a smooth luminous finish for healthy looking skin.",

  bestseller: true,

  badge: "24K Gold",

  image: "images/swiss-gold-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 279,
      mrp: 299,
      image: "images/swiss-gold-serum1.jpg"
    }
  ]
},

{
  id: 248,
  name: "Lakme Vit C Brillance Serum 2% Complex",
  price: 629,
  mrp: 649,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with Vitamin C that helps reduce dullness, improve skin glow, fade dark spots and provide smooth hydrated skin with a lightweight fast-absorbing formula.",

  bestseller: true,

  badge: "Glow Boost",

  image: "images/lakme-vitc-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 629,
      mrp: 649,
      image: "images/lakme-vitc-serum1.jpg"
    }
  ]
},

{
  id: 249,
  name: "VLCC Vitamin C 30X Face Serum",
  price: 255,
  mrp: 275,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with Vitamin C that helps improve skin radiance, reduce dullness, fade dark spots and provide smooth hydrated skin with a lightweight fast-absorbing formula.",

  bestseller: true,

  badge: "Vitamin C Glow",

  image: "images/vlcc-vitc-serum1.jpg",

  sizes: [
    {
      size: "15ml",
      price: 255,
      mrp: 275,
      image: "images/vlcc-vitc-serum1.jpg"
    }
  ]
},

{
  id: 250,
  name: "SWISS BEAUTY Vitamin C Face Serum",
  price: 479,
  mrp: 499,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with Vitamin C that helps improve skin glow, reduce dullness, hydrate skin and enhance overall radiance with a lightweight cruelty-free formula suitable for daily use.",

  bestseller: true,

  badge: "Anti-Dullness",

  image: "images/swiss-vitc-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 479,
      mrp: 499,
      image: "images/swiss-vitc-serum1.jpg"
    }
  ]
},

{
  id: 251,
  name: "GARNIER Bright Complete Vitamin C Booster Face Serum",
  price: 599,
  mrp: 619,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with Vitamin C that helps reduce dark spots, improve skin radiance, fight dullness and provide glowing smooth skin with a lightweight fast-absorbing formula.",

  bestseller: true,

  badge: "Brightening Serum",

  image: "images/garnier-vitc-serum1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 599,
      mrp: 619,
      image: "images/garnier-vitc-serum1.jpg"
    }
  ]
},

{
  id: 252,
  name: "GARNIER Vitamin C + Face Serum With 2% Niacinamide & 0.5% BHA",
  price: 379,
  mrp: 399,

  category: "PersonalCare",
  subcategory: "Face Serum",

  desc: "Brightening face serum enriched with Vitamin C, 2% Niacinamide and 0.5% BHA that helps reduce dark spots, control excess oil, improve skin texture and boost natural glow while keeping skin smooth and refreshed.",

  bestseller: true,

  badge: "Brightening Care",

  image: "images/garnier-vitc-niacinamide-serum1.jpg",

  sizes: [
    {
      size: "15ml",
      price: 379,
      mrp: 399,
      image: "images/garnier-vitc-niacinamide-serum1.jpg"
    }
  ]
},



/*Facial Kit*/

{
  id: 253,
  name: "VLCC Gold Facial Kit",
  price: 359,
  mrp: 399,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Gold facial kit enriched with 24K Gold Bhasma, rose extracts, turmeric and aloe vera that helps brighten skin, deeply nourish and give a radiant parlour-like glow at home.",
  bestseller: true,

  badge: "Gold Facial",

  image: "images/vlcc-gold-facialkit.jpg",

  sizes: [
    {
      size: "60g",
      price: 359,
      mrp: 399,
      image: "images/vlcc-gold-facialkit.jpg"
    }
  ]
},

{
  id: 254,
  name: "VLCC Diamond Kit",
  price: 404,
  mrp: 449,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Gold facial kit enriched with Diamond, that helps brighten skin, deeply nourish and give a radiant parlour-like glow at home.",
  bestseller: true,

  badge: "Diamond Facial",

  image: "images/vlcc-diamond-facialkit.jpg",

  sizes: [
    {
      size: "60g",
      price: 404,
      mrp: 449,
      image: "images/vlcc-diamond-facialkit.jpg"
    }
  ]
},

{
  id: 255,
  name: "VLCC Papaya Fruit Single Facial Kit",
  price: 296,
  mrp: 329,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Papaya fruit facial kit enriched with natural papaya extracts that helps refresh skin, reduce blemishes and deeply cleanse for a healthy glowing look.",
  bestseller: true,

  badge: "Papaya Facial",

  image: "images/vlcc-papaya-facialkit.jpg",

  sizes: [
    {
      size: "60g",
      price: 296,
      mrp: 329,
      image: "images/vlcc-papaya-facialkit.jpg"
    }
  ]
},

{
  id: 256,
  name: "VLCC Party Glow Facial Kit",
  price: 296,
  mrp: 329,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Party glow facial kit specially designed to give instant radiance, smoothness and a fresh salon-like glow for party-ready skin anytime and anywhere.",
  bestseller: true,

  badge: "Instant Glow",

  image: "images/vlcc-partyglow-facialkit.jpg",

  sizes: [
    {
      size: "60g",
      price: 296,
      mrp: 329,
      image: "images/vlcc-partyglow-facialkit.jpg"
    }
  ]
},

{
  id: 257,
  name: "Lotus Herbals Radiant Gold Cellular Glow Facial Kit",
  price: 315,
  mrp: 350,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Radiant gold facial kit enriched with 24K gold leaves that helps deeply nourish skin, enhance natural glow and provide a salon-like golden radiance for all skin types.",
  bestseller: true,

  badge: "24K Gold",

  image: "images/lotus-radiantgold-facialkit.jpg",

  sizes: [
    {
      size: "37g",
      price: 315,
      mrp: 350,
      image: "images/lotus-radiantgold-facialkit.jpg"
    }
  ]
},

{
  id: 258,
  name: "Lotus Herbals Radiant Diamond Cellular Radiance Facial Kit",
  price: 387,
  mrp: 430,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Diamond facial kit enriched with diamond dust and cinnamon that helps brighten skin, improve radiance and give a smooth salon-like glow for all skin types.",
  bestseller: true,

  badge: "Diamond Facial",

  image: "images/lotus-diamond-facialkit.jpg",

  sizes: [
    {
      size: "37g",
      price: 387,
      mrp: 430,
      image: "images/lotus-diamond-facialkit.jpg"
    }
  ]
},

{
  id: 259,
  name: "Lotus Organics+ Gold Single Facial Kit",
  price: 338,
  mrp: 375,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Organic gold facial kit enriched with natural botanical ingredients that helps deeply nourish skin, enhance radiance and provide a healthy golden glow with salon-like care.",
  bestseller: true,

  badge: "Organic Gold",

  image: "images/lotus-organics-gold-facialkit.jpg",

  sizes: [
    {
      size: "54g",
      price: 338,
      mrp: 375,
      image: "images/lotus-organics-gold-facialkit.jpg"
    }
  ]
},

{
  id: 260,
  name: "Nature's Essence Brightening Diamond Facial Kit",
  price: 279,
  mrp: 310,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Brightening diamond facial kit enriched with diamond glow actives that helps deeply cleanse, nourish and brighten skin for a smooth radiant salon-like glow.",
  bestseller: true,

  badge: "Diamond Glow",

  image: "images/naturesessence-diamond-facialkit.jpg",

  sizes: [
    {
      size: "75ml",
      price: 279,
      mrp: 310,
      image: "images/naturesessence-diamond-facialkit.jpg"
    }
  ]
},

{
  id: 261,
  name: "O3+ Bridal Facial Kit for Radiant & Glowing Skin",
  price: 828,
  mrp: 920,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Premium bridal facial kit enriched with hyaluronic acid, glycolic acid and niacinamide that helps deeply hydrate, brighten and enhance skin radiance for a flawless bridal glow suitable for all skin types.",
  bestseller: true,

  badge: "Bridal Glow",

  image: "images/o3-bridal-facialkit.jpg",

  sizes: [
    {
      size: "60g+69ml",
      price: 828,
      mrp: 920,
      image: "images/o3-bridal-facialkit.jpg"
    }
  ]
},

{
  id: 262,
  name: "Swiss Beauty Care D-Tan Pro-Glow Facial Kit",
  price: 224,
  mrp: 249,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "D-Tan pro-glow facial kit enriched with kojic acid and liquorice extract that helps eliminate tanning, reduce pigmentation, even out skin tone and boost natural skin brightness.",
  bestseller: true,
  featured:true,

  badge: "D-Tan Glow",

  image: "images/swissbeauty-dtan-facialkit.jpg",

  sizes: [
    {
      size: "49g",
      price: 224,
      mrp: 249,
      image: "images/swissbeauty-dtan-facialkit.jpg"
    }
  ]
},

{
  id: 263,
  name: "SWISS BEAUTY Care Bride & Bright Facial Kit",
  price: 224,
  mrp: 249,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Bride & bright facial kit enriched with skin nourishing ingredients that helps deeply cleanse, brighten and enhance skin glow for a radiant salon-like finish.",
  bestseller: true,

  badge: "Bride Glow",

  image: "images/swissbeauty-bridebright-facialkit.jpg",

  sizes: [
    {
      size: "36g",
      price: 224,
      mrp: 249,
      image: "images/swissbeauty-bridebright-facialkit.jpg"
    }
  ]
},

{
  id: 264,
  name: "Nature's Essence Gold Facial Kit",
  price: 99,
  mrp: 110,
  category: "PersonalCare",
  subcategory: "Facial Kit",
  desc: "Brightening gold facial kit enriched with 24 karat gold glow actives that helps deeply cleanse, nourish and brighten skin for a smooth radiant salon-like glow.",
  bestseller: true,

  badge: "Diamond Glow",

  image: "images/naturesessence-gold40g-facialkit.jpg",

  sizes: [
    {
      size: "40g",
      price: 99,
      mrp: 110,
      image: "images/naturesessence-gold40g-facialkit.jpg"
    },

  {
      size: "75g",
      price: 279,
      mrp: 310,
      image: "images/naturesessence-gold75g-facialkit.jpg"
    }
  ]
},


/*Sheet Mask*/

{
  id: 265,
  name: "O3+ Facialist D-Tan Face Sheet Mask With Niacinamide",
  price: 140,
  mrp: 155,
  category: "PersonalCare",
  subcategory: "Sheet Mask",
  desc: "Brightening face sheet mask enriched with niacinamide that helps reduce dark spots, acne scars and discoloration while deeply hydrating skin for a radiant and refreshed glow.",
  bestseller: true,

  badge: "Brightening",

  image: "images/sheetmask1.jpg",

  sizes: [
    {
      size: "30g",
      price: 140,
      mrp: 155,
      image: "images/sheetmask1.jpg"
    }
  ]
},

{
  id: 266,
  name: "O3+ Facialist Glow Sheet Mask",
  price: 140,
  mrp: 155,
  category: "PersonalCare",
  subcategory: "Sheet Mask",
  desc: "Glow boosting sheet mask that hydrates and awakens dull skin while helping minimize brown spots and freckles for a fresh, radiant and healthy-looking glow.",
  bestseller: true,

  badge: "Glow Boost",

  image: "images/sheetmask2.jpg",

  sizes: [
    {
      size: "30g",
      price: 140,
      mrp: 155,
      image: "images/sheetmask2.jpg"
    }
  ]
},

{
  id: 267,
  name: "Hilary Rhoda Coconut Facial Sheet Mask",
  price: 80,
  mrp: 89,
  category: "PersonalCare",
  subcategory: "Sheet Mask",
  desc: "Hydrating facial sheet mask enriched with hyaluronic acid, niacinamide and trehalose that helps brighten skin, minimize pores and provide a fresh glowing look with a biodegradable soft sheet.",
  bestseller: true,

  badge: "Hydrating",

  image: "images/sheetmask3.jpg",

  sizes: [
    {
      size: "25g",
      price: 80,
      mrp: 89,
      image: "images/sheetmask3.jpg"
    }
  ]
},

{
  id: 268,
  name: "Hilary Rhoda Tea Tree Facial Sheet Mask",
  price: 80,
  mrp: 89,
  category: "PersonalCare",
  subcategory: "Sheet Mask",
  desc: "Tea tree facial sheet mask that helps reduce acne, control excess oil and lock in moisture while keeping skin fresh, clean and hydrated.",
  bestseller: true,

  badge: "Oil Control",

  image: "images/sheetmask5.jpg",

  sizes: [
    {
      size: "25g",
      price: 80,
      mrp: 89,
      image: "images/sheetmask5.jpg"
    }
  ]
},

{
  id: 269,
  name: "Hilary Rhoda Vitamin C Facial Sheet Mask",
  price: 80,
  mrp: 89,
  category: "PersonalCare",
  subcategory: "Sheet Mask",
  desc: "Vitamin C facial sheet mask that helps brighten skin, even skin tone and deeply hydrate while revitalizing dull skin for a fresh radiant glow.",
  bestseller: true,

  badge: "Vitamin C",

  image: "images/sheetmask6.jpg",

  sizes: [
    {
      size: "25g",
      price: 80,
      mrp: 89,
      image: "images/sheetmask6.jpg"
    }
  ]
},

{
  id: 270,
  name: "Swiss Beauty Cleansing Active Bubble Mask",
  price: 89,
  mrp: 99,
  category: "PersonalCare",
  subcategory: "Sheet Mask",
  desc: "Deep cleansing active bubble mask that helps remove dirt, excess oil and impurities while refreshing, hydrating and revitalizing the skin for a clean glowing look.",
  bestseller: true,

  badge: "Deep Cleansing",

  image: "images/sheetmask4.jpg",

  sizes: [
    {
      size: "30ml",
      price: 89,
      mrp: 99,
      image: "images/sheetmask4.jpg"
    }
  ],
  featured:true
},

/*scrub*/

{
  id: 271,
  name: "Everyuth Advanced Walnut Scrub",
  price: 53,
  mrp: 59,
  category: "PersonalCare",
  subcategory: "Scrub",
  desc: "Walnut face scrub enriched with natural walnut shell particles that helps remove dead skin cells, dirt and impurities for smooth, clean and refreshed skin.",
  bestseller: true,

  badge: "Deep Cleansing",

  image: "images/facescrub1.jpg",

  sizes: [
    {
      size: "25g",
      price: 53,
      mrp: 59,
      image: "images/facescrub1.jpg"
    },
    {
      size: "50g",
      price: 99,
      mrp: 110,
      image: "images/facescrub1.jpg"
    }
  ]
},


/*aloevera Gel*/

{
  id: 272,
  name: "Patanjali Saundarya Aloe Vera Gel",
  price: 50,
  mrp: 55,
  category: "PersonalCare",
  subcategory: "Aloe Vera Gel",
  desc: "Hydrating aloe vera gel enriched with natural aloe vera extract that helps nourish, moisturize and soothe skin while keeping it soft, refreshed and healthy-looking.",
  bestseller: true,

  badge: "Skin Hydration",

  image: "images/aloeveragel1.jpg",

  sizes: [
    {
      size: "60ml",
      price: 50,
      mrp: 55,
      image: "images/aloeveragel1.jpg"
    },
    {
      size: "150ml",
      price: 99,
      mrp: 110,
      image: "images/aloeveragel2.jpg"
    }
  ]
},

{
  id: 273,
  name: "BIOFRESH Organic Aloe Vera Gel with Vitamin E & Antiseptic Herbs",
  price: 54,
  mrp: 60,
  category: "PersonalCare",
  subcategory: "Aloe Vera Gel",
  desc: "Organic aloe vera gel enriched with vitamin E and antiseptic herbs that helps moisturize, nourish and soothe skin while supporting anti-ageing and anti-inflammatory skin care benefits.",
  bestseller: true,

  badge: "Organic Care",

  image: "images/aloeveragel3.jpg",

  sizes: [
    {
      size: "60ml",
      price: 54,
      mrp: 60,
      image: "images/aloeveragel3.jpg"
    }
  ]
},


/*glycerin*/

{
  id: 274,
  name: "Vaidik Glycerin with Rose Water & Lemon Juice",
  price: 40,
  mrp: 40,
  category: "PersonalCare",
  subcategory: "Glycerin",
  desc: "Moisturizing glycerin enriched with rose water and lemon juice that helps nourish dry skin, lock in moisture and keep skin soft, smooth and refreshed.",

  bestseller: true,

  badge: "Moisturizing",

  image: "images/glycerin1.jpg",

  sizes: [
    {
      size: "60ml",
      price: 40,
      mrp: 40,
      image: "images/glycerin1.jpg"
    },
    {
      size: "120ml",
      price: 70,
      mrp: 70,
      image: "images/glycerin2.jpg"
    }
  ]
},

{
  id: 275,
  name: "Vedic Ratna Glycerin",
  price: 20,
  mrp: 20,
  category: "PersonalCare",
  subcategory: "Glycerin",
  desc: "Pure glycerin that helps deeply moisturize dry skin, lock in hydration and keep skin soft, smooth and nourished throughout the day.",

  bestseller: true,

  badge: "Skin Softening",

  image: "images/glycerin3.jpg",

  sizes: [
    {
      size: "45g",
      price: 20,
      mrp: 20,
      image: "images/glycerin3.jpg"
    },
    {
      size: "100g",
      price: 40,
      mrp: 40,
      image: "images/glycerin3.jpg"
    },
    {
      size: "200g",
      price: 140,
      mrp: 140,
      image: "images/glycerin3.jpg"
    }
  ]
},

/*bleach*/

{
  id: 276,
  name: "VLCC Insta Glow Gold Bleach",
  price: 74,
  mrp: 82,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Gold bleach cream that helps lighten facial hair, brighten skin tone and provide an instant glow for a radiant and refreshed appearance.",

  bestseller: true,

  badge: "Instant Glow",

  image: "images/bleach1.jpg",

  sizes: [
    {
      size: "30g",
      price: 74,
      mrp: 82,
      image: "images/bleach1.jpg"
    }
  ]
},

{
  id: 277,
  name: "Fem Fairness Saffron & Milk Crème Bleach",
  price: 33,
  mrp: 37,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Fairness crème bleach enriched with saffron and milk that helps lighten facial hair, brighten skin tone and provide a radiant glow. Formulated with an advanced skin brightening system and rejuvenating fragrance.",

  bestseller: true,

  badge: "Skin Brightening",

  image: "images/bleach2.jpg",

  sizes: [
    {
      size: "8g",
      price: 35,
      mrp: 37,
      image: "images/bleach2.jpg"
    }
  ]
},

{
  id: 278,
  name: "Fem Gold Ultra Parlour Glow Crème Bleach",
  price: 41,
  mrp: 45,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Gold crème bleach enriched with skin brightening ingredients that helps lighten facial hair, enhance skin radiance and provide an instant parlour-like glow for a fresh and luminous look.",

  bestseller: true,

  badge: "Parlour Glow",

  image: "images/bleach3.jpg",

  sizes: [
    {
      size: "10g",
      price: 41,
      mrp: 45,
      image: "images/bleach3.jpg"
    }
  ]
},


{
  id: 279,
  name: "Olivia Herb Bleach for Sensitive Skin",
  price: 50,
  mrp: 55,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Herbal bleach enriched with haldi, chandan, aloe vera and lemon that helps remove tan, lighten facial hair, enhance skin tone and soothe sensitive skin while keeping it hydrated and refreshed.",

  bestseller: true,

  badge: "Sensitive Skin",

  image: "images/bleach4.jpg",

  sizes: [
    {
      size: "15g",
      price: 50,
      mrp: 55,
      image: "images/bleach4.jpg"
    }
  ]
},

{
  id: 280,
  name: "Olivia Gold Bleach",
  price: 45,
  mrp: 50,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Gold bleach enriched with gold dust and saffron that helps fade facial hair, enhance skin brightness, reduce the appearance of dark spots and promote an even-toned radiant glow while remaining gentle on the skin.",

  bestseller: true,

  badge: "Instant Glow",

  image: "images/bleach5.jpg",

  sizes: [
    {
      size: "9g",
      price: 45,
      mrp: 50,
      image: "images/bleach5.jpg"
    }
  ]
},

{
  id: 281,
  name: "Oxylife Natural Radiance 5 Crème Bleach With Active Oxygen",
  price: 50,
  mrp: 55,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Crème bleach enriched with active oxygen that helps lighten facial hair, enhance skin radiance and provide a brighter, fresher and naturally glowing complexion.",

  bestseller: true,

  badge: "Active Oxygen",

  image: "images/bleach6.jpg",

  sizes: [
    {
      size: "9g",
      price: 50,
      mrp: 55,
      image: "images/bleach6.jpg"
    }
  ]
},

{
  id: 282,
  name: "Nature's Essence Gold Crème Bleach",
  price: 32,
  mrp: 35,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Gold crème bleach that helps lighten facial hair, brighten skin tone and provide an instant golden glow for a fresh, radiant and even-looking complexion.",

  bestseller: true,

  badge: "Gold Glow",

  image: "images/bleach7.jpg",

  sizes: [
    {
      size: "7g",
      price: 32,
      mrp: 35,
      image: "images/bleach7.jpg"
    }
  ]
},

{
  id: 283,
  name: "Nature's Essence Diamond Crème Bleach",
  price: 50,
  mrp: 55,
  category: "PersonalCare",
  subcategory: "Bleach",
  desc: "Diamond crème bleach that helps brighten skin, lighten facial hair and enhance skin radiance for a smooth, glowing and even-toned complexion. Formulated without added ammonia.",

  bestseller: true,

  badge: "Diamond Glow",

  image: "images/bleach8.jpg",

  sizes: [
    {
      size: "21g",
      price: 50,
      mrp: 55,
      image: "images/bleach8.jpg"
    }
  ]
},

/*powder*/


{
  id: 284,
  name: "BlackBerry Premium French Fragrance Talc Powder",

  price: 215,
  mrp: 219,

  category: "PersonalCare",
  subcategory: "Powder",

  desc: "Premium French fragrance talc powder that helps absorb excess moisture, keeps skin fresh and dry, and provides a long-lasting luxurious fragrance throughout the day.",

  bestseller: true,

  badge: "French Fragrance",

  image: "images/blackberry-powder1.jpg",

  sizes: [
    {
      size: "300g",
      price: 215,
      mrp: 219,
      image: "images/blackberry-powder1.jpg"
    }
  ]
},


{
  id: 285,
  name: "St. Louis Pinkberry Deo Talc Powder",

  price: 216,
  mrp: 240,

  category: "PersonalCare",
  subcategory: "Powder",

  desc: "Deo talc powder with refreshing Pinkberry fragrance that helps absorb excess moisture, keeps skin fresh and dry, and provides a long-lasting pleasant fragrance throughout the day.",

  bestseller: true,

  badge: "Long-Lasting Fragrance",

  image: "images/pinkberry-powder1.jpg",

  sizes: [
    {
      size: "300g",
      price: 210,
      mrp: 216,
      image: "images/pinkberry-powder1.jpg"
    }
  ]
},

/*bodylotion*/

{
  id: 286,
  name: "Vaseline Deep Moisture 48HR Long Lasting Moisturization Serum In Lotion",

  price: 90,
  mrp: 90,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Deep moisture serum-in-lotion enriched with moisturizing ingredients that helps restore dry skin, provides 48-hour hydration and leaves skin soft, smooth and healthy-looking.",

  bestseller: true,

  badge: "48HR Moisture",

  image: "images/vaseline-bodylotion1.jpg",

  sizes: [
    {
      size: "85ml",
      price: 90,
      mrp: 90,
      image: "images/vaseline-bodylotion1.jpg"
    },
    {
      size: "400ml",
      price: 499,
      mrp: 515,
      image: "images/vaseline-bodylotion2.jpg"
    }
  ]
},

{
  id: 287,
  name: "Vaseline Daily Brightening Body Lotion With Niacinamide",

  price: 120,
  mrp: 125,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Daily brightening body lotion enriched with Niacinamide that helps nourish skin, improve radiance and provide long-lasting moisturization for healthy and glowing skin.",

  bestseller: true,

  badge: "Niacinamide",

  image: "images/vaseline-brightening1.jpg",

  sizes: [
    {
      size: "90ml",
      price: 120,
      mrp: 125,
      image: "images/vaseline-brightening1.jpg"
    },
    {
      size: "400ml",
      price: 539,
      mrp: 565,
      image: "images/vaseline-brightening2.jpg"
    }
  ]
},

{
  id: 288,
  name: "Lakmé Peach Milk Moisturiser SPF 30 With 2% Pro-Ceramide",

  price: 139,
  mrp: 145,
  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Lightweight peach milk moisturiser enriched with 2% Pro-Ceramide and SPF 30 that helps provide daily UV defense, supports skin barrier repair and delivers long-lasting hydration for soft, healthy-looking skin.",

  bestseller: true,

  badge: "SPF 30",

  image: "images/lakme-peachmilk1.jpg",

  sizes: [
    {
      size: "60ml",
      price: 139,
      mrp: 145,
      image: "images/lakme-peachmilk1.jpg"
    },
    {
      size: "120ml",
      price: 285,
      mrp: 299,
      image: "images/lakme-peachmilk1.jpg"
    }
  ]
},

{
  id: 289,
  name: "POND'S Niacinamide Nourishing Body Lotion For Soft & Glowing Skin",

  price: 115,
  mrp: 120,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Nourishing body lotion enriched with Niacinamide that helps moisturize skin, improve radiance and provide long-lasting softness for healthy and glowing skin.",

  bestseller: true,

  badge: "Niacinamide",

  image: "images/ponds-bodylotion1.jpg",

  sizes: [
    {
      size: "90ml",
      price: 115,
      mrp: 120,
      image: "images/ponds-bodylotion1.jpg"
    }
  ]
},

{
  id: 290,
  name: "Joy Honey & Almonds Advanced Nourishing Body Lotion",

  price: 99,
  mrp: 105,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Lightweight nourishing body lotion enriched with Honey, Almonds and Shea Butter that helps keep skin soft, moisturized and healthy. Formulated with natural sunscreen filters and suitable for normal to dry skin.",

  bestseller: true,

  badge: "Honey & Almonds",

  image: "images/joy-bodylotion1.jpg",

  sizes: [
    {
      size: "100ml",
      price: 99,
      mrp: 105,
      image: "images/joy-bodylotion1.jpg"
    }
  ]
},

{
  id: 291,
  name: "Joy Hello Sun Body Sunscreen Lotion SPF 20 PA++",

  price: 140,
  mrp: 145,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Lightweight body sunscreen lotion with SPF 20 PA++ that helps protect skin from UVA and UVB rays, controls tanning and restores natural glow. Fast-absorbing formula with zero white cast, suitable for normal to oily skin.",

  bestseller: true,

  badge: "SPF 20 PA++",

  image: "images/joy-sunscreen1.jpg",

  sizes: [
    {
      size: "100ml",
      price: 140,
      mrp: 145,
      image: "images/joy-sunscreen1.jpg"
    }
  ]
},

{
  id: 292,
  name: "Minimalist SPF 30 Body Sunscreen Lotion PA+++",

  price: 490,
  mrp: 499,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Broad spectrum body sunscreen lotion with SPF 30 PA+++ that helps protect skin from UVA and UVB rays while providing nourishment and hydration. Lightweight, non-greasy formula suitable for all skin types and daily use.",

  bestseller: true,

  badge: "SPF 30 PA+++",

  image: "images/minimalist-bodysunscreen1.jpg",

  sizes: [
    {
      size: "150g",
      price: 490,
      mrp: 499,
      image: "images/minimalist-bodysunscreen1.jpg"
    }
  ],
  featured:true
},

{
  id: 293,
  name: "Vaseline Gluta-Hya Dewy Radiance Lotion For Face & Body",

  price: 399,
  mrp: 415,

  category: "PersonalCare",
  subcategory: "Body Lotion",

  desc: "Advanced brightening lotion infused with Glutathione, Hyaluronic Acid and Niacinamide that helps boost skin radiance, deeply moisturize and improve skin glow for a healthy dewy finish on face and body.",

  bestseller: true,

  badge: "Gluta-Hya",

  image: "images/vaseline-glutahya1.jpg",

  sizes: [
    {
      size: "200ml",
      price: 399,
      mrp: 415,
      image: "images/vaseline-glutahya1.jpg"
    }
  ]
},

/*perfume*/


{
  id: 294,
  name: "WOW Skin Science Luxury Perfumes For Women Gift Set",

  price: 625,
  mrp: 649,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Luxury perfume gift set featuring Floral, Woody, Oud and Aqua fragrances. Long-lasting and travel-friendly scents designed to keep you feeling fresh and confident throughout the day.",

  bestseller: true,

  badge: "Pack of 4",

  image: "images/wow-perfume1.jpg",

  sizes: [
    {
      size: "80ml",
      price: 625,
      mrp: 649,
      image: "images/wow-perfume1.jpg"
    }
  ],
  featured:true
},

{
  id: 295,
  name: "WOW Skin Science Luxury Perfumes For Men Gift Set",

  price: 625,
  mrp: 649,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Luxury perfume gift set featuring Aromatic, Aqua, Oud and Earthy fragrances. Long-lasting and travel-friendly scents crafted to keep you feeling fresh, confident and energized throughout the day.",

  bestseller: true,

  badge: "Pack of 4",

  image: "images/wow-men-perfume1.jpg",

  sizes: [
    {
      size: "80ml",
      price: 625,
      mrp: 649,
      image: "images/wow-men-perfume1.jpg"
    }
  ],

},

{
  id: 296,
  name: "Riya Intense Gold Eau De Parfum For Men & Women",

  price: 210,
  mrp: 225,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Premium Eau De Parfum with refreshing fruity and floral notes that delivers a sophisticated fragrance experience. Long-lasting formula designed to keep you feeling fresh and confident for up to 8 hours.",

  bestseller: true,

  badge: "Up To 8H",

  image: "images/riya-gold1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 210,
      mrp: 225,
      image: "images/riya-gold1.jpg"
    },
    {
      size: "100ml",
      price: 559,
      mrp: 559,
      image: "images/riya-gold1.jpg"
    }
  ]
},


{
  id: 297,
  name: "St. Louis Yara Eau De Parfum",

  price: 190,
  mrp: 198,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Elegant Eau De Parfum with a refreshing and sophisticated fragrance profile that keeps you feeling fresh, confident and pleasantly scented throughout the day. Suitable for everyday wear and special occasions.",

  bestseller: true,

  badge: "Eau De Parfum",

  image: "images/yara-perfume1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 190,
      mrp: 198,
      image: "images/yara-perfume1.jpg"
    }
  ]
},

{
  id: 298,
  name: "Logic Magnet Apparel Perfume",

  price: 190,
  mrp: 199,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Premium apparel perfume with a bold and sophisticated fragrance that helps keep you feeling fresh, confident and energized throughout the day. Suitable for daily wear and special occasions.",

  bestseller: true,

  badge: "Apparel Perfume",

  image: "images/magnet-perfume1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 190,
      mrp: 199,
      image: "images/magnet-perfume1.jpg"
    }
  ]
},

{
  id: 299,
  name: "Rosila Falcon Eau De Parfum",

  price: 175,
  mrp: 180,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Premium Eau De Parfum with a bold and refreshing fragrance crafted to leave a lasting impression. Designed for everyday confidence with a long-lasting scent suitable for both casual and special occasions.",

  bestseller: true,

  badge: "Eau De Parfum",

  image: "images/rosila-falcon1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 175,
      mrp: 180,
      image: "images/rosila-falcon1.jpg"
    }
  ]
},

{
  id: 300,
  name: "Rian Hot Lips Apparel Perfume",

  price: 239,
  mrp: 252,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Stylish apparel perfume with a refreshing and captivating fragrance that helps keep you feeling confident, fresh and pleasantly scented throughout the day. Suitable for daily wear and special occasions.",

  bestseller: true,

  badge: "Apparel Perfume",

  image: "images/rian-hotlips1.jpg",

  sizes: [
    {
      size: "60ml",
      price: 239,
      mrp: 252,
      image: "images/rian-hotlips1.jpg"
    }
  ]
},

{
  id: 301,
  name: "Riya Bawri Eau De Parfum",

  price: 195,
  mrp: 199,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Elegant Eau De Parfum with a captivating and long-lasting fragrance that blends sophistication with freshness. Perfect for everyday wear and special occasions, leaving a memorable impression throughout the day.",

  bestseller: true,

  badge: "Eau De Parfum",

  image: "images/riya-bavri1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 195,
      mrp: 199,
      image: "images/riya-bavri1.jpg"
    }
  ]
},

{
  id: 302,
  name: "St. Louis PinkBerry Eau De Parfum",

  price: 185,
  mrp: 189,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Elegant Eau De Parfum with a delightful fruity-floral fragrance that offers a refreshing and feminine scent experience. Perfect for daily wear, keeping you feeling fresh, confident and beautifully scented throughout the day.",

  bestseller: true,

  badge: "PinkBerry",

  image: "images/pinkberry-perfume1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 185,
      mrp: 189,
      image: "images/pinkberry-perfume1.jpg"
    }
  ]
},

{
  id: 303,
  name: "Logic Red Rose Apparel Perfume",

  price: 195,
  mrp: 199,

  category: "PersonalCare",
  subcategory: "Perfume",

  desc: "Unisex apparel perfume infused with a romantic rose-inspired fragrance that delivers a refreshing and long-lasting scent. Perfect for daily wear, keeping you feeling fresh, confident and pleasantly scented throughout the day.",

  bestseller: true,

  badge: "Unisex",

  image: "images/redrose-perfume1.jpg",

  sizes: [
    {
      size: "30ml",
      price: 195,
      mrp: 199,
      image: "images/redrose-perfume1.jpg"
    }
  ]
},

/*bodyspray*/

{
  id: 304,
  name: "St. Louis PinkBerry With Love Darling Deodorant Body Spray For Women",

  price: 275,
  mrp: 288,

  category: "PersonalCare",
  subcategory: "Body Spray",

  desc: "Refreshing deodorant body spray for women with a delightful PinkBerry fragrance that helps fight body odour and keeps you feeling fresh, confident and pleasantly scented throughout the day.",

  bestseller: true,

  badge: "For Women",

  image: "images/pinkberry-bodyspray1.jpg",

  sizes: [
    {
      size: "200ml",
      price: 275,
      mrp: 288,
      image: "images/pinkberry-bodyspray1.jpg"
    }
  ]
},

{
  id: 306,
  name: "Park Avenue Original Collection Good Morning Fragrance Body Spray",

  price: 349,
  mrp: 349,

  category: "PersonalCare",
  subcategory: "Body Spray",

  desc: "Refreshing body spray with the signature Good Morning fragrance that helps combat body odour and keeps you feeling fresh, active and confident throughout the day. Ideal for daily use.",

  bestseller: true,

  badge: "Good Morning",

  image: "images/parkavenue-goodmorning1.jpg",

  sizes: [
    {
      size: "200ml",
      price: 349,
      mrp: 349,
      image: "images/parkavenue-goodmorning1.jpg"
    }
  ]
},

{
  id: 307,
  name: "Armaf Blue Homme Body Spray For Men",

  price: 335,
  mrp: 349,

  category: "PersonalCare",
  subcategory: "Body Spray",

  desc: "Premium body spray for men with a fresh and masculine fragrance that helps control body odour and keeps you feeling confident, refreshed and energized throughout the day.",

  bestseller: true,

  badge: "For Men",

  image: "images/armaf-bluehomme1.jpg",

  sizes: [
    {
      size: "200ml",
      price: 335,
      mrp: 349,
      image: "images/armaf-bluehomme1.jpg"
    }
  ]
},

/*Room Spray*/

{
  id: 308,

  name: "Rosila Air Freshener Spray 200ml",

  price: 189,

  mrp: 200,

  category: "PersonalCare",

  subcategory: "Room Spray",

  desc: "Premium room freshener that instantly refreshes your room with long-lasting fragrance and creates a pleasant atmosphere.",

  bestseller: true,

  image: "images/room1.jpg",

  variants: [

    {
      name: "Rose",
      image: "images/room1.jpg"
    },

    {
      name: "Bela",
      image: "images/room2.jpg"
    },

    {
      name: "Rajnigandha",
      image: "images/room3.jpg"
    },

    {
      name: "Jasmine",
      image: "images/room4.jpg"
    },

    {
      name: "Attarful",
      image: "images/room5.jpg"
    }

  ]
},

{
  id: 309,

  name: "St. Louis Premium Air Freshener 250ml",

  price: 198,

  mrp: 220,

  category: "PersonalCare",

  subcategory: "Room Spray",

  desc: "Premium air freshener with long-lasting fragrance that instantly refreshes your room and creates a pleasant atmosphere.",

  bestseller: true,

  image: "images/stlouis1.jpg",

  variants: [

    {
      name: "White Street London",
      image: "images/stlouis1.jpg"
    },

    {
      name: "Black Code",
      image: "images/stlouis2.jpg"
    },

    {
      name: "Blueberry",
      image: "images/stlouis3.jpg"
    },

    {
      name: "Roses",
      image: "images/stlouis4.jpg"
    }

  ]
},


/*Hair Oil*/

{
  id: 310,

  name: "Hair & Care Damage Repair Non-Sticky Hair Oil with Aloe Vera, Olive Oil & Green Tea",

  price: 60,

  mrp: 60,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Non-sticky hair oil enriched with Aloe Vera, Olive Oil and Green Tea that helps nourish hair, reduce damage and keep hair soft, smooth and healthy.",

  bestseller: true,

  image: "images/haircare1.jpg",

  sizes: [

    {
      size: "100ml",
      price: 60,
      mrp: 60,
      image: "images/haircare1.jpg"
    },

    {
      size: "300ml",
      price: 195,
      mrp: 199,
      image: "images/haircare1.jpg"
    }

  ]
},


{
  id: 311,

  name: "Dabur Amla Hair Oil for Strong, Long & Thick Hair",

  price: 52,

  mrp: 52,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Enriched with the goodness of Amla, this nourishing hair oil helps strengthen hair, promote healthy growth and keep hair long, thick and shiny.",

  bestseller: true,

  image: "images/dabur-amla1.jpg",

  sizes: [

    {
      size: "136ml",
      price: 52,
      mrp: 55,
      image: "images/dabur-amla1.jpg"
    },

    {
      size: "223ml",
      price: 90,
      mrp: 92,
      image: "images/dabur-amla1.jpg"
    },

    {
      size: "323ml",
      price: 135,
      mrp: 137,
      image: "images/dabur-amla1.jpg"
    },

    {
      size: "450ml",
      price: 199,
      mrp: 207,
      image: "images/dabur-amla1.jpg"
    }

  ]
},

{
  id: 312,

  name: "Dabur Sarson Amla Hair Oil",

  price: 42,

  mrp: 45,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "A nourishing blend of Sarson and Amla that helps strengthen hair roots, reduce dryness and keep hair healthy, strong and naturally shiny.",

  bestseller: true,

  image: "images/dabur-sarson1.jpg",

  sizes: [

    {
      size: "140ml",
      price: 42,
      mrp: 45,
      image: "images/dabur-sarson1.jpg"
    },

    {
      size: "170ml",
      price: 62,
      mrp: 65,
      image: "images/dabur-sarson1.jpg"
    },

    {
      size: "300ml",
      price: 105,
      mrp: 110,
      image: "images/dabur-sarson1.jpg"
    }

  ]
},

{
  id: 313,

  name: "Bajaj Almond Drops Hair Oil | 6X Vitamin E Nourishment",

  price: 35,
  mrp: 39,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Enriched with 6X Vitamin E and Almond Oil, this light and non-sticky hair oil helps nourish hair, reduce hair fall and keep hair soft, smooth and healthy.",

  bestseller: true,

  image: "images/bajaj-almond1.jpg",

  sizes: [

    {
      size: "50ml",
      price: 35,
      mrp: 39,
      image: "images/bajaj-almond1.jpg"
    },

    {
      size: "114ml",
      price: 75,
      mrp: 80,
      image: "images/bajaj-almond1.jpg"
    },

    {
      size: "190ml",
      price: 169,
      mrp: 175,
      image: "images/bajaj-almond1.jpg"
    },

    {
      size: "258ml",
      price: 229,
      mrp: 240,
      image: "images/bajaj-almond1.jpg"
    }

  ]
},

{
  id: 314,

  name: "Keo Karpin Hair Oil with Natural Vitamin E & Olive Oil",

  price: 50,
  mrp: 55,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Non-sticky hair oil enriched with Natural Vitamin E and Olive Oil that helps nourish hair, improve softness and keep hair healthy, smooth and manageable.",

  bestseller: true,

  image: "images/keokarpin1.jpg",

  sizes: [

    {
      size: "100ml",
      price: 50,
      mrp: 55,
      image: "images/keokarpin1.jpg"
    },

    {
      size: "200ml",
      price: 95,
      mrp: 100,
      image: "images/keokarpin1.jpg"
    }

  ]
},

{
  id: 315,

  name: "Kesh King Gold Ayurvedic Hair Oil with 21 Herbs & Gro-Biotin",

  price: 95,
  mrp: 99,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Ayurvedic hair oil enriched with 21 herbs and Gro-Biotin that helps reduce hair fall, nourish the scalp and support stronger, healthier and thicker-looking hair.",

  bestseller: true,

  image: "images/keshking-gold1.jpg",

  sizes: [

    {
      size: "50ml",
      price: 95,
      mrp: 99,
      image: "images/keshking-gold1.jpg"
    },

    {
      size: "300ml",
      price: 349,
      mrp: 375,
      image: "images/keshking-gold1.jpg"
    }

  ]
},

{
  id: 316,

  name: "Mama Earth Onion Hair Oil with Onion Oil & Redensyl for Hair Fall Control",

  price: 269,
  mrp: 299,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Enriched with Onion Oil and Redensyl, this nourishing hair oil helps reduce hair fall, strengthen hair roots and promote healthier, thicker-looking hair.",

  bestseller: true,

  image: "images/onion-oil1.jpg",

  sizes: [

    {
      size: "100ml",
      price: 269,
      mrp: 299,
      image: "images/onion-oil1.jpg"
    },

    {
      size: "150ml",
      price: 399,
      mrp: 419,
      image: "images/onion-oil1.jpg"
    }

  ]
},

{
  id: 317,

  name: "Parachute 100% Pure Coconut Oil",

  price: 315,
  mrp: 329,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Made from 100% pure coconut oil, this nourishing hair oil helps strengthen hair, reduce dryness and keep hair naturally soft, smooth and healthy.",

  bestseller: true,

  image: "images/parachute1.jpg",

  sizes: [

    {
      size: "500ml",
      price: 315,
      mrp: 329,
      image: "images/parachute1.jpg"
    }

  ]
},
{
  id: 318,

  name: "Bajaj 100% Pure Coconut Hair Oil",

  price: 89,
  mrp: 95,

  category: "PersonalCare",

  subcategory: "Hair Oil",

  desc: "Made from 100% pure coconut oil, this nourishing hair oil helps strengthen hair, reduce dryness and keep hair soft, healthy and naturally shiny.",

  bestseller: true,

  image: "images/bajaj-coconut1.jpg",

  sizes: [

    {
      size: "175ml",
      price: 89,
      mrp: 95,
      image: "images/bajaj-coconut1.jpg"
    }

  ]
},

/*shampoo*/

{
  id: 319,

  name: "Clinic Plus Strong & Long Shampoo with Milk Proteins & Multivitamins",

  price: 45,
  mrp: 49,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Enriched with Milk Proteins and Multivitamins, this strengthening shampoo helps nourish hair, reduce breakage and support healthy, long and strong hair.",

  bestseller: true,

  image: "images/clinicplus1.jpg",

  sizes: [

    {
      size: "80ml",
      price: 45,
      mrp: 49,
      image: "images/clinicplus1.jpg"
    },

    {
      size: "175ml",
      price: 135,
      mrp: 140,
      image: "images/clinicplus1.jpg"
    },

    {
      size: "355ml",
      price: 329,
      mrp: 340,
      image: "images/clinicplus1.jpg"
    }

  ]
},

{
  id: 320,

  name: "Mamaearth Onion Hair Fall Shampoo with Keratin",

  price: 185,
  mrp: 199,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Enriched with Onion Oil and Keratin, this nourishing shampoo helps reduce hair fall, strengthen hair roots and support healthier, stronger and smoother hair.",

  bestseller: true,

  image: "images/mamaearth-onion1.jpg",

  sizes: [

    {
      size: "180ml",
      price: 185,
      mrp: 199,
      image: "images/mamaearth-onion1.jpg"
    },

    {
      size: "250ml",
      price: 325,
      mrp: 349,
      image: "images/mamaearth-onion1.jpg"
    }

  ]
},

{
  id: 321,

  name: "Kesh King Scalp & Hair Medicine Anti Hairfall Shampoo",

  price: 65,
  mrp: 69,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Ayurvedic anti-hairfall shampoo that helps cleanse the scalp, reduce hair fall and support stronger, healthier and nourished hair from root to tip.",

  bestseller: true,

  image: "images/keshking-shampoo1.jpg",

  sizes: [

    {
      size: "90ml",
      price: 65,
      mrp: 69,
      image: "images/keshking-shampoo1.jpg"
    },

    {
      size: "200ml",
      price: 149,
      mrp: 155,
      image: "images/keshking-shampoo1.jpg"
    }

  ]
},

{
  id: 322,

  name: "Pantene Advanced Hairfall Solution Hairfall Control Shampoo",

  price: 69,
  mrp: 75,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Pro-V enriched hairfall control shampoo that helps reduce hair fall due to breakage, strengthens hair and leaves it soft, smooth and healthy-looking.",

  bestseller: true,

  image: "images/pantene1.jpg",

  sizes: [

    {
      size: "75ml",
      price: 69,
      mrp: 75,
      image: "images/pantene1.jpg"
    },

    {
      size: "180ml",
      price: 179,
      mrp: 189,
      image: "images/pantene1.jpg"
    }

  ]
},

{
  id: 323,

  name: "Sunsilk Radiant Black Shine Shampoo with Vita-Gloss Complex",

  price: 54,
  mrp: 54,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Infused with Vita-Gloss Complex, this nourishing shampoo helps cleanse hair, enhance natural shine and leave hair smooth, radiant and healthy-looking.",

  bestseller: true,

  image: "images/sunsilk-black1.jpg",

  sizes: [

    {
      size: "80ml",
      price: 49,
      mrp: 54,
      image: "images/sunsilk-black1.jpg"
    },

    {
      size: "180ml",
      price: 149,
      mrp: 158,
      image: "images/sunsilk-black1.jpg"
    }

  ]
},

{
  id: 324,

  name: "Dove Hairfall Rescue Shampoo with Nutrilock Actives",

  price: 165,
  mrp: 172,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Enriched with Nutrilock Actives, this nourishing shampoo helps reduce hair fall due to breakage, strengthens hair and leaves it soft, smooth and healthy-looking.",

  bestseller: true,

  image: "images/dove-hairfall1.jpg",

  sizes: [

    {
      size: "180ml",
      price: 165,
      mrp: 172,
      image: "images/dove-hairfall1.jpg"
    }

  ]
},

{
  id: 325,

  name: "L'Oréal Paris Total Repair 5 Shampoo with Keratin XS Technology",

  price: 179,
  mrp: 189,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Powered by Keratin XS Technology, this repair shampoo helps fight the 5 signs of hair damage including frizz, breakage, dryness, stiffness and split ends, leaving hair smoother, stronger and healthier-looking.",

  bestseller: true,

  image: "images/loreal-repair1.jpg",

  sizes: [

    {
      size: "200ml",
      price: 179,
      mrp: 189,
      image: "images/loreal-repair1.jpg"
    }

  ]
},

{
  id: 326,

  name: "Head & Shoulders Anti Dandruff Shampoo Smooth & Silky",

  price: 75,
  mrp: 79,

  category: "PersonalCare",

  subcategory: "Shampoo",

  desc: "Anti-dandruff shampoo that helps fight dandruff, cleanse the scalp and leave hair smooth, silky and manageable with every wash.",

  bestseller: true,

  image: "images/headshoulders1.jpg",

  sizes: [

    {
      size: "72ml",
      price: 75,
      mrp: 79,
      image: "images/headshoulders1.jpg"
    },

    {
      size: "180ml",
      price: 189,
      mrp: 199,
      image: "images/headshoulders1.jpg"
    }

  ]
},

/*conditionar*/

{
  id: 327,

  name: "L'Oréal Paris Total Repair 5 Restoring Conditioner",

  price: 265,
  mrp: 279,

  category: "PersonalCare",

  subcategory: "Conditioner",

  desc: "Powered by Total Repair 5 technology, this restoring conditioner helps nourish damaged hair, reduce dryness and leave hair smoother, softer and more manageable.",

  bestseller: true,

  image: "images/loreal-conditioner1.jpg",

  sizes: [

    {
      size: "180ml",
      price: 265,
      mrp: 279,
      image: "images/loreal-conditioner1.jpg"
    }

  ]
},

{
  id: 328,

  name: "Head & Shoulders Anti-Hairfall Conditioner",

  price: 85,
  mrp: 90,

  category: "PersonalCare",

  subcategory: "Conditioner",

  desc: "Anti-hairfall conditioner that helps reduce hair breakage, nourish hair strands and leave hair smoother, stronger and easier to manage.",

  bestseller: true,

  image: "images/headshoulders-conditioner1.jpg",

  sizes: [

    {
      size: "80ml",
      price: 85,
      mrp: 90,
      image: "images/headshoulders-conditioner1.jpg"
    }

  ]
},

{
  id: 329,

  name: "Dove Daily Shine Hair Conditioner with Nutritive Serum",

  price: 105,
  mrp: 120,

  category: "PersonalCare",

  subcategory: "Conditioner",

  desc: "Enriched with Nutritive Serum, this daily shine conditioner helps detangle hair, control frizz and leave hair smooth, soft and naturally shiny.",

  bestseller: true,

  image: "images/dove-conditioner1.jpg",

  sizes: [

    {
      size: "75ml",
      price: 105,
      mrp: 120,
      image: "images/dove-conditioner1.jpg"
    },

    {
      size: "175ml",
      price: 279,
      mrp: 285,
      image: "images/dove-conditioner1.jpg"
    }

  ]
},

/*hairserum*/

{
  id: 330,

  name: "Livon Hair Serum for Dry & Frizzy Hair with Vitamin E & Argan Oil",

  price: 65,
  mrp: 70,

  category: "PersonalCare",

  subcategory: "Hair Serum",

  desc: "Enriched with Vitamin E and Argan Oil, this lightweight leave-in hair serum helps control frizz, add shine, improve smoothness and protect hair from damage.",

  bestseller: true,

  image: "images/livon-serum1.jpg",

  sizes: [

    {
      size: "20ml",
      price: 65,
      mrp: 70,
      image: "images/livon-serum1.jpg"
    },

    {
      size: "100ml",
      price: 339,
      mrp: 350,
      image: "images/livon-serum1.jpg"
    }

  ]
},

{
  id: 331,

  name: "Streax Professional Vitariche Gloss Hair Serum with Vitamin E & Macadamia Oil",

  price: 145,
  mrp: 149,

  category: "PersonalCare",

  subcategory: "Hair Serum",

  desc: "Enriched with Vitamin E and Macadamia Oil, this professional hair serum helps control frizz, enhance shine, improve smoothness and keep curly, straight and wavy hair looking healthy and manageable.",

  bestseller: true,

  image: "images/streax-serum1.jpg",

  sizes: [

    {
      size: "45ml",
      price: 145,
      mrp: 149,
      image: "images/streax-serum1.jpg"
    },

    {
      size: "115ml",
      price: 329,
      mrp: 340,
      image: "images/streax-serum1.jpg"
    }

  ]
},

{
  id: 332,

  name: "L'Oréal Paris Total Repair 5 Hair Serum with Keratin XS Technology",

  price: 379,
  mrp: 399,

  category: "PersonalCare",

  subcategory: "Hair Serum",

  desc: "Powered by Keratin XS Technology, this lightweight hair serum helps fight the 5 signs of hair damage including frizz, breakage, dryness, stiffness and split ends, leaving hair smooth, shiny and manageable.",

  bestseller: true,

  image: "images/loreal-serum1.jpg",

  sizes: [

    {
      size: "80ml",
      price: 379,
      mrp: 399,
      image: "images/loreal-serum1.jpg"
    }

  ]
},

/*hair remover cream*/

{
  id: 333,

  name: "Ikin Gold Hair Remover Cream",

  price: 70,
  mrp: 99,

  category: "PersonalCare",

  subcategory: "Hair Removal Cream",

  desc: "Gentle hair removal cream that helps remove unwanted hair quickly while leaving skin feeling soft, smooth and refreshed.",

  bestseller: true,

  image: "images/ikin-gold1.jpg",

  sizes: [

    {
      size: "60g",
      price: 70,
      mrp: 99,
      image: "images/ikin-gold1.jpg"
    }

  ]
},

{
  id: 334,

  name: "Ikin Hair Remover Cream Enchanting Rose with Carrot & Soy Protein",

  price: 70,
  mrp: 99,

  category: "PersonalCare",

  subcategory: "Hair Removal Cream",

  desc: "Hair removal cream enriched with Rose, Carrot and Soy Protein that helps remove unwanted hair effectively while leaving skin soft, smooth and beautifully refreshed.",

  bestseller: true,

  image: "images/ikin-rose1.jpg",

  sizes: [

    {
      size: "60g",
      price: 70,
      mrp: 99,
      image: "images/ikin-rose1.jpg"
    }

  ]
},

{
  id: 335,

  name: "Ikin Hair Remover Cream with Papaya and Aloe Vera Extract",

  price: 70,
  mrp: 99,

  category: "PersonalCare",

  subcategory: "Hair Removal Cream",

  desc: "Hair removal cream enriched with Papaya and Aloe Vera Extract that helps remove unwanted hair effectively while leaving skin soft, smooth and moisturized.",

  bestseller: true,

  image: "images/ikin-papaya1.jpg",

  sizes: [

    {
      size: "60g",
      price: 70,
      mrp: 99,
      image: "images/ikin-papaya1.jpg"
    }

  ]
},

{
  id: 336,

  name: "Hilary Rhoda Gentle Touch Hair Removal Cream with Aloe Vera & Niacinamide",

  price: 119,
  mrp: 129,

  category: "PersonalCare",

  subcategory: "Hair Removal Cream",

  desc: "Gentle hair removal cream enriched with Aloe Vera Extract and Niacinamide that helps remove unwanted hair from hands, legs, underarms and bikini line while leaving skin smooth, soft and moisturized.",

  bestseller: true,

  image: "images/hilary-rhoda1.jpg",

  sizes: [

    {
      size: "50g",
      price: 119,
      mrp: 129,
      image: "images/hilary-rhoda1.jpg"
    }

  ]
},

/*wax*/

{
  id: 337,

  name: "Atisundar Zara Aloe Vera Hair Remover Wax",

  price: 129,
  mrp: 159,

  category: "PersonalCare",

  subcategory: "Wax",

  desc: "Aloe Vera enriched hair removal wax that helps remove unwanted hair effectively while leaving skin smooth, soft and refreshed after waxing.",

  bestseller: true,

  image: "images/zara-wax1.jpg",

  sizes: [

    {
      size: "500g",
      price: 129,
      mrp: 159,
      image: "images/zara-wax1.jpg"
    }

  ]
},

{
  id: 338,

  name: "Atisundar Zara Hot Wax",

  price: 129,
  mrp: 159,

  category: "PersonalCare",

  subcategory: "Wax",

  desc: "Hot wax formulated for effective hair removal, helping remove unwanted hair from the root while leaving skin smooth, clean and soft after waxing.",

  bestseller: true,

  image: "images/zara-hotwax1.jpg",

  sizes: [

    {
      size: "500g",
      price: 129,
      mrp: 159,
      image: "images/zara-hotwax1.jpg"
    }

  ]
},

{
  id: 339,

  name: "Atisundar Zara Chocolate Wax",

  price: 129,
  mrp: 159,

  category: "PersonalCare",

  subcategory: "Wax",

  desc: "Chocolate wax designed for effective hair removal while helping leave skin feeling smooth, soft and nourished after waxing.",

  bestseller: true,

  image: "images/zara-chocolate1.jpg",

  sizes: [

    {
      size: "500g",
      price: 129,
      mrp: 159,
      image: "images/zara-chocolate1.jpg"
    }

  ]
},

{
  id: 340,

  name: "Atisundar Zara White Chocolate Wax",

  price: 129,
  mrp: 159,

  category: "PersonalCare",

  subcategory: "Wax",

  desc: "White Chocolate Wax designed for effective hair removal while helping leave skin smooth, soft and nourished after waxing.",

  bestseller: true,

  image: "images/zara-whitechocolate1.jpg",

  sizes: [

    {
      size: "500g",
      price: 129,
      mrp: 159,
      image: "images/zara-whitechocolate1.jpg"
    }

  ]
},

{
  id: 341,

  name: "Honey Skin Hot Wax 100% Natural Resin Wax",

  price: 119,
  mrp: 145,

  category: "PersonalCare",

  subcategory: "Wax",

  desc: "100% natural resin wax designed for effective hair removal, helping remove unwanted hair from the root while leaving skin smooth, clean and soft after waxing.",

  bestseller: true,

  image: "images/honeyskin-wax1.jpg",

  sizes: [

    {
      size: "600g",
      price: 119,
      mrp: 145,
      image: "images/honeyskin-wax1.jpg"
    }

  ]
},

{
  id: 342,

  name: "Rica White Chocolate Liposoluble Painless Hair Removal Wax for Men & Women",

  price: 1290,
  mrp: 1350,

  category: "PersonalCare",

  subcategory: "Wax",

  badge: "Premium",

  desc: "Premium White Chocolate Liposoluble Wax specially formulated for dry skin. Helps provide quick and easy hair removal, supports tan removal and leaves skin soft, smooth and nourished after waxing.",

  bestseller: true,

  image: "images/rica-whitechocolate1.jpg",

  sizes: [

    {
      size: "800ml",
      price: 1290,
      mrp: 1350,
      image: "images/rica-whitechocolate1.jpg"
    }

  ]
},


/*wax heater*/
{
  id: 343,

  name: "Sheel Beauty Wax Heater",

  price: 159,
  mrp: 200,

  category: "PersonalCare",

  subcategory: "Wax Heater",

  desc: "Shock-proof wax heater designed to melt wax efficiently for smooth and effective hair removal. Ideal for home and salon use.",

  bestseller: true,

  badge: "Salon Professional",

  image: "images/sheel-heater1.jpg"
},

{
  id: 344,

  name: "Ozomax Shiny Electric Wax Heater",

  badge: "Salon Professional",

  price: 449,
  mrp: 490,

  category: "PersonalCare",

  subcategory: "Wax Heater",

  desc: "Electric wax heater designed for quick and even wax melting. Ideal for smooth and effective hair removal at home or in salons. Shock-proof design for safe and convenient use.",

  bestseller: true,

  image: "images/ozomax-heater1.jpg"
},

{
  id: 345,

  name: "Pro Max 100 Professional Wax Heater",

  badge: "Salon Professional",

  price: 569,
  mrp: 620,

  category: "PersonalCare",

  subcategory: "Wax Heater",

  desc: "Professional wax heater designed for salon and advanced home use. Provides quick and even wax melting for smooth, efficient and convenient hair removal sessions.",

  bestseller: true,

  image: "images/promax100-heater1.jpg"
},

/*Wax Patti*/

{
  id: 346,

  name: "Sheel Long Lasting Non-Woven Wax Strips",

  price: 119,
  mrp: 145,

  category: "PersonalCare",

  subcategory: "Wax Patti",

  desc: "Premium non-woven wax strips designed for easy, safe and effective hair removal. Suitable for use with all types of wax and ideal for home and salon use.",

  bestseller: true,

  image: "images/sheel-waxstrip1.jpg",

 badge: "90 Strips"
},


/*wax strips*/

{
  id: 347,

  name: "Atisundar Zara Depilatory Waxing Strips with Strawberry Gel 20 Pieces(Pack)",

  price: 229,
  mrp: 249,

  category: "PersonalCare",

  subcategory: "Wax Strip",

  desc: "Ready-to-use depilatory waxing strips enriched with Strawberry Gel for quick and convenient hair removal. Helps leave skin smooth, soft and refreshed.",

  bestseller: true,

  image: "images/zara-waxstrip1.jpg",

  badge: "20 Pieces"
},

{
  id: 348,

  name: "Atisundar Zara Depilatory Waxing Strips Green Tea 20 Pieces(Pack)",

  price: 229,
  mrp: 249,

  category: "PersonalCare",

  subcategory: "Wax Strip",

  desc: "Ready-to-use depilatory waxing strips enriched with Green Tea extracts for quick and convenient hair removal. Helps leave skin smooth, soft and refreshed after use.",

  bestseller: true,

  image: "images/zara-greentea-strip1.jpg",

  badge: "20 Pieces"
},

/*Tooth Brush*/

{
  id: 349,

  name: "Aeries Lotus Flex Tooth Brush",

  price: 59,
  mrp: 70,

  category: "PersonalCare",

  subcategory: "Tooth Brush",

  desc: "Extra soft bristle toothbrush designed for gentle and effective cleaning of teeth and gums. Features a comfortable grip and flexible design for daily oral care.",

  bestseller: true,

  image: "images/lotus-flex1.jpg",

  badge: "Extra Soft"
},

{
  id: 350,

  name: "Dr. Care Sensitive Toothbrush",

  price: 39,
  mrp: 50,

  category: "PersonalCare",

  subcategory: "Tooth Brush",
  bestseller: true,

  desc: "Sensitive toothbrush designed for gentle cleaning of teeth and gums. Soft bristles help provide effective oral care while being comfortable for daily use.",

  bestseller: true,

  badge: "Sensitive Care",

  image: "images/drcare-sensitive1.jpg"
},

{
  id: 351,

  name: "KiddoCare Kids Toothbrush Soft Bristles 3+ Years",

  price: 25,
  mrp: 40,

  category: "PersonalCare",

  subcategory: "Tooth Brush",

  bestseller: true,

  desc: "Kids toothbrush with extra soft bristles specially designed for children aged 3+ years. Gentle on gums, comfortable to hold and helps make daily brushing fun and effective.",

  badge: "Kids 3+",

  image: "images/kiddocare1.jpg"
},

/*Tooth Paste*/

{
  id: 352,

  name: "Colgate Strong Teeth Toothpaste",

  price: 65,
  mrp: 70,

  category: "PersonalCare",

  subcategory: "Tooth Paste",

  bestseller: true,

  desc: "Daily toothpaste with Calcium Boost and Arginine that helps strengthen teeth, provide cavity protection and maintain overall oral health.",

  badge: "Cavity Protection",

  image: "images/colgate-strong1.jpg",

  sizes: [

    {
      size: "100g",
      price: 65,
      mrp: 70,
      image: "images/colgate-strong1.jpg"
    }

  ]
},

{
  id: 353,

  name: "Closeup Everfresh+ Toothpaste with Zinc Fresh Technology",

  price: 50,
  mrp: 55,

  category: "PersonalCare",

  subcategory: "Tooth Paste",

  bestseller: true,

  desc: "Advanced freshness toothpaste with Zinc Fresh Technology that helps provide long-lasting fresh breath, effective cleaning and a refreshing brushing experience.",

  badge: "Fresh Breath",

  image: "images/closeup-everfresh1.jpg",

  sizes: [

    {
      size: "80g",
      price: 50,
      mrp: 55,
      image: "images/closeup-everfresh1.jpg"
    },

    {
      size: "150g",
      price: 139,
      mrp: 145,
      image: "images/closeup-everfresh2.jpg"
    }

  ]
},

/*Gloves*/

{
  id: 354,

  name: "Cooling UV Protection Arm Sleeves (Pack of 2)",

  price: 99,
  mrp: 150,

  category: "PersonalCare",

  subcategory: "Gloves",

  bestseller: true,

  desc: "Stretchable cooling arm sleeves designed to provide sun protection, comfort and coverage during driving, outdoor activities, cycling and daily use.",

  badge: "UV Protection",

  image: "images/arm-sleeve1.jpg",



},

{
  id: 355,

  name: "Ice Blasting Cooling Arm Sleeve",

  price: 79,
  mrp: 90,

  category: "PersonalCare",

  subcategory: "Gloves",
  bestseller: true,

  desc: "Cooling arm sleeve designed for UV protection, moisture absorption and breathable comfort. Ideal for driving, riding, outdoor activities and daily use.",

  badge: "Cooling Effect",

  image: "images/ice-blasting-sleeve1.jpg"
},

/*Mehendi*/

{
  id: 356,

  name: "Jasmin Mehandi Fast Cone",

  price: 55,
  mrp: 60,

  category: "PersonalCare",

  subcategory: "Mehendi",
  bestseller: true,

  desc: "Fast cone mehendi with rich color formulation, smooth application and long-lasting stain. Ideal for festivals, weddings and special occasions.",

  badge: "Rich Colour",

  image: "images/jasmin-mehendi1.jpg",

  badge: "Pack of 12"
},

{
  id: 357,

  name: "Neeta Mehendi Cone Regular",

  price: 55,
  mrp: 60,

  category: "PersonalCare",

  subcategory: "Mehendi",
  bestseller: true,

  desc: "100% natural henna based mehendi cone designed for smooth application and rich long-lasting colour. Suitable for festivals, weddings and special occasions.",

  badge: "Natural Henna",

  image: "images/neeta-mehendi1.jpg",

  badge: "Pack of 12"
},

/*Fancy Juda*/

{
  id: 358,

  name: "Fancy Hair Juda (Black)",

  price: 129,
  mrp: 150,

  category: "Accessories",

  subcategory: "Fancy Juda",
  bestseller: true,

  desc: "Elegant hair juda designed to enhance traditional and festive hairstyles. Lightweight, comfortable to wear and perfect for weddings, parties and special occasions.",

  badge: "Premium Quality",

  image: "images/fancy-juda1.jpg"
},

{
  id: 359,

  name: "Fancy Hair Juda Crystal Design (Brown)",

  price: 129,
  mrp: 150,

  category: "Accessories",

  subcategory: "Fancy Juda",
  bestseller: true,

  desc: "Premium crystal-studded hair juda designed to enhance traditional and festive hairstyles. Lightweight, elegant and perfect for weddings, parties and special occasions.",

  badge: "Premium Quality",

  image: "images/fancy-juda2.jpg"
},

/*Handkerchief*/


{
  id: 360,

  name: "Soft Floral Handkerchief Set of 3",

  price: 90,
  mrp: 120,

  category: "Accessories",

  subcategory: "Handkerchief",
  bestseller: true,

  desc: "Soft and absorbent floral handkerchief set designed for daily use. Lightweight, comfortable and gentle on skin with an attractive floral design.",

  badge: "Soft Fabric",

  image: "images/handkerchief1.jpg",
},

{
  id: 361,

  name: "Soft Floral Handkerchief Set of 3",

  price: 90,
  mrp: 120,

  category: "Accessories",

  subcategory: "Handkerchief",
  bestseller: true,

  desc: "Soft and absorbent floral handkerchief set designed for daily use. Lightweight, comfortable and gentle on skin with an attractive floral design.",

  badge: "Soft Fabric",

  image: "images/handkerchief2.jpg",
},


{
  id: 362,

  name: "Soft Embroidered Handkerchief Set of 3",

  price: 90,
  mrp: 120,

  category: "Accessories",

  subcategory: "Handkerchief",
  bestseller: true,

  desc: "Soft and absorbent handkerchief set with elegant embroidered detailing. Lightweight, comfortable and suitable for everyday use.",

  badge: "Premium Soft",

  image: "images/handkerchief3.jpg",
},

{
  id: 363,

  name: "Premium Textured Handkerchief Set of 3",

  price: 90,
  mrp: 120,

  category: "Accessories",

  subcategory: "Handkerchief",
  bestseller: true,

  desc: "Soft and absorbent textured handkerchief set designed for daily use. Comfortable, durable and gentle on skin with a premium woven finish.",

  badge: "Premium Soft",

  image: "images/handkerchief4.jpg",
},

/*Towels*/

{
  id: 364,

  name: "Premium Floral Microfiber Bath Towel",

  price: 390,
  mrp: 499,

  category: "Accessories",

  subcategory: "Towels",
  bestseller: true,

  desc: "Soft and highly absorbent microfiber bath towel designed for everyday comfort. Lightweight, quick-drying and gentle on skin with an elegant floral pattern.",

  badge: "Premium Soft",

  image: "images/towel1.jpg",
},


{
  id: 365,

  name: "Premium Floral Microfiber Bath Towel",

  price: 390,
  mrp: 499,

  category: "Accessories",

  subcategory: "Towels",
  bestseller: true,

  desc: "Soft and highly absorbent microfiber bath towel designed for everyday comfort. Lightweight, quick-drying and gentle on skin with a beautiful floral print.",

  badge: "Premium Soft",

  image: "images/towel2.jpg",
},

{
  id: 366,

  name: "Premium Floral Microfiber Bath Towel",

  price: 390,
  mrp: 499,

  category: "Accessories",

  subcategory: "Towels",
  bestseller: true,

  desc: "Soft and highly absorbent microfiber bath towel designed for everyday comfort. Lightweight, quick-drying and gentle on skin with an elegant floral pattern.",

  badge: "Luxury Towel",

  image: "images/towel3.jpg",
},

{
  id: 367,

  name: "Premium Microfiber Bath Towel",

  price: 450,
  mrp: 599,

  category: "Accessories",

  subcategory: "Towels",
  bestseller: true,

  desc: "Ultra-soft and highly absorbent microfiber bath towel designed for superior comfort. Lightweight, quick-drying and gentle on skin, making it perfect for everyday use.",

  badge: "Luxury Towel",

  image: "images/towel4.jpg",
},

/*Keychains*/

{
  id: 368,

  name: "Rohit Sharma Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Premium metal keychain featuring a stylish Rohit Sharma-inspired design. Lightweight, durable and perfect for keys, bags and everyday use.",

  badge: "Cricket Fan",

  image: "images/keychain1.jpg",
},

{
  id: 369,

  name: "Jai Shri Shyam Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Premium metal keychain featuring the sacred Jai Shri Shyam design. Durable, lightweight and perfect for keys, bags and daily use.",

  badge: "Spiritual",

  image: "images/keychain2.jpg",
},

{
  id: 370,

  name: "Butterfly Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Stylish butterfly-shaped metal keychain with a colorful design. Lightweight, durable and perfect for keys, bags and gifting.",

  badge: "Cute Design",

  image: "images/keychain3.jpg",
},

{
  id: 371,

  name: "Heart Photo Frame Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Stylish heart-shaped photo frame keychain designed to carry your favorite memories. Lightweight, durable and perfect for keys, bags and gifting.",

  badge: "Gift Item",

  image: "images/keychain4.jpg",
},

{
  id: 372,

  name: "Dad Heart Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Stylish heart-shaped metal keychain with 'Dad' design. Durable, lightweight and perfect for daily use, gifting and carrying with keys or bags.",

  badge: "Gift Item",

  image: "images/keychain5.jpg",
},


{
  id: 373,

  name: "Cartoon Rubber Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Cute cartoon-themed rubber keychain with colorful design. Lightweight, durable and perfect for keys, bags, backpacks and gifting.",

  badge: "Cute Design",

  image: "images/keychain6.jpg",
},

{
  id: 374,

  name: "Cute Boy Doll Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Adorable boy doll keychain with a charming design. Lightweight, durable and perfect for keys, handbags, backpacks and gifting.",

  badge: "Cute Design",

  image: "images/keychain7.jpg",
},

{
  id: 375,

  name: "Couple Heart Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Elegant heart-shaped metal keychain featuring a romantic couple design. Durable, lightweight and perfect for gifting, keys, handbags and daily use.",

  badge: "Gift Item",

  image: "images/keychain8.jpg",
},

{
  id: 376,

  name: "Evil Eye Owl Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Stylish owl-themed metal keychain with evil eye beads. Lightweight, durable and perfect for keys, bags, gifting and everyday use.",

  badge: "Lucky Charm",

  image: "images/keychain9.jpg",
},

{
  id: 377,

  name: "Multiline Mom Dad Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Colorful 'Multiline Mom Dad' metal keychain with vibrant lettering design. Lightweight, durable and perfect for keys, bags and gifting.",

  badge: "Gift Item",

  image: "images/keychain10.jpg",
},

{
  id: 378,

  name: "Om Evil Eye Metal Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Spiritual Om symbol metal keychain with evil eye beads. Stylish, durable and perfect for keys, bags, gifting and everyday use.",

  badge: "Lucky Charm",

  image: "images/keychain11.jpg",
},

{
  id: 379,

  name: "Cute Santa Doll Keychain",

  price: 99,
  mrp: 149,

  category: "Accessories",

  subcategory: "Keychains",
  bestseller: true,

  desc: "Adorable Santa Claus doll keychain with a cute festive design. Lightweight, durable and perfect for keys, bags, backpacks and gifting.",

  badge: "Cute Design",

  image: "images/keychain12.jpg",
},


/*Mangalsutra*/

{
  id: 380,

  name: "Traditional Gold Plated Mangalsutra",

  price: 110,
  mrp: 149,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Elegant gold-plated mangalsutra with classic black beads and a stylish pendant design. Perfect for daily wear, festive occasions and traditional styling.",

  badge: "Traditional",

  image: "images/mangalsutra1.jpg",
},

{
  id: 381,

  name: "Leaf Design Mangalsutra",

  price: 110,
  mrp: 149,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Elegant black bead mangalsutra featuring a sparkling leaf pendant with gold-tone finish. Lightweight and perfect for daily wear.",

  badge: "Elegant",

  image: "images/mangalsutra2.jpg",
},

{
  id: 382,

  name: "Royal Pendant Mangalsutra",

  price: 110,
  mrp: 149,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Traditional mangalsutra with an intricate royal pendant accented with colorful stones and detailed craftsmanship.",

  badge: "Traditional",

  image: "images/mangalsutra3.jpg",
},

{
  id: 383,

  name: "Heart Charm Mangalsutra",

  price: 145,
  mrp: 199,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Beautiful heart-shaped charm mangalsutra with sparkling crystal detailing. A modern and stylish everyday accessory.",

  badge: "Bestseller",

  image: "images/mangalsutra4.jpg",
},

{
  id: 384,

  name: "Floral Pendant Mangalsutra",

  price: 145,
  mrp: 199,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Graceful floral pendant mangalsutra crafted with black beads and a delicate flower centerpiece for an elegant look.",

  badge: "Trending",

  image: "images/mangalsutra5.jpg",
},

{
  id: 385,

  name: "Heart Crystal Mangalsutra",

  price: 145,
  mrp: 199,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Elegant heart-shaped crystal mangalsutra with black beads and premium gold-tone finish. Perfect for daily wear.",

  badge: "Trending",

  image: "images/mangalsutra6.jpg",
},

{
  id: 386,

  name: "Royal Bridal Mangalsutra",

  price: 320,
  mrp: 399,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Traditional royal-style mangalsutra featuring intricate gold detailing, colorful stone accents, and a grand bridal pendant.",

  badge: "Premium",

  image: "images/mangalsutra7.jpg",
},

{
  id: 387,

  name: "Classic Temple Mangalsutra",

  price: 220,
  mrp: 299,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Beautiful temple-inspired mangalsutra with detailed gold patterns and traditional black bead chain design.",

  badge: "Traditional",

  image: "images/mangalsutra8.jpg",
},

{
  id: 388,

  name: "Designer Necklace Set",

  price: 800,
  mrp: 999,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Luxury designer necklace set with matching earrings, crafted with premium stones and elegant gold-tone finish.",

  badge: "Luxury",

  image: "images/mangalsutra9.jpg",
},

{
  id: 389,

  name: "Diamond Look Mangalsutra Set",

  price: 790,
  mrp: 999,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Premium diamond-look mangalsutra set with matching earrings and sparkling stone work for festive occasions.",

  badge: "Bestseller",

  image: "images/mangalsutra10.jpg",
},

{
  id: 390,

  name: "Luxury Diamond Mangalsutra Set",

  price: 790,
  mrp: 1199,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Premium luxury mangalsutra set featuring sparkling diamond-look stone work, dual black-bead chain design, and matching earrings. Perfect for weddings, parties, and festive celebrations.",

  badge: "Premium",

  image: "images/mangalsutra11.jpg",
},

{
  id: 391,

  name: "Traditional Gold Mangalsutra Set",

  price: 265,
  mrp: 399,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Beautiful traditional mangalsutra set with matching earrings and intricate gold-tone design. Lightweight and suitable for daily wear.",

  badge: "Best Value",

  image: "images/mangalsutra12.jpg",
},

{
  id: 392,

  name: "Designer Stone Mangalsutra Set",

  price: 265,
  mrp: 399,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Stylish designer mangalsutra set adorned with sparkling stones and matching earrings. Ideal for festive and casual occasions.",

  badge: "Trending",

  image: "images/mangalsutra13.jpg",
},

{
  id: 393,

  name: "Diamond Cut Pendant Mangalsutra Set",

  price: 550,
  mrp: 799,

  category: "Accessories",

  subcategory: "Mangalsutra",
  bestseller: true,

  desc: "Premium diamond-cut pendant mangalsutra set with matching earrings and brilliant stone detailing for an elegant look.",

  badge: "Bestseller",

  image: "images/mangalsutra14.jpg",
},


/*maang tika*/

{
  id: 395,

  name: "Multicolor Peacock Maang Tikka",

  price: 85,
  mrp: 149,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,


  desc: "Elegant multicolor peacock-inspired maang tikka with vibrant beads and sparkling stone work for festive and traditional wear.",

  badge: "Trending",

  image: "images/maangtikka1.jpg",
},

{
  id: 396,

  name: "Royal Jhumka Maang Tikka",

  price: 90,
  mrp: 159,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Traditional royal maang tikka featuring intricate gold-tone detailing, crystal stones, and a classic pearl jhumka drop.",

  badge: "Bestseller",

  image: "images/maangtikka2.jpg",
},

{
  id: 397,

  name: "Pearl Drop Floral Maang Tikka",

  price: 75,
  mrp: 129,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Beautiful floral maang tikka adorned with sparkling stones and elegant pearl drops, perfect for weddings and celebrations.",

  badge: "Popular",

  image: "images/maangtikka3.jpg",
},

{
  id: 398,

  name: "Classic Pearl Designer Maang Tikka",

  price: 75,
  mrp: 129,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Stylish designer maang tikka with crystal embellishments and a graceful pearl accent for a timeless ethnic look.",

  badge: "Popular",

  image: "images/maangtikka4.jpg",
},

{
  id: 399,

  name: "Golden Circular Stone Maang Tikka",

  price: 110,
  mrp: 179,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Premium circular maang tikka featuring intricate stone-studded craftsmanship and dangling charms for a royal appearance.",

  badge: "Premium",

  image: "images/maangtikka5.jpg",
},

{
  id: 400,

  name: "Pink Chandbali Maang Tikka",

  price: 110,
  mrp: 179,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Traditional pink chandbali-style maang tikka with vibrant beads and sparkling stones, ideal for festive occasions.",

  badge: "Trending",

  image: "images/maangtikka6.jpg",
},

{
  id: 401,

  name: "Kundan Drop Maang Tikka",

  price: 110,
  mrp: 179,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Elegant kundan-inspired maang tikka with teardrop stones and ruby-colored beads for a luxurious ethnic look.",

  badge: "Premium",

  image: "images/maangtikka7.jpg",
},

{
  id: 402,

  name: "Orange Floral Designer Maang Tikka",

  price: 110,
  mrp: 179,

  category: "Accessories",

  subcategory: "Maang Tikka",
  bestseller: true,

  desc: "Designer floral maang tikka embellished with orange beads and intricate detailing, perfect for weddings and parties.",

  badge: "New",

  image: "images/maangtikka8.jpg",
},


/*Rakdi / Sheeshphool*/

{
  id: 403,
  name: "Traditional Temple Design Rakdi",
  price: 279,
  mrp: 320,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Traditional temple design rakdi with multicolor stone detailing, intricate gold finish and elegant hanging charms, perfect for weddings and festive occasions.",
  bestseller: true,
  badge: "Wedding",
  image: "images/rakdi1.jpg"
},

{
  id: 404,
  name: "Oxidised Jhumka Rakdi",
  price: 110,
  mrp: 150,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Stylish oxidised rakdi with antique silver finish and traditional jhumka pendant design, perfect for ethnic and festive looks.",
  bestseller: true,
  badge: "Traditional",
  image: "images/rakdi2.jpg"
},

{
  id: 405,
  name: "Peacock Stone Sheeshphool",
  price: 169,
  mrp: 230,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Elegant peacock motif sheeshphool with red and green stone detailing and pearl accents, ideal for festive and bridal styling.",
  bestseller: true,
  badge: "Festive",
  image: "images/rakdi3.jpg"
},

{
  id: 406,
  name: "Floral Gold Rakdi",
  price: 150,
  mrp: 190,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Minimal floral gold rakdi with intricate filigree work and center stone detailing, perfect for traditional occasions.",
  bestseller: true,
  badge: "Elegant",
  image: "images/rakdi4.jpg"
},

{
  id: 407,
  name: "Pearl Emerald Sheeshphool",
  price: 145,
  mrp: 190,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Beautiful pearl and emerald sheeshphool featuring layered pearl strands and green stone embellishments for festive and bridal looks.",
  bestseller: true,
  badge: "Trending",
  image: "images/rakdi5.jpg"
},

{
  id: 408,
  name: "Traditional Black Beads Rakdi",
  price: 125,
  mrp: 150,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Traditional rakdi with black beads, multicolor stone work and handcrafted ethnic detailing, perfect for cultural and festive wear.",
  bestseller: true,
  badge: "Traditional",
  image: "images/rakdi6.jpg"
},

{
  id: 409,
  name: "Royal Multicolor Sheeshphool",
  price: 120,
  mrp: 150,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Royal sheeshphool featuring multicolor enamel artwork, pearl border detailing and elegant gold finish for festive styling.",
  bestseller: true,
  badge: "Festive",
  image: "images/rakdi7.jpg"
},

{
  id: 410,
  name: "Designer Pearl Green Rakdi",
  price: 179,
  mrp: 220,
  category: "Accessories",
  subcategory: "Rakdi / Sheeshphool",
  desc: "Designer rakdi with pearl strands, green stone embellishments and premium handcrafted detailing, perfect for weddings and special occasions.",
  bestseller: true,
  badge: "Wedding",
  image: "images/rakdi8.jpg"
},


/*nail cutter*/

{
  id: 411,
  name: "Floral Design Nail Cutter",
  price: 30,
  mrp: 49,
  category: "Accessories",
  subcategory: "Nail Cutter",
  desc: "Stylish floral nail cutter with sharp stainless steel blades, comfortable grip and rust-resistant finish for precise and effortless nail trimming.",
  bestseller: true,
  badge: "Floral",
  image: "images/nailcutter1.jpg"
},

{
  id: 412,
  name: "Quality Grip Nail Cutter",
  price: 40,
  mrp: 59,
  category: "Accessories",
  subcategory: "Nail Cutter",
  desc: "Durable nail cutter with ergonomic grip, sharp precision blades and sturdy design for smooth and easy nail care at home or while travelling.",
  bestseller: true,
  badge: "Best Seller",
  image: "images/nailcutter2.jpg"
},

{
  id: 413,
  name: "Cute Bunny Nail Cutter",
  price: 50,
  mrp: 69,
  category: "Accessories",
  subcategory: "Nail Cutter",
  desc: "Adorable bunny-themed nail cutter featuring sharp stainless steel blades, compact portable design and cute keychain charm for everyday use.",
  bestseller: true,
  badge: "Cute",
  image: "images/nailcutter3.jpg"
},

/*Hair Straightener & Curler*/

{
  id: 414,
  name: "Nova 2-in-1 Hair Straightener & Curler",
  price: 560,
  mrp: 699,
  category: "Accessories",
  subcategory: "Hair Straightener & Curler",
  desc: "2-in-1 hair styling tool with straightening and curling functionality, nano ceramic coating, adjustable temperature settings and fast heating technology for salon-like styling at home.",
  bestseller: true,
  badge: "2-in-1 Styling",
  image: "images/hairstyler1.jpg"
},

{
  id: 415,
  name: "Rock Light 4-in-1 Hair Dryer Styling Comb",
  price: 1250,
  mrp: 1499,
  category: "Accessories",
  subcategory: "Hair Dryer",
  desc: "4-in-1 hair dryer and styling comb with interchangeable attachments for drying, straightening, volumizing and styling. Lightweight design with powerful airflow and overheat protection.",
  bestseller: true,
  badge: "4-in-1",
  image: "images/hairdryer1.jpg"
},

{
  id: 416,
  name: "Rock Light 4-in-1 Fashion Hair Dryer",
  price: 1180,
  mrp: 1399,
  category: "Accessories",
  subcategory: "Hair Dryer",
  desc: "Professional 4-in-1 fashion hair dryer featuring multiple styling attachments, ionic technology, fast drying performance and lightweight ergonomic design for everyday styling.",
  bestseller: true,
  badge: "Professional",
  image: "images/hairdryer2.jpg"
},

{
  id: 417,
  name: "Nova NX 1800W Hair Dryer",
  price: 450,
  mrp: 599,
  category: "Accessories",
  subcategory: "Hair Dryer",
  desc: "1800W powerful hair dryer with dual speed settings, concentrator nozzle, overheat protection and fast drying technology for smooth and manageable hair.",
  bestseller: true,
  badge: "1800W",
  image: "images/hairdryer3.jpg"
},

{
  id: 418,
  name: "V&G Salon Professional Hair Ionic Tong",
  price: 860,
  mrp: 1099,
  category: "Accessories",
  subcategory: "Hair Straightener & Curler",
  desc: "Professional ionic hair curler with automatic temperature control, fast heating technology, 360° swivel cord and multiple heat settings for long-lasting curls and waves.",
  bestseller: true,
  badge: "Salon Professional",
  image: "images/haircurler1.jpg"
},

/*Shringar Kit*/

{
  id: 419,
  name: "Travel Wash Bag",
  price: 200,
  mrp: 299,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Compact waterproof travel wash bag with spacious storage, smooth zipper design and lightweight construction for carrying daily beauty essentials.",
  bestseller: true,
  badge: "Travel Essential",
  image: "images/washbag1.jpg"
},

{
  id: 420,
  name: "Rose Transparent Makeup Organizer",
  price: 330,
  mrp: 449,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Elegant transparent makeup organizer with dual compartments, waterproof material and premium rose design for cosmetics and skincare storage.",
  bestseller: true,
  badge: "Best Seller",
  image: "images/shringarkit1.jpg"
},

{
  id: 421,
  name: "Stylish Red Makeup Organizer",
  price: 245,
  mrp: 349,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Stylish two-layer cosmetic organizer featuring spacious storage, durable zippers and travel-friendly design for beauty products.",
  bestseller: false,
  badge: "Value Choice",
  image: "images/shringarkit2.jpg"
},

{
  id: 422,
  name: "Premium Vanity Storage Box",
  price: 400,
  mrp: 549,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Premium vanity storage box with elegant finish, spacious interior and sturdy handle for organizing makeup and personal accessories.",
  bestseller: true,
  badge: "Premium Pick",
  image: "images/shringarkit3.jpg"
},

{
  id: 423,
  name: "Golden Heart Jewelry Box",
  price: 500,
  mrp: 699,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Luxury golden jewelry and makeup box with heart-cut design, multiple storage sections and durable construction for everyday use.",
  bestseller: true,
  badge: "Luxury",
  image: "images/shringarkit4.jpg"
},

{
  id: 424,
  name: "Luxury Pink Vanity Box",
  price: 650,
  mrp: 899,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Premium pink vanity organizer featuring a mirror compartment, spacious interior and elegant design perfect for makeup storage.",
  bestseller: true,
  badge: "Premium Beauty",
  image: "images/shringarkit5.jpg"
},

{
  id: 425,
  name: "Premium Gold Makeup Box",
  price: 700,
  mrp: 999,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Stylish gold makeup storage case with premium finish, secure lock system and large capacity for cosmetics and beauty accessories.",
  bestseller: true,
  badge: "Luxury Gold",
  image: "images/shringarkit6.jpg"
},

{
  id: 426,
  name: "Silver Professional Makeup Case",
  price: 850,
  mrp: 1199,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Professional silver makeup case with combination lock, durable metal frame and spacious compartments for organized storage.",
  bestseller: true,
  badge: "Professional",
  image: "images/shringarkit7.jpg"
},

{
  id: 427,
  name: "Crystal Pink Makeup Storage Box",
  price: 850,
  mrp: 1199,
  category: "Accessories",
  subcategory: "Shringar Kit",
  desc: "Crystal-pattern pink makeup storage box with premium finish, secure lock and elegant design for beauty and jewelry organization.",
  bestseller: true,
  badge: "Premium Luxury",
  image: "images/shringarkit8.jpg"
},

/*Saree Pins*/

{
  id: 428,
  name: "Multicolor Floral Saree Pin",
  price: 170,
  mrp: 249,
  category: "Accessories",
  subcategory: "Saree Pins",
  desc: "Elegant floral saree pin featuring colorful crystal stones, premium gold finish and secure clasp design for sarees, dupattas and ethnic outfits.",
  bestseller: true,
  badge: "Best Seller",
  image: "images/sareepin1.jpg"
},

{
  id: 429,
  name: "Pearl Blossom Saree Pin",
  price: 180,
  mrp: 269,
  category: "Accessories",
  subcategory: "Saree Pins",
  desc: "Premium blossom-inspired saree pin with pearl accents, multicolor stones and luxurious gold plating for a graceful traditional look.",
  bestseller: true,
  badge: "Premium Design",
  image: "images/sareepin2.jpg"
},

{
  id: 430,
  name: "Ruby Flower Saree Pin",
  price: 175,
  mrp: 259,
  category: "Accessories",
  subcategory: "Saree Pins",
  desc: "Beautiful ruby-red floral saree pin crafted with sparkling crystals and a durable gold-tone finish to enhance festive and wedding attire.",
  bestseller: false,
  badge: "Wedding Special",
  image: "images/sareepin3.jpg"
},

{
  id: 431,
  name: "Crystal Pearl Floral Brooch Pin",
  price: 175,
  mrp: 259,
  category: "Accessories",
  subcategory: "Saree Pins",
  desc: "Luxurious floral brooch saree pin featuring pearl center detailing, crystal embellishments and premium craftsmanship for elegant styling.",
  bestseller: true,
  badge: "Luxury Pick",
  image: "images/sareepin4.jpg"
},

{
  id: 432,
  name: "Rainbow Crystal Designer Saree Pin",
  price: 220,
  mrp: 329,
  category: "Accessories",
  subcategory: "Saree Pins",
  desc: "Designer rainbow crystal saree pin with intricate stonework, eye-catching sparkle and premium finish for festive and party wear.",
  bestseller: true,
  badge: "Designer Collection",
  image: "images/sareepin5.jpg"
},

{
  id: 433,
  name: "Emerald Floral Saree Pin",
  price: 170,
  mrp: 249,
  category: "Accessories",
  subcategory: "Saree Pins",
  desc: "Stylish emerald floral saree pin featuring green crystal accents, elegant floral detailing and secure fastening for everyday ethnic fashion.",
  bestseller: false,
  badge: "Elegant Style",
  image: "images/sareepin6.jpg"
},


/*nath*/


{
  id: 434,
  name: "Kundan Pearl Chain Bridal Nath",
  price: 85,
  mrp: 129,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Elegant bridal nath featuring sparkling kundan stones with a graceful pearl chain. Perfect for weddings, festive occasions, and traditional looks.",
  bestseller: true,
  badge: "Bestseller",
  image: "images/nath1.jpg"
},

{
  id: 435,
  name: "Classic Kundan Pearl Drop Nath",
  price: 95,
  mrp: 149,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Traditional pearl drop nath crafted with premium kundan detailing and delicate pearl chain for a timeless ethnic appearance.",
  bestseller: false,
  badge: "New Arrival",
  image: "images/nath2.jpg"
},

{
  id: 436,
  name: "Floral Stone Bridal Nath",
  price: 110,
  mrp: 169,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Beautiful floral stone design nath with elegant detailing that adds charm and sophistication to bridal and festive outfits.",
  bestseller: true,
  badge: "Trending",
  image: "images/nath3.jpg"
},

{
  id: 437,
  name: "Royal Gold Chain Nath",
  price: 145,
  mrp: 219,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Traditional gold-finish nath with intricate chain detailing and premium craftsmanship for a regal ethnic look.",
  bestseller: true,
  badge: "Premium",
  image: "images/nath4.jpg"
},

{
  id: 438,
  name: "Pearl Ruby Traditional Nath",
  price: 65,
  mrp: 99,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Lightweight traditional nath adorned with pearl and ruby accents, designed for everyday ethnic styling and festive wear.",
  bestseller: false,
  badge: "Value Deal",
  image: "images/nath5.jpg"
},

{
  id: 439,
  name: "Antique Gold Designer Nath",
  price: 75,
  mrp: 119,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Antique-inspired designer nath featuring colorful stone accents and intricate traditional patterns.",
  bestseller: false,
  badge: "New Arrival",
  image: "images/nath6.jpg"
},

{
  id: 440,
  name: "Pearl Chain Ethnic Nath",
  price: 145,
  mrp: 219,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Premium ethnic nath with elegant pearl chain and decorative accents, ideal for weddings and cultural celebrations.",
  bestseller: true,
  badge: "Premium",
  image: "images/nath7.jpg"
},

{
  id: 441,
  name: "Crystal Hoop Nath",
  price: 80,
  mrp: 129,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Minimal crystal-studded hoop nath with a sleek modern design that complements both traditional and contemporary outfits.",
  bestseller: false,
  badge: "Trending",
  image: "images/nath8.jpg"
},

{
  id: 442,
  name: "Gold Plated Stone Nath",
  price: 95,
  mrp: 149,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Gold-plated stone embellished nath with elegant detailing and secure fit for festive and wedding occasions.",
  bestseller: false,
  badge: "Popular",
  image: "images/nath9.jpg"
},

{
  id: 443,
  name: "Silver Crystal Designer Nath",
  price: 110,
  mrp: 169,
  category: "Accessories",
  subcategory: "Nath",
  desc: "Stylish silver-finish designer nath featuring sparkling crystal accents and a trendy ethnic design.",
  bestseller: true,
  badge: "Trending",
  image: "images/nath10.jpg"
},



/*Innerwear*/

/*bra*/

{
  id: 1501,
  name: "Kalyani Gloria Full Coverage Double Layered Seamless Cups Everyday Bra",
  price: 209,
  mrp: 232,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Full coverage everyday bra with double layered seamless cups for smooth shape, comfort and all-day support.",

  bestseller: true,
  badge:"Basic Bra",
  image: "images/kalyani-gloria-maroon.jpg",

  colors: [
    {
      name: "Maroon",
      color: "#6b1f2b",
      image: "images/kalyani-gloria-maroon.jpg"
    },
    {
      name: "Peach",
      color: "#f2b7a3",
      image: "images/kalyani-gloria-peach.jpg"
    },
    {
      name: "Coral",
      color: "#ff7f6e",
      image: "images/kalyani-gloria-coral.jpg"
    }
  ],

  sizes: ["30B","32B","34B","36B","38B","40B"]
},

{
  id: 1502,

  name: "Kalyani Wamika Fuller Cups Non Padded Straight Back Everyday Bra",

  price: 198,
  mrp: 219,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Comfortable everyday non-padded bra featuring fuller cups, straight back design and reliable support for daily wear.",

  bestseller: true,
  badge:"Hosiery-Fabric",

  image: "images/kalyani-wamika-camel.jpg",

  colors: [
    {
      name: "Camel",
      color: "#C19A6B",
      image: "images/kalyani-wamika-camel.jpg"
    },
    {
      name: "Onion",
      color: "#B76E79",
      image: "images/kalyani-wamika-onion.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",
    "38B",
    "40B"
  ]
},

{
  id: 1503,

  name: "Kalyani Moon Wirefree Printed Cotton Polka Dot Bra",

  price: 179,
  mrp: 200,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Comfortable wirefree cotton bra featuring a playful polka dot print, breathable fabric and everyday support for all-day comfort.",

  bestseller: true,
  badge:"Cotton",

  image: "images/kalyani-moon-pink.jpg",

  colors: [
    {
      name: "Pink",
      color: "#E8A5B5",
      image: "images/kalyani-moon-pink.jpg"
    },
    {
      name: "White",
      color: "#F5F5F5",
      image: "images/kalyani-moon-white.jpg"
    },
    {
      name: "Skin",
      color: "#D8B08C",
      image: "images/kalyani-moon-skin.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",
    "38B",
    "40B"
  ]
},

{
  id: 1504,
  name: "MAASHIE M3307 Women's Full Coverage Seamless Non Padded Bra",
  price: 395,
  mrp: 399,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Full coverage seamless non-padded bra designed for everyday comfort, smooth support and natural support throughout the day.",

  bestseller: true,
  badge:"Premium",

  image: "images/maashie-m3307-dblush.jpg",

  colors: [
    {
      name: "D. Blush",
      color: "#d8a5a0",
      image: "images/maashie-m3307-dblush.jpg"
    },
    {
      name: "Crepe",
      color: "#e8c4a2",
      image: "images/maashie-m3307-crepe.jpg"
    },
    {
      name: "Goblin Blue",
      color: "#4f6f8f",
      image: "images/maashie-m3307-goblinblue.jpg"
    },
    {
      name: "Peach",
      color: "#777777",
      image: "images/maashie-m3307-peach.jpg"
    },
    {
      name: "Black",
      color: "#080707",
      image: "images/maashie-m3307-black.jpg"
    },
    {
      name: "White",
      color: "#ffffff",
      image: "images/maashie-m3307-white.jpg"
    }
  ],

  sizes: [
    "32B","32C","32D",
    "34B","34C","34D",
    "36B","36C","36D",
    "38B","38C","38D",
    "40B","40C","40D"
  ]
},


{
  id: 1505,

  name: "MAASHIE M3312 Super Supportable Full Coverage Non Padded Seamless Cups Wirefree Comfort Everyday",

  price: 545,
  mrp: 549,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Premium full coverage non-padded bra featuring seamless cups, wirefree comfort, cotton-rich fabric and cross-over support for all-day everyday wear.",

  bestseller: true,
  badge:"Premium",

  image: "images/maashie-m3312-brown.jpg",

  colors: [
    {
      name: "Brown",
      color: "#7B5A45",
      image: "images/maashie-m3312-brown.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/maashie-m3312-black.jpg"
    },
    {
      name: "Pink",
      color: "#E7A7B3",
      image: "images/maashie-m3312-pink.jpg"
    },
    {
      name: "Purple",
      color: "#8B6BB8",
      image: "images/maashie-m3312-purple.jpg"
    },
    {
      name: "White",
      color: "#F5F5F5",
      image: "images/maashie-m3312-white.jpg"
    }
  ],

  sizes: [
    "32C",
    "34C",
    "36C",
    "38C",
    "40C"
  ]
},


{
  id: 1506,

  name: "MAASHIE M4418 Women's Side Panel Lace Double Layered Cups High Support Seamless Bra",

  price: 795,
  mrp: 799,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Premium seamless bra featuring side panel lace, double layered cups and high support design for superior comfort and everyday confidence.",

  bestseller: true,
  badge:"premium",

  image: "images/maashie-m4418-darkviolet.jpg",

  colors: [
    {
      name: "Dark Violet",
      color: "#5D3A6A",
      image: "images/maashie-m4418-darkviolet.jpg"
    },
    {
      name: "Mocha",
      color: "#8B6B4A",
      image: "images/maashie-m4418-mocha.jpg"
    },
    {
      name: "Rosy Brown",
      color: "#BC8F8F",
      image: "images/maashie-m4418-rosybrown.jpg"
    }
  ],

  sizes: [
    "32C",
    "34C",
    "36C",
    "38C",
    "40C"
  ]
},

{
  id: 1507,

  brand: "Kalyani",
  article: "Maxine",

  name: "K LINGERIE Maxine Cross Over Front Full Coverage Cotton Minimizer Bra",

  price: 349,
  mrp: 389,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Premium full coverage cotton minimizer bra featuring a cross-over front design, comfortable support and a smooth everyday fit for all-day confidence.",

  bestseller: true,

  image: "images/kalyani-maxine-blush.jpg",

  colors: [

    {
      name: "Blush",
      color: "#E6B7A9",
      image: "images/kalyani-maxine-blush.jpg"
    },
    {
      name: "Pink",
      color: "#E8A5B5",
      image: "images/kalyani-maxine-pink.jpg"
    },
    {
      name: "L. Grey",
      color: "#C0C0C0",
      image: "images/kalyani-maxine-lgrey.jpg"
    },
    {
      name: "Fawn",
      color: "#C19A6B",
      image: "images/kalyani-maxine-fawn.jpg"
    },
    {
      name: "Rose",
      color: "#D98C9A",
      image: "images/kalyani-maxine-rose.jpg"
    },

  ],

  sizes: [
    "32B","34B","36B","38B","40B",
    "32C","34C","36C","38C","40C",
    "32D","34D","36D","38D","40D"
  ]
},


{
  id: 1508,

  name: "K LINGERIE Manvi Women's Non Padded Wirefree Cotton Everyday Bra",

  price: 297,
  mrp: 329,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Comfortable non-padded wirefree cotton bra designed for everyday wear, offering breathable comfort, natural shaping and reliable support throughout the day.",

  bestseller: true,

  image: "images/klingerie-manvi-black.jpg",

  colors: [
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/klingerie-manvi-black.jpg"
    },
    {
      name: "White",
      color: "#F5F5F5",
      image: "images/klingerie-manvi-white.jpg"
    },
    {
      name: "L. Nude",
      color: "#D8B08C",
      image: "images/klingerie-manvi-lnude.jpg"
    },
    {
      name: "Maroon",
      color: "#800000",
      image: "images/klingerie-manvi-maroon.jpg"
    },
    {
      name: "Skin",
      color: "#C68642",
      image: "images/klingerie-manvi-skin.jpg"
    }
  ],

  sizes: [
    "32B","34B","36B","38B","40B",
    "32C","34C","36C","38C","40C",
    "32D","34D","36D","38D","40D",
    "42D","44D"
  ]
},

{
  id: 1509,

  brand: "Kalyani",
  article: "Roxy",

  name: "Kalyani Roxy Girl's Non Padded Multiway Straps Demi Cup Balconette Bra",

  price: 349,
  mrp: 389,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Premium non-padded balconette bra featuring demi cups, multiway straps and a stylish feminine design for versatile everyday wear and comfort.",

  bestseller: true,

  image: "images/kalyani-roxy-white.jpg",

  colors: [
    {
      name: "White",
      color: "#F5F5F5",
      image: "images/kalyani-roxy-white.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-roxy-black.jpg"
    },
    {
      name: "Maroon",
      color: "#800000",
      image: "images/kalyani-roxy-maroon.jpg"
    },
    {
      name: "U. Skin",
      color: "#D2A679",
      image: "images/kalyani-roxy-uskin.jpg"
    },
    {
      name: "Pink",
      color: "#fc0082",
      image: "images/kalyani-roxy-pink.jpg"
    }
  ],

  sizes: [
    "32B","32C",
    "34B","34C",
    "36B","36C",
    "38B","38C",
    "40B","40C"
  ]
},

{
  id: 1510,

  brand: "Jockey",
  article: "SS12",

  name: "Jockey SS12 Women's Wirefree Non Padded Super Combed Cotton Elastane Stretch Full Coverage Beginners sports Bra with Adjustable Straps",

  price: 449,
  mrp: 449,

  category: "Innerwear",
  subcategory: "Sports Bra",

  desc: "Comfortable beginners bra crafted with super combed cotton and elastane stretch fabric, featuring wirefree support, full coverage and adjustable straps for everyday comfort.",

  bestseller: true,

  image: "images/jockey-ss12-skin.jpg",

  colors: [
    {
      name: "Skin",
      color: "#D2A679",
      image: "images/jockey-ss12-skin.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/jockey-ss12-black.jpg"
    },
    {
      name: "White",
      color: "#F5F5F5",
      image: "images/jockey-ss12-white.jpg"
    },
    {
      name: "Deep Taupe",
      color: "#7D6B5A",
      image: "images/jockey-ss12-deeptaupe.jpg"
    },
    {
      name: "Heather Rose",
      color: "#D8A0A6",
      image: "images/jockey-ss12-heatherrose.jpg"
    },
    {
      name: "Steel Grey M.",
      color: "#8A8F98",
      image: "images/jockey-ss12-steelgrey.jpg"
    },
    {
      name: "Beet Red",
      color: "#8B1E3F",
      image: "images/jockey-ss12-beetred.jpg"
    },
    {
      name: "Candlelight Peach",
      color: "#F2C7A5",
      image: "images/jockey-ss12-candlelightpeach.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",
    "38B"
  ],
  featured:true
},

{
  id: 1511,

  brand: "Jockey",
  article: "FE41",

  name: "Jockey FE41 Women Wirefree Non Padded Super Combed Cotton Elastane Stretch Full Coverage Everyday Bra with Concealed Shaper Panel",

  price: 749,
  mrp: 749,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Premium full coverage everyday bra crafted with super combed cotton elastane stretch fabric, featuring wirefree comfort, concealed shaper panels and excellent everyday support.",

  bestseller: true,

  image: "images/jockey-fe41-beetred.jpg",

  colors: [
    {
      name: "Beet Red",
      color: "#8B1E3F",
      image: "images/jockey-fe41-beetred.jpg"
    },
    {
      name: "Heather Rose",
      color: "#D8A0A6",
      image: "images/jockey-fe41-heatherrose.jpg"
    },
    {
      name: "Steel Grey M.",
      color: "#7d8489",
      image: "images/jockey-fe41-stellgrey.jpg"
    },
    {
      name: "Angel Falls",
      color: "#AFC6D9",
      image: "images/jockey-fe41-angelfalls.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/jockey-fe41-black.jpg"
    }
  ],

  sizes: [
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1512,

  brand: "Jockey",
  article: "1722",

  name: "Jockey 1722 Women's Wirefree Non Padded Super Combed Cotton Elastane Stretch Medium Coverage Everyday Bra with Concealed Shaper Panel and Adjustable Straps",

  price: 579,
  mrp: 579,

  category: "Innerwear",
  subcategory: "Bra",

  desc: "Comfortable medium coverage everyday bra crafted from super combed cotton elastane stretch fabric, featuring wirefree support, concealed shaper panels and adjustable straps for a perfect fit.",

  bestseller: true,

  image: "images/jockey-1722-classicnavy.jpg",

  colors: [
    {
      name: "Classic Navy",
      color: "#23395D",
      image: "images/jockey-1722-classicnavy.jpg"
    },
    {
      name: "Angel Falls",
      color: "#AFC6D9",
      image: "images/jockey-1722-angelfalls.jpg"
    },
    {
      name: "Beet Red",
      color: "#8B1E3F",
      image: "images/jockey-1722-beetred.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/jockey-1722-black.jpg"
    },
    {
      name: "Heather Rose",
      color: "#D8A0A6",
      image: "images/jockey-1722-heatherrose.jpg"
    },
    {
      name: "Ruby",
      color: "#9B111E",
      image: "images/jockey-1722-ruby.jpg"
    },
    {
      name: "Candlelight Peach",
      color: "#F2C7A5",
      image: "images/jockey-1722-candlelightpeach.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B","32C",
    "34B","34C",
    "36B","36C",
    "38B","38C"
  ]
},


{
  id: 1542,
  brand: "K LINGERIE",
  article: "ALLAGE",

  name: "K LINGERIE Allage Women's Fuller Cups Support Non-Padded Cotton Lycra Bra",

  category: "Innerwear",
  subcategory: "Bra",

  price: 207,
  mrp: 229,

  desc: "Comfortable non-padded full coverage bra crafted from soft cotton lycra fabric for superior comfort and support. Designed with fuller cups, breathable construction and a wirefree fit to provide excellent shape, everyday comfort and confidence for all-day wear.",

  bestseller: true,

  image: "images/k-lingerie-allage-white.jpg",

  colors: [
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/k-lingerie-allage-white.jpg"
    }
  ],

  sizes: [
    "80B",
    "85B",
    "90B",
    "95B",
    "100B",
    "105B",
    "110B",

    "80C",
    "85C",
    "90C",
    "95C",
    "100C",

    "80D",
    "85D",
    "90D",
    "95D",
    "100D",
    "105D",
    "110D"
  ]
},

{
  id: 1543,
  brand: "MAASHIE",
  article: "M9904",

  name: "MAASHIE M9904 Padded Bonded Bra for Women | 100% Seamless with Supreme Flexibility | 360° Support Invisible Fit Wire-Free Comfort",

  category: "Innerwear",
  subcategory: "Bra",

  price: 829,
  mrp: 829,

  desc: "Premium bonded padded bra crafted with seamless technology for an invisible fit under every outfit. Featuring supreme flexibility, 360° support and a wire-free design, it delivers exceptional comfort, smooth shaping and all-day confidence with a lightweight feel.",

  bestseller: true,
  badge:"Luxury",

  image: "images/maashie-m9904-black.jpg",

  colors: [
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/maashie-m9904-black.jpg"
    },
    {
      name: "Nude",
      color: "#DFC1A5",
      image: "images/maashie-m9904-nude.jpg"
    },
    {
      name: "Blue",
      color: "#2F5D9F",
      image: "images/maashie-m9904-blue.jpg"
    },
  ],

  sizes: [
    "M",
    "L",
    "XL"
  ]
},

{
  id: 1544,
  brand: "MAASHIE",
  article: "M9903",

  name: "MAASHIE M9903 Seamless T-Shirt Bra for Women | Padded Bonded Technology Bra with 360° Support | Scalloped Neckline Invisible Fit Wire-Free Bra",

  category: "Innerwear",
  subcategory: "Bra",

  price: 699,
  mrp: 699,

  desc: "Premium seamless T-shirt bra featuring advanced bonded technology with padded cups for a smooth invisible fit. Designed with a stylish scalloped neckline, 360° support and a wire-free construction, it offers exceptional comfort, flexibility and natural shaping for everyday confidence under any outfit.",

  bestseller: true,
  badge:"Luxury",

  image: "images/maashie-m9903-steelgrey.jpg",

  colors: [
    {
      name: "Steel Grey",
      color: "#8A8F98",
      image: "images/maashie-m9903-steelgrey.jpg"
    },
    {
      name: "Skin",
      color: "#DFC1A5",
      image: "images/maashie-m9903-skin.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/maashie-m9903-black.jpg"
    }
  ],

  sizes: [
    "M",
    "L",
    "XL",
    "2XL"
  ],
  featured:true
},
/*panty*/

{
  id: 1600,

  brand: "Kalyani",
  article: "Vami",

  name: "Kalyani Vami Medium Coverage Cotton Lycra Panties for Girls",

  price: 171,
  mrp: 189,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Comfortable medium coverage cotton lycra panty designed for everyday wear, offering a soft feel, stretch comfort and a secure fit throughout the day.",

  bestseller: true,

  image: "images/kalyani-vami-maroon.jpg",

  colors: [
    {
      name: "Maroon",
      color: "#800000",
      image: "images/kalyani-vami-maroon.jpg"
    },

    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-vami-black.jpg"
    },
    {
      name: "Nude",
      color: "#D8B08C",
      image: "images/kalyani-vami-nude.jpg"
    },
    {
      name: "Olive",
      color: "#708238",
      image: "images/kalyani-vami-olive.jpg"
    },
    {
      name: "Onion",
      color: "#B76E79",
      image: "images/kalyani-vami-onion.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1601,

  brand: "Kalyani",
  article: "Cooper",

  name: "Kalyani Cooper Women's Medium Coverage Hipster Panties",

  price: 189,
  mrp: 209,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Comfortable medium coverage hipster panty crafted with soft stretch fabric for everyday comfort, flexibility and a secure fit.",

  bestseller: true,

  image: "images/kalyani-cooper-lgreen.jpg",

  colors: [
    {
      name: "L. Green",
      color: "#90B77D",
      image: "images/kalyani-cooper-lgreen.jpg"
    },
    {
      name: "Crepe",
      color: "#E8C4A2",
      image: "images/kalyani-cooper-crepe.jpg"
    },
    {
      name: "Dark Violet",
      color: "#5D3A6A",
      image: "images/kalyani-cooper-darkviolet.jpg"
    },
    {
      name: "Brown",
      color: "#7B5A45",
      image: "images/kalyani-cooper-brown.jpg"
    },
    {
      name: "L. Nude",
      color: "#D8B08C",
      image: "images/kalyani-cooper-lnude.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-cooper-black.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1602,

  brand: "Kalyani",
  article: "Jazzie",

  name: "Kalyani Jazzie Mid Waist Cotton Hipster Underwear for Women",

  price: 115,
  mrp: 127,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Soft mid-waist cotton hipster underwear designed for everyday comfort, breathable wear and a smooth fit throughout the day.",

  bestseller: true,

  image: "images/kalyani-jazzie-prose.jpg",

  colors: [
    {
      name: "P. Rose",
      color: "#E7A1B0",
      image: "images/kalyani-jazzie-prose.jpg"
    },
    {
      name: "S. Blue",
      color: "#87CEEB",
      image: "images/kalyani-jazzie-sblue.jpg"
    },
    {
      name: "L. Peach",
      color: "#FFDAB9",
      image: "images/kalyani-jazzie-lpeach.jpg"
    },
    {
      name: "Lavender",
      color: "#B57EDC",
      image: "images/kalyani-jazzie-lavender.jpg"
    },
    {
      name: "Dark Blue",
      color: "#1F3A93",
      image: "images/kalyani-jazzie-darkblue.jpg"
    },
    {
      name: "Coffee",
      color: "#6F4E37",
      image: "images/kalyani-jazzie-coffee.jpg"
    },
    {
      name: "Ocean",
      color: "#4F9DA6",
      image: "images/kalyani-jazzie-ocean.jpg"
    },
    {
      name: "Orange",
      color: "#F28C28",
      image: "images/kalyani-jazzie-orange.jpg"
    },
    {
      name: "Coral",
      color: "#e6a667",
      image: "images/kalyani-jazzie-coral.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},


{
  id: 1603,

  brand: "Kalyani",
  article: "Eve",

  name: "Kalyani Eve Women's Mid Waist Multicolor Hipster Panties",

  price: 135,
  mrp: 149,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Comfortable mid-waist hipster panty crafted with soft stretch fabric, offering everyday comfort, a secure fit and stylish multicolor options.",

  bestseller: true,

  image: "images/kalyani-eve-coffee.jpg",

  colors: [
    {
      name: "Coffee",
      color: "#6F4E37",
      image: "images/kalyani-eve-coffee.jpg"
    },
    {
      name: "Dark Blue",
      color: "#1F3A93",
      image: "images/kalyani-eve-darkblue.jpg"
    },
    {
      name: "Orange Rust",
      color: "#C65D2E",
      image: "images/kalyani-eve-orangerust.jpg"
    },
    {
      name: "L. Peach",
      color: "#FFDAB9",
      image: "images/kalyani-eve-lpeach.jpg"
    },
    {
      name: "Sea Green",
      color: "#5F9EA0",
      image: "images/kalyani-eve-seagreen.jpg"
    },
    {
      name: "P. Rose",
      color: "#E7A1B0",
      image: "images/kalyani-eve-prose.jpg"
    },
    {
      name: "S. Blue",
      color: "#87CEEB",
      image: "images/kalyani-eve-sblue.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1604,

  brand: "C9 Airwear 1174",
  article: "1174",

  name: "C9 Airwear Women Pack of 3 High-Rise Seamless Hipster Soft Stretch Breathable Panties Color and Print May Vary",

  price: 759,
  mrp: 759,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 high-rise seamless hipster panties crafted with soft stretch fabric for breathable comfort, smooth fit and all-day wear.",

  bestseller: true,

  image: "images/c9-airwear-darkpack.jpg",

  colors: [
    {
      name: "Multicolour Pack",
      color: "#555555",
      image: "images/c9-airwear-darkpack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1605,

  brand: "C9 Airwear 1174",
  article: "1174",

  name: "C9 Airwear Women Pack of 3 High-Rise Seamless Hipster Soft Stretch Breathable Panties",

  price: 759,
  mrp: 759,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 high-rise seamless hipster panties crafted with soft stretch fabric for breathable comfort, smooth fit and all-day wear.",

  bestseller: true,

  image: "images/c9-airwear-blackpack.jpg",

  colors: [
    {
      name: "Black Pack",
      color: "#1A1A1A",
      image: "images/c9-airwear-blackpack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1606,

  brand: "C9 Airwear",
  article: "Striped Pack",

  name: "C9 Airwear Women's Striped Seamless Briefs Mid Rise Soft Touch 4-Way Stretch All-Day Comfort Panties Pack of 3",

  price: 729,
  mrp: 729,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 striped seamless mid-rise briefs crafted with soft touch fabric and 4-way stretch technology for breathable comfort and all-day wear.",

  bestseller: true,

  image: "images/c9-airwear-stripedpack.jpg",

  colors: [
    {
      name: "Multicolour Pack",
      color: "#777777",
      image: "images/c9-airwear-stripedpack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1607,

  brand: "C9 Airwear",
  article: "Striped Black Pack",

  name: "C9 Airwear Women's Striped Seamless Briefs Mid Rise Soft Touch 4-Way Stretch All-Day Comfort Panties Pack of 3",

  price: 729,
  mrp: 729,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 striped seamless mid-rise briefs crafted with soft touch fabric and 4-way stretch technology for breathable comfort and all-day wear.",

  bestseller: true,

  image: "images/c9-airwear-striped-blackpack.jpg",

  colors: [
    {
      name: "Black Pack",
      color: "#1A1A1A",
      image: "images/c9-airwear-striped-blackpack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1608,

  brand: "C9 Airwear",
  article: "Hipster Pack",

  name: "C9 Airwear Soft & Breathable Seamless Hipster Briefs Flexible 4-Way Stretch Comfort Panties Pack of 2",

  price: 609,
  mrp: 609,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 2 seamless hipster briefs crafted with soft breathable fabric and flexible 4-way stretch technology for superior comfort and everyday wear.",

  bestseller: true,

  image: "images/c9-airwear-hipster-pack.jpg",

  colors: [
    {
      name: "Multicolour Pack",
      color: "#777777",
      image: "images/c9-airwear-hipster-pack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1609,

  brand: "Jockey",
  article: "1525",

  name: "Jockey 1525 Women's Medium Coverage Super Combed Cotton Mid Waist Bikini with Exposed Waistband and Stay Fresh Treatment (Pack of 3)",

  price: 558,
  mrp: 558,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 medium coverage mid-waist bikini panties crafted with super combed cotton fabric, exposed waistband and Stay Fresh treatment for lasting comfort and freshness.",

  bestseller: true,

  image: "images/jockey-1525-pack.jpg",

  colors: [
    {
      name: "Assorted Pack",
      color: "#777777",
      image: "images/jockey-1525-pack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1610,

  brand: "Jockey",
  article: "1406 Solid Pack",

  name: "Jockey 1406 Women's High Coverage Super Combed Cotton Mid Waist Hipster with Concealed Waistband and Stay Fresh Treatment (Pack of 3)",

  price: 499,
  mrp: 499,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 high coverage mid-waist hipster panties crafted with super combed cotton fabric, concealed waistband and Stay Fresh treatment for all-day comfort.",

  bestseller: true,

  image: "images/jockey-1406-solidpack.jpg",

  colors: [
    {
      name: "Assorted Solid Pack",
      color: "#888888",
      image: "images/jockey-1406-solidpack.jpg"
    },

    {
      name: " Light Assorted Pack",
      color: "#8d7e7e",
      image: "images/jockey-1406-lightpack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1611,

  brand: "Jockey",
  article: "1406 Printed Pack",

  name: "Jockey 1406 Women's High Coverage Super Combed Cotton Mid Waist Hipster with Concealed Waistband and Stay Fresh Treatment Printed (Pack of 3)",

  price: 549,
  mrp: 549,

  category: "Innerwear",
  subcategory: "Panty",

  desc: "Pack of 3 printed high coverage mid-waist hipster panties crafted with super combed cotton fabric, concealed waistband and Stay Fresh treatment for everyday comfort.",

  bestseller: true,

  image: "images/jockey-1406-printedpack.jpg",

  colors: [
    {
      name: "Assorted Printed Pack",
      color: "#E8A9B8",
      image: "images/jockey-1406-printedpack.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},

{
  id: 1612,

  brand: "Kalyani",
  article: "Orchid",

  name: "Kalyani Orchid Plunge Neck Soft Padded Detachable Straps Low Back Bra for Women & Girls",

  price: 360,
  mrp: 399,

  category: "Innerwear",
  subcategory: "Padded Bra",

  desc: "Premium soft padded plunge neck bra featuring detachable straps, low back design and smooth shaping for versatile styling and everyday comfort.",

  bestseller: true,

  image: "images/kalyani-orchid-drust.jpg",

  colors: [
    {
      name: "D. Rust",
      color: "#A0522D",
      image: "images/kalyani-orchid-drust.jpg"
    },
    {
      name: "Sea Green",
      color: "#5F9EA0",
      image: "images/kalyani-orchid-seagreen.jpg"
    },
    {
      name: "Coral",
      color: "#FF7F50",
      image: "images/kalyani-orchid-coral.jpg"
    },
    {
      name: "Dark Nude",
      color: "#C19A6B",
      image: "images/kalyani-orchid-darknude.jpg"
    },
    {
      name: "S. Blue",
      color: "#87CEEB",
      image: "images/kalyani-orchid-sblue.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-orchid-black.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",
  ]
},

{
  id: 1613,

  brand: "K Lingerie",
  article: "Selena",

  name: "K Lingerie Selena Women's Padded Demi Cups Convertible Straps T-Shirt Bra",

  price: 450,
  mrp: 499,

  category: "Innerwear",
  subcategory: "Padded Bra",

  desc: "Premium padded demi cup T-shirt bra featuring convertible straps, smooth seamless finish and comfortable support for everyday wear and versatile styling.",

  bestseller: true,

  image: "images/klingerie-selena-black.jpg",

  colors: [
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/klingerie-selena-black.jpg"
    },
    {
      name: "S. Blue",
      color: "#87CEEB",
      image: "images/klingerie-selena-sblue.jpg"
    },
    {
      name: "Nude",
      color: "#D2B48C",
      image: "images/klingerie-selena-nude.jpg"
    },

  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",


  ]
},

/*padded bra*/

{
  id: 1525,
  brand: "Apple",
  article: "Comfort Lift",
  name: "Saloni Apple Comfort Lift Full Coverage Bra – Adjustable And Transparent Straps, 3 Hook Support, Everyday Fit",

  category: "Innerwear",
  subcategory: "Padded Bra",

  price: 495,
  mrp: 549,

  desc: "Full coverage everyday bra with adjustable straps, secure 3-hook support and comfortable fit designed for daily wear and all-day confidence.",

  bestseller: true,

  image: "images/apple-comfortlift-grey.jpg",

  colors: [
    {
      name: "Grey",
      color: "#8a8d91",
      image: "images/apple-comfortlift-grey.jpg"
    },
    {
      name: "Redbin",
      color: "#cea5ce",
      image: "images/apple-comfortlift-robin.jpg"
    }
  ],

  sizes: [
    "34B",
    "36B"
  ]
},


/*Bra panty set*/

{
  id: 1526,
  brand: "K Lingerie",
  article: "Della",
  name: "Kalyani Della Super Stretchable Everyday Padded Lingerie Set",

  category: "Innerwear",
  subcategory: "Bra & Panty Set",

  price: 612,
  mrp: 680,

  desc: "Super stretchable padded lingerie set designed for everyday comfort, smooth fit and excellent support. Soft fabric with stylish feminine look for daily wear.",

  bestseller: true,

  image: "images/kalyani-della-dustyrose.jpg",

  colors: [
    {
      name: "Dusty Rose",
      color: "#c48a8a",
      image: "images/kalyani-della-dustyrose.jpg"
    },
    {
      name: "Blush",
      color: "#d8a5a0",
      image: "images/kalyani-della-blush.jpg"
    },
    {
      name: "Dark Violet",
      color: "#5a3d6b",
      image: "images/kalyani-della-darkviolet.jpg"
    },
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",
    "38B"
  ]
},

{
  id: 1527,
  brand: "MAASHIE",
  article: "M6604",

  name: "MAASHIE M6604 Women's Non Padded Fancy Lace Lingerie Set with Wirefree Bra & Bikini Style Panty",

  category: "Innerwear",
  subcategory: "Bra & Panty Set",

  price: 780,
  mrp: 780,

  desc: "Elegant non-padded lace lingerie set featuring a wirefree bra and matching bikini style panty. Designed for lightweight comfort, feminine style and everyday confidence.",

  bestseller: true,

  image: "images/maashie-m6604-blush.jpg",

  colors: [
    {
      name: "Blush",
      color: "#d8a5a0",
      image: "images/maashie-m6604-blush.jpg"
    },
    {
      name: "M. Fawn",
      color: "#c6a27d",
      image: "images/maashie-m6604-mfawn.jpg"
    },
    {
      name: "H. Pink",
      color: "#e68aa4",
      image: "images/maashie-m6604-hpink.jpg"
    }
  ],

  sizes: [
    "30B","30C",
    "32B","32C",
    "34B","34C",
    "36B","36C",
    "38B","38C",
    "40B","40C"
  ]
},

{
  id: 1528,
  brand: "SALONI",
  article: "KESAR",

  name: "SALONI Kesar Padded Bra & Panty Set – Stylish and Comfortable Lingerie for Women",

  category: "Innerwear",
  subcategory: "Bra & Panty Set",

  price: 405,
  mrp: 449,

  desc: "Elegant padded bra and panty set crafted from soft stretch fabric for superior comfort and a flattering fit. Designed with full coverage, breathable material and a stylish finish, making it perfect for everyday wear and special occasions.",

  bestseller: true,

  image: "images/saloni-kesar-red.jpg",

  colors: [
    {
      name: "Red",
      color: "#C62828",
      image: "images/saloni-kesar-red.jpg"
    },
    {
      name: "Grey",
      color: "#8A8F98",
      image: "images/saloni-kesar-grey.jpg"
    },
    {
      name: "Skin",
      color: "#D7B49E",
      image: "images/saloni-kesar-skin.jpg"
    },
    {
      name: "Nude",
      color: "#D9B89C",
      image: "images/saloni-kesar-nude.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1529,
  brand: "KALYANI",
  article: "MELODY",

  name: "KALYANI Melody Bra & Panty Set – Full Coverage Printed Lingerie Set for Women",

  category: "Innerwear",
  subcategory: "Bra & Panty Set",

  price: 494,
  mrp: 549,

  desc: "Elegant full coverage bra and panty set featuring a soft printed design with breathable stretch fabric for lasting comfort. The non-wired construction offers gentle support and a smooth fit, making it perfect for everyday wear.",

  bestseller: true,

  image: "images/kalyani-melody-dustyrose.jpg",

  colors: [
    {
      name: "Onion Rust",
      color: "#C97D7D",
      image: "images/kalyani-melody-dustrose.jpg"
    },
    {
      name: "Evening.Blue",
      color: "#7B76B8",
      image: "images/kalyani-melody-lavender.jpg"
    },
    {
      name: "Dark Nude",
      color: "#69696b",
      image: "images/kalyani-melody-darknude.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1530,
  brand: "KALYANI",
  article: "LYLA",

  name: "KALYANI Lyla Padded Lace Bra & Panty Set – Elegant Full Coverage Lingerie for Women",

  category: "Innerwear",
  subcategory: "Bra & Panty Set",

  price: 584,
  mrp: 649,

  desc: "Elegant padded bra and panty set featuring delicate floral lace detailing with soft stretch fabric for exceptional comfort. Designed with full coverage, breathable cups and a feminine silhouette, making it perfect for everyday wear as well as special occasions.",

  bestseller: true,

  image: "images/kalyani-lyla-dustyrose.jpg",

  colors: [
    {
      name: "Mocha",
      color: "#C89A9D",
      image: "images/kalyani-lyla-dustyrose.jpg"
    },
    {
      name: "Dark Voilet",
      color: "#5B2C4A",
      image: "images/kalyani-lyla-plum.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

/*sports bra*/

{
  id: 1531,
  brand: "KALYANI",
  article: "SANORITA",

  name: "KALYANI Sanorita Full Coverage Seamless Beginners Sports Bra",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 162,
  mrp: 180,

  desc: "Comfortable full coverage seamless beginners sports bra crafted with soft stretch fabric for everyday wear, light workouts and all-day comfort. Designed to provide a smooth fit with gentle support and a wirefree feel.",

  bestseller: true,

  image: "images/kalyani-sanorita-skin.jpg",

  colors: [
    {
      name: "Skin",
      color: "#D8B79A",
      image: "images/kalyani-sanorita-skin.jpg"
    },
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/kalyani-sanorita-white.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-sanorita-black.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1532,
  brand: "KALYANI",
  article: "CATHY",

  name: "KALYANI Cathy Double-Layered Slip-On Beginners Sports Bra",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 233,
  mrp: 259,

  desc: "Double-layered slip-on beginners sports bra designed with soft stretch fabric for enhanced comfort and gentle support. Seamless wirefree construction offers a smooth fit, making it ideal for everyday wear, light workouts and active lifestyles.",

  bestseller: true,

  image: "images/kalyani-cathy-burgundy.jpg",

  colors: [
    {
      name: "Burgundy",
      color: "#7B1E3D",
      image: "images/kalyani-cathy-burgundy.jpg"
    },

    {
      name: "Onion",
      color: "#C48A92",
      image: "images/kalyani-cathy-onion.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-cathy-black.jpg"
    },
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/kalyani-cathy-white.jpg"
    },
    {
      name: "P. Peach",
      color: "#F6C2B3",
      image: "images/kalyani-cathy-ppeach.jpg"
    },
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1533,
  brand: "KALYANI",
  article: "MIA",

  name: "KALYANI Mia Full Coverage Double-Layered Cups Cotton Beginners Sports Bra",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 233,
  mrp: 259,

  desc: "Full coverage beginners sports bra crafted from soft breathable cotton with double-layered cups for enhanced comfort and gentle support. Wirefree slip-on design provides a smooth fit, making it ideal for everyday wear, light workouts and active lifestyles.",

  bestseller: true,

  image: "images/kalyani-mia-onion.jpg",

  colors: [
    {
      name: "Onion",
      color: "#C48A92",
      image: "images/kalyani-mia-onion.jpg"
    },
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/kalyani-mia-white.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-mia-black.jpg"
    },
    {
      name: "Crepe",
      color: "#E8D1B5",
      image: "images/kalyani-mia-crepe.jpg"
    },
    {
      name: "Evening Blue",
      color: "#355C7D",
      image: "images/kalyani-mia-eveningblue.jpg"
    },
    {
      name: "Ash",
      color: "#9A9A9A",
      image: "images/kalyani-mia-ash.jpg"
    },
    {
      name: "S. Blue",
      color: "#6FA8DC",
      image: "images/kalyani-mia-sblue.jpg"
    },
    {
      name: "L. Peach",
      color: "#F7D2C4",
      image: "images/kalyani-mia-lpeach.jpg"
    },
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1534,
  brand: "KALYANI",
  article: "KRISTEN",

  name: "KALYANI Kristen High Impact Support Sports Bra for Heavy Workout & Gym Activities",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 290,
  mrp: 322,

  desc: "High-impact sports bra designed for heavy workouts, gym sessions and intense training. Crafted with soft stretch fabric and full coverage support to minimize movement while ensuring maximum comfort, breathability and a secure fit throughout your workout.",

  bestseller: true,

  image: "images/kalyani-kristen-mwhite.jpg",

  colors: [
    {
      name: "M. White",
      color: "#F5F5F5",
      image: "images/kalyani-kristen-mwhite.jpg"
    },
    {
      name: "Dark Blue",
      color: "#1F3A6D",
      image: "images/kalyani-kristen-darkblue.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-kristen-black.jpg"
    }
  ],

  sizes: [
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1535,
  brand: "SALONI",
  article: "KATY",

  name: "SALONI Katy Cotton Spandex Non-Padded Bra – Full Coverage Seamless Everyday Sports Bra for Women",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 360,
  mrp: 399,

  desc: "Soft cotton spandex non-padded bra designed with full coverage and seamless construction for superior comfort. The wirefree everyday bra offers breathable support, a smooth silhouette and a flexible fit, making it perfect for daily wear.",

  bestseller: true,

  image: "images/saloni-katy-redbin.jpg",

  colors: [
    {
      name: "Red Bin",
      color: "#8B1E3F",
      image: "images/saloni-katy-redbin.jpg"
    },
    {
      name: "C. Rose",
      color: "#D98C99",
      image: "images/saloni-katy-crose.jpg"
    },
    {
      name: "M. Choco",
      color: "#6B4A3A",
      image: "images/saloni-katy-mchoco.jpg"
    },
    {
      name: "Wine",
      color: "#722F37",
      image: "images/saloni-katy-wine.jpg"
    },
    {
      name: "Rust",
      color: "#B85C38",
      image: "images/saloni-katy-rust.jpg"
    },
    {
      name: "Nude",
      color: "#D9B89C",
      image: "images/saloni-katy-nude.jpg"
    },
    {
      name: "Dusty Grey",
      color: "#8E8E8E",
      image: "images/saloni-katy-dustygrey.jpg"
    },
    {
      name: "Black",
      color: "#0f0e0e",
      image: "images/saloni-katy-black.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},


{
  id: 1536,
  brand: "SALONI",
  article: "KIKO",

  name: "SALONI Kiko Cotton Spandex Non-Padded Bra with Removable Cups – Full Coverage Everyday Sports Bra for Women",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 450,
  mrp: 499,

  desc: "Premium cotton spandex sports bra featuring removable cups, full coverage and a wirefree design for superior comfort. Soft stretch fabric provides breathable support, a smooth silhouette and flexible fit, making it ideal for everyday wear, yoga, light workouts and active lifestyles.",

  bestseller: true,

  image: "images/saloni-kiko-redbin.jpg",

  colors: [
    {
      name: "Red Bin",
      color: "#8B1E3F",
      image: "images/saloni-kiko-redbin.jpg"
    },
    {
      name: "Nude",
      color: "#D9B89C",
      image: "images/saloni-kiko-nude.jpg"
    },
    {
      name: "Dusty Grey",
      color: "#8E8E8E",
      image: "images/saloni-kiko-dustygrey.jpg"
    },
    {
      name: "Skin",
      color: "#D7B49E",
      image: "images/saloni-kiko-skin.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/saloni-kiko-black.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1537,
  brand: "SALONI",
  article: "TORI",

  name: "SALONI Tori Cotton Stretch Non-Padded Bra – Beginner Friendly Full Coverage Sports Bra",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 360,
  mrp: 399,

  desc: "Comfortable cotton stretch sports bra designed for beginners with a non-padded, wirefree construction and full coverage support. Soft breathable fabric offers a smooth fit, making it perfect for everyday wear, yoga, light workouts and active lifestyles.",

  bestseller: true,

  image: "images/saloni-tori-skin.jpg",

  colors: [
    {
      name: "Skin",
      color: "#D7B49E",
      image: "images/saloni-tori-skin.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/saloni-tori-black.jpg"
    },
    {
      name: "Red Bin",
      color: "#8B1E3F",
      image: "images/saloni-tori-redbin.jpg"
    },
    {
      name: "Nude",
      color: "#D9B89C",
      image: "images/saloni-tori-nude.jpg"
    },
    {
      name: "Mill Grey",
      color: "#8C8F91",
      image: "images/saloni-tori-millgrey.jpg"
    }
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B"
  ]
},

{
  id: 1538,
  brand: "MAASHIE",
  article: "M1102",

  name: "MAASHIE M1102 Premium Quality Modal Sports Bra With Removeable Pads",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 569,
  mrp: 569,

  desc: "Premium quality modal sports bra crafted from ultra-soft stretch fabric for exceptional comfort and breathability. Designed with full coverage and a wirefree fit to provide gentle support during workouts, yoga and everyday wear while ensuring a smooth, lightweight feel.",

  bestseller: true,

  image: "images/maashie-m1102-lnude.jpg",

  colors: [
    {
      name: "L. Nude",
      color: "#D9B8A2",
      image: "images/maashie-m1102-lnude.jpg"
    },
    {
      name: "Crepe",
      color: "#E7D0B5",
      image: "images/maashie-m1102-crepe.jpg"
    },
    {
      name: "Evening Blue",
      color: "#355C7D",
      image: "images/maashie-m1102-eveningblue.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/maashie-m1102-black.jpg"
    },
    {
      name: "Olive",
      color: "#6B7A3A",
      image: "images/maashie-m1102-olive.jpg"
    },
    {
      name: "Rosy Brown",
      color: "#BC8F8F",
      image: "images/maashie-m1102-rosybrown.jpg"
    },
    {
      name: "L. Grey",
      color: "#C9C9C9",
      image: "images/maashie-m1102-lgrey.jpg"
    },
  ],

  sizes: [
    "30B",
    "32B",
    "34B",
    "36B",
    "38B"
  ]
},

{
  id: 1539,
  brand: "JOCKEY",
  article: "1550",

  name: "JOCKEY 1550 Women's Super Combed Cotton Elastane Stretch Slip-On Crop Top Bra with StayFresh Treatment",

  category: "Innerwear",
  subcategory: "Sports Bra",

  price: 396,
  mrp: 439,

  desc: "Premium slip-on crop top sports bra crafted from super combed cotton elastane stretch fabric with StayFresh treatment for long-lasting freshness. The wirefree design offers breathable comfort, four-way stretch and gentle support, making it perfect for everyday wear, yoga, lounging and low-impact workouts.",

  bestseller: true,

  image: "images/jockey-1550-angelfalls.jpg",

  colors: [
    {
      name: "Angel Falls",
      color: "#8CAFC7",
      image: "images/jockey-1550-angelfalls.jpg"
    },
    {
      name: "Beet Red",
      color: "#8A2035",
      image: "images/jockey-1550-beetred.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/jockey-1550-black.jpg"
    },
    {
      name: "Deep Taupe",
      color: "#7B6358",
      image: "images/jockey-1550-deeptaupe.jpg"
    },
    {
      name: "Light Skin",
      color: "#D8B89C",
      image: "images/jockey-1550-lightskin.jpg"
    },
    {
      name: "Mocha",
      color: "#8B6B4A",
      image: "images/jockey-1550-mocha.jpg"
    },
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/jockey-1550-white.jpg"
    },
    {
      name: "Crush N Blush",
      color: "#D89AA2",
      image: "images/jockey-1550-crushnblush.jpg"
    },
    {
      name: "Heather Rose",
      color: "#C88E9A",
      image: "images/jockey-1550-heatherrose.jpg"
    },
    {
      name: "Steel Grey Melange",
      color: "#8E9399",
      image: "images/jockey-1550-steelgreym.jpg"
    },
    {
      name: "Pink Lady Melange",
      color: "#E6A6B8",
      image: "images/jockey-1550-pinkladym.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL"
  ]
},

/*camisloe*/

{
  id: 1540,
  brand: "KALYANI",
  article: "KIA",

  name: "KALYANI Kia Cotton Stretch Camisole – Soft Sleeveless Everyday Innerwear for Women",

  category: "Innerwear",
  subcategory: "Camisole",

  price: 297,
  mrp: 329,

  desc: "Soft and breathable cotton stretch camisole designed for all-day comfort. Featuring a sleeveless round-neck design with a smooth fit, this lightweight innerwear is perfect for layering or wearing on its own during everyday activities.",

  bestseller: true,

  image: "images/kalyani-kia-white.jpg",

  colors: [
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/kalyani-kia-white.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-kia-black.jpg"
    },
    {
      name: "Nude",
      color: "#E3C5AA",
      image: "images/kalyani-kia-nude.jpg"
    }
  ],

  sizes: [
    "80",
    "85",
    "90"
  ],
  featured:true
},

{
  id: 1541,
  brand: "KALYANI",
  article: "TOSHI",

  name: "KALYANI Toshi Cotton Stretch Camisole – Soft Adjustable Strap Everyday Innerwear for Women",

  category: "Innerwear",
  subcategory: "Camisole",

  price: 261,
  mrp: 289,

  desc: "Soft cotton stretch camisole featuring adjustable shoulder straps for a customized fit. Lightweight, breathable and comfortable, it is perfect for layering or wearing as everyday innerwear with a smooth, body-hugging silhouette.",

  bestseller: true,

  image: "images/kalyani-toshi-black.jpg",

  colors: [
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/kalyani-toshi-black.jpg"
    },
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/kalyani-toshi-white.jpg"
    },
    {
      name: "Nude",
      color: "#DFC1A5",
      image: "images/kalyani-toshi-nude.jpg"
    }
  ],

  sizes: [
    "80",
    "85",
    "90"
  ]
},



/*cycling shorts*/

{
  id: 1545,
  brand: "C9",
  article: "P14002",

  name: "C9 P14002 Seamless Women's Cycling Shorts",

  category: "Innerwear",
  subcategory: "Cycling Shorts",

  price: 499,
  mrp: 499,

  desc: "Premium seamless women's cycling shorts crafted from soft stretch fabric for superior comfort and flexibility. Designed with a high-rise fit, breathable construction and a smooth chafe-free finish, these shorts provide excellent coverage and support for cycling, workouts, yoga and everyday wear.",

  bestseller: true,

  image: "images/c9-p14002-blue.jpg",

  colors: [
    {
      name: "Blue",
      color: "#3B5F9B",
      image: "images/c9-p14002-blue.jpg"
    },
    {
      name: "Black",
      color: "#1A1A1A",
      image: "images/c9-p14002-black.jpg"
    },
    {
      name: "White",
      color: "#FFFFFF",
      image: "images/c9-p14002-white.jpg"
    },
    {
      name: "Skin",
      color: "#DFC1A5",
      image: "images/c9-p14002-skin.jpg"
    }
  ],

  sizes: [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ]
},



/*Bangles*/
/*bridal*/

{
  id: 10000,

  name: "Luxury American Diamond Pearl Bridal Bangles Set",

  category: "Bangles",
  subcategory: "Bridal Bangles",

  price: 1170,
  mrp: 1379,

  desc: "Premium bridal bangles set featuring sparkling American diamonds, elegant pearl detailing and a luxurious gold-plated finish. Perfect for weddings, bridal wear and festive occasions, adding timeless elegance to every traditional look.",

  bestseller: true,

  badge: "Bridal",

  image: "images/bridal-bangles-1.jpg",

  sizes: [
  "2.2",
  "2.4",
  "2.6",
  "2.8",
  "2.10"
],
},

{
  id: 10001,

  name: "Royal American Diamond Pearl Bridal Bangles Set",

  category: "Bangles",
  subcategory: "Bridal Bangles",

  price: 1050,
  mrp: 1190,

  desc: "Exquisite bridal bangles set crafted with brilliant American diamonds, premium pearl accents and a rich gold-plated finish. Designed to complement bridal, festive and traditional outfits with unmatched elegance and sparkle.",

  bestseller: true,

  badge: "Bridal",

  image: "images/bridal-bangles-2.jpg",

  sizes: [
  "2.2",
  "2.4",
  "2.6",
  "2.8",
  "2.10"
],
},

/*party wear*/

{
  id: 10003,

  name: "Pink Designer Party Wear Bangles Set",

  category: "Bangles",
  subcategory: "Party Wear Bangles",

  price: 390,
  mrp: 490,

  desc: "Elegant pink designer party wear bangles featuring premium stone embellishments and a glossy finish. Perfect for parties, festive celebrations and traditional occasions.",

  badge: "Party",

  image: "images/party-bangles-1.jpg",

  sizes: [
    "2.2",
    "2.4",
    "2.6",
    "2.8",
    "2.10"
  ],
},

{
  id: 10004,

  name: "Maroon Designer Party Wear Bangles Set",

  category: "Bangles",
  subcategory: "Party Wear Bangles",

  price: 390,
  mrp: 490,

  desc: "Premium maroon party wear bangles with elegant gold detailing and traditional craftsmanship. Ideal for festive and ethnic outfits.",

  badge: "Party",

  image: "images/party-bangles-2.jpg",

  sizes: [
    "2.2",
    "2.4",
    "2.6",
    "2.8",
    "2.10"
  ],
},

{
  id: 10005,

  name: "Multicolor Designer Party Wear Bangles Set",

  category: "Bangles",
  subcategory: "Party Wear Bangles",

  price: 450,
  mrp: 550,

  desc: "Beautiful multicolor party wear bangles crafted with premium decorative detailing to enhance every festive and traditional look.",

  badge: "Party",

  image: "images/party-bangles-3.jpg",

  sizes: [
    "2.2",
    "2.4",
    "2.6",
    "2.8",
    "2.10"
  ],
},

{
  id: 10006,

  name: "Royal Multicolor Party Wear Bangles Set",

  category: "Bangles",
  subcategory: "Party Wear Bangles",

  price: 490,
  mrp: 590,

  desc: "Royal designer party wear bangles featuring vibrant colors, premium embellishments and a luxurious finish for weddings and celebrations.",

  badge: "Party",

  image: "images/party-bangles-4.jpg",

  sizes: [
    "2.2",
    "2.4",
    "2.6",
    "2.8",
    "2.10"
  ],
},

{
  id: 10007,

  name: "Traditional Designer Party Wear Bangles Set",

  category: "Bangles",
  subcategory: "Party Wear Bangles",

  price: 490,
  mrp: 590,

  desc: "Traditional party wear bangles with elegant multicolor styling and premium craftsmanship, perfect for festive and cultural occasions.",

  badge: "Party",

  image: "images/party-bangles-5.jpg",

  sizes: [
    "2.2",
    "2.4",
    "2.6",
    "2.8",
    "2.10"
  ],
},

{
  id: 10008,

  name: "Premium Pearl Designer Party Wear Bangles Set",

  category: "Bangles",
  subcategory: "Party Wear Bangles",

  price: 790,
  mrp: 950,

  desc: "Luxury pearl designer party wear bangles featuring premium pearl detailing, elegant craftsmanship and a rich traditional finish for special occasions.",

  badge: "Premium",

  bestseller: true,

  image: "images/party-bangles-6.jpg",

  sizes: [
    "2.2",
    "2.4",
    "2.6",
    "2.8",
    "2.10"
  ],
},


/*sheep bangles*/

{
  id: 10009,
  name: "Yellow Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Lightweight plain yellow bangles set with a glossy finish. Perfect for daily wear, festive occasions and traditional outfits.",
  image: "images/plain-bangles-1.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10010,
  name: "Golden Yellow Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Elegant golden yellow plain bangles set crafted with a smooth glossy finish for everyday and festive styling.",
  image: "images/plain-bangles-2.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10011,
  name: "Cream Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Classic cream plain bangles set featuring a premium glossy finish. Ideal for traditional and casual wear.",
  image: "images/plain-bangles-3.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10012,
  name: "Red Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Traditional red plain bangles set with a rich glossy finish, perfect for festive celebrations and ethnic outfits.",
  image: "images/plain-bangles-4.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10013,
  name: "Classic Red Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Premium classic red plain bangles set designed with a sleek glossy finish for everyday and festive wear.",
  image: "images/plain-bangles-5.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10014,
  name: "Wine Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Beautiful purple plain bangles set featuring a smooth glossy finish that complements both ethnic and modern looks.",
  image: "images/plain-bangles-6.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10015,
  name: "Dark Green Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Glossy dark green plain bangles set crafted for daily wear, festive occasions and traditional styling.",
  image: "images/plain-bangles-7.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10016,
  name: "Maroon Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Elegant maroon plain bangles set with a premium glossy finish, perfect for festive and wedding wear.",
  image: "images/plain-bangles-8.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10017,
  name: "Pink Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Stylish pink plain bangles set with a smooth glossy finish for casual, festive and ethnic occasions.",
  image: "images/plain-bangles-9.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10018,
  name: "Bright Red Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Bright red plain bangles set with a premium glossy finish that adds a traditional touch to every outfit.",
  image: "images/plain-bangles-10.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},

{
  id: 10019,
  name: "Turquoise Plain Bangles Set",
  category: "Bangles",
  subcategory: "Plain Bangles",
  price: 80,
  mrp: 80,
  desc: "Premium turquoise plain bangles set featuring a glossy finish, perfect for everyday elegance and festive styling.",
  image: "images/plain-bangles-11.jpg",
  sizes: ["2.2","2.4","2.6","2.8","2.10"],
},
/*pads*/

{
  id: 1000,
  name: "Oxyactive Extra Large Sanitary Pads",
  price: 108,
  mrp: 120,
  category: "Pads",
  subcategory: "Oxyactive",
  desc: "Extra large sanitary pads with dry net cover for comfortable protection and better absorbency during periods.",
  bestseller: true,

  badge: "XL Size",

  image: "images/oxyactive-pad1.jpg"
},

{
  id: 1001,
  name: "Whisper Choice Nights XXL Sanitary Pads (16 Pads)",
  price: 150,
  mrp: 180,
  category: "Pads",
  subcategory: "Whisper",
  desc: "XXL night sanitary pads with 4x back coverage for all-night leak protection and extra comfort.",
  bestseller: true,

  badge: "XXL Nights",

  image: "images/whisper-pad1.jpg"
},

{
  id: 1002,
  name: "Sofy Bodyfit Nights XXL Sanitary Pads",
  price: 50,
  mrp: 55,
  category: "Pads",
  subcategory: "Sofy",
  desc: "Extra long XXL sanitary pads with wider hip guard and deep absorption for overnight leak protection.",
  bestseller: true,

  badge: "XXL 323mm",

  image: "images/sofy-pad1.jpg"
},

{
  id: 1003,
  name: "Whisper Ultra XL+ Extra Long Sanitary Pads",
  price: 200,
  mrp: 255,
  category: "Pads",
  subcategory: "Whisper",
  desc: "XL+ extra long sanitary pads with curve wear technology for better fit, comfort and leak protection.",
  bestseller: true,

  badge: "XL+ Extra Long",

  image: "images/whisper-pad2.jpg"
},

/* bags*/

{
  id: 500,
  name: "Elegant Mini Side Bag",
  price: 380,
  mrp: 450,
  category: "Bags",
  subcategory: "Side Bag",

  desc: "Premium stylish mini handbag with sling strap and top handle design, perfect for daily use, outings and parties.",

  bestseller: true,
  badge: "Trendy",

  image: "images/bag1.jpg",

  shades: [
    {code: "01",name: "Pink",color: "#d88ca0",image: "images/bag1.jpg"},

    {code: "02",name: "Beige",color: "#b89f8a",image: "images/bag2.jpg"},

    {code: "03",name: "Rose Pink",color: "#b67b84",image: "images/bag3.jpg"},

    {code: "04",name: "Wine",color: "#5a3340",image: "images/bag4.jpg"},

    {code: "05",name: "Brown",color: "#8a5a3b",image: "images/bag5.jpg"}
  ]
},

{
  id: 501,
  name: "Multi Zip Side Bag",
  price: 380,
  mrp: 450,
  category: "Bags",
  subcategory: "Side Bag",

  desc: "Stylish multi zip handbag with spacious compartments and premium everyday fashion design.",

  bestseller: true,
  badge: "Stylish",

  image: "images/bag6.jpg",

  shades: [
    {code: "01",name: "Dusty Pink",color: "#a97d7b",image: "images/bag6.jpg"},

    {code: "02",name: "Beige",color: "#b8ab9e",image: "images/bag7.jpg"},

    {code: "03",name: "Dark Brown",color: "#4e352b",image: "images/bag8.jpg"},

    {code: "04",name: "Pink",color: "#c97d8d",image: "images/bag9.jpg"},

    {code: "05",name: "Lavender",color: "#c9b4de",stock: false,image: "images/bag10.jpg"}
  ]
},

{
  id: 502,
  name: "Premium Utility Side Bag",
  price: 580,
  mrp: 850,
  category: "Bags",
  subcategory: "Side Bag",

  desc: "Stylish utility side bag with spacious compartments, zipper pockets and elegant everyday fashion design.",

  bestseller: true,

  image: "images/bag11.jpg",
  badge: "Luxury",

  shades: [
    {code: "01",name: "Lavender",color: "#9d8ea1",image: "images/bag11.jpg"},

    {code: "02",name: "Light Mauve",color: "#a19197",image: "images/bag12.jpg"},

    {code: "03",name: "Rose Pink",color: "#b97b84",image: "images/bag13.jpg"}
  ]
},

{
  id: 503,
  name: "Elegant Buckle Hand Bag",
  price: 380,
  mrp: 450,
  category: "Bags",
  subcategory: "Side Bag",
  desc: "Premium elegant handbag with classy buckle design, spacious storage and stylish look perfect for office, outings and festive wear.",

  bestseller: true,

  badge: "Premium",

  image: "images/bag16.jpg",

  shades: [
    {
      code: "01",
      name: "Lavender",
      color: "#c3bccd",
      image: "images/bag16.jpg"
    },
    {
      code: "02",
      name: "Grey",
      color: "#7d756f",
      image: "images/bag14.jpg"
    },

    {
      code: "03",
      name: "Rose Pink",
      color: "#b06d78",
      image: "images/bag15.jpg"
    },

    {
  code: "04",
  name: "Brown",
  color: "#8b5a3c",
  image: "images/bag17.jpg"
}
  ]
},

{
  id: 504,
  name: "Premium Braided Handle Side Bag",
  price: 460,
  mrp: 575,
  category: "Bags",
  subcategory: "Side Bag",
  desc: "Premium quilted side bag with braided handle, adjustable sling strap and elegant chain detailing, perfect for office, shopping, daily outings and casual styling.",
  bestseller: true,

  badge: "Premium",

  image: "images/bag17-1.jpg",

  shades: [
    {
      code: "01",
      name: "Wine",
      color: "#6f1128",
      image: "images/bag17-1.jpg"
    },
    {
      code: "02",
      name: "Navy Blue",
      color: "#18345c",
      image: "images/bag17-2.jpg"
    },
    {
      code: "03",
      name: "Tan Brown",
      color: "#9b643c",
      image: "images/bag17-3.jpg"
    },
    {
      code: "04",
      name: "Dark Coffee",
      color: "#3b241d",
      image: "images/bag17-4.jpg"
    },
    {
      code: "05",
      name: "Light Beige",
      color: "#cdc6bb",
      image: "images/bag17-5.jpg"
    }
  ]
},

{
  id: 505,
  name: "Blue Cherry Compact Side Bag",
  price: 460,
  mrp: 575,
  category: "Bags",
  subcategory: "Side Bag",
  desc: "Stylish compact side bag with premium textured finish, adjustable sling strap and elegant metal lock detailing, perfect for casual outings, shopping and daily use.",
  bestseller: true,

  badge: "Trending",

  image: "images/bag18-1.jpg",

  shades: [
    {
      code: "01",
      name: "Sage Green",
      color: "#cfc8a8",
      image: "images/bag18-1.jpg"
    },
    {
      code: "02",
      name: "Cream Beige",
      color: "#dbc7ac",
      image: "images/bag18-2.jpg"
    },
    {
      code: "03",
      name: "Dusty Rose",
      color: "#9d6461",
      image: "images/bag18-3.jpg"
    }
  ],
  featured:true
},

{
  id: 506,
  name: "Classic Everyday Side Bag",
  price: 660,
  mrp: 799,
  category: "Bags",
  subcategory: "Side Bag",
  desc: "Elegant everyday side bag with multiple zipper pockets, lightweight design and adjustable sling strap, perfect for office, shopping, travel and daily use.",
  bestseller: true,

  badge: "Everyday Use",

  image: "images/bag142-1.jpg",

  shades: [
    {
      code: "01",
      name: "Berry Wine",
      color: "#8a2f4f",
      image: "images/bag142-1.jpg"
    },
    {
      code: "02",
      name: "Olive Green",
      color: "#5d613b",
      image: "images/bag142-2.jpg"
    }
  ]
},

/*hand bag*/

{
  id: 507,
  name: "Premium Zip Hand Bag",
  price: 290,
  mrp: 450,
  category: "Bags",
  subcategory: "Hand Bags",

  desc: "Elegant premium zip handbag with spacious compartments and classy modern design, perfect for office, travel and daily fashion styling.",

  bestseller: true,

  badge: "Luxury",

  image: "images/bag18.jpg",

  shades: [
    {
      code: "01",
      name: "Beige",
      color: "#c9b39c",
      image: "images/bag18.jpg"
    },

    {
      code: "02",
      name: "Cream",
      color: "#d9c2a5",
      image: "images/bag19.jpg"
    },

    {
      code: "03",
      name: "Sky Blue",
      color: "#bcc9dc",
      image: "images/bag20.jpg"
    },

    {
      code: "04",
      name: "Grey",
      color: "#7b7775",
      image: "images/bag21.jpg"
    }
  ]
},

{
  id: 508,
  name: "Classic Zip Wallet",
  price: 180,
  mrp: 270,
  category: "Bags",
  subcategory: "Hand Bags",

  desc: "Premium zip wallet clutch with spacious card slots and elegant minimalist design, perfect for daily use, travel and stylish essentials carry.",

  bestseller: true,

  badge: "Trending",
  inStock: false,

  image: "images/bag22.jpg",

  shades: [
    {
      code: "01",
      name: "Beige",
      color: "#d7c2ac",
      image: "images/bag22.jpg"
    },

    {
      code: "02",
      name: "Lavender",
      color: "#c8c0ef",
      image: "images/bag23.jpg"
    },

    {
      code: "03",
      name: "Black",
      color: "#2d2d2d",
      image: "images/bag24.jpg"
    }
  ]
},

{
  id: 509,
  name: "Luxury Textured Mini Hand Bag",
  price: 320,
  mrp: 460,
  category: "Bags",
  subcategory: "Hand Bags",
  desc: "Elegant textured mini hand bag with premium structured design, sturdy handles and stylish metal detailing, perfect for office, shopping, brunch and daily classy looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/bag25-1.jpg",

  shades: [
    {
      code: "01",
      name: "Mocha Brown",
      color: "#6b5847",
      image: "images/bag25-1.jpg"
    },
    {
      code: "02",
      name: "Steel Grey",
      color: "#707274",
      image: "images/bag25-2.jpg"
    },
    {
      code: "03",
      name: "Ivory Cream",
      color: "#ddd3c5",
      image: "images/bag25-3.jpg"
    }
  ]
},

/*fancy clutch*/

{
  id: 510,
  name: "Luxury Pearl Stone Party Clutch",
  price: 850,
  mrp: 1099,
  category: "Bags",
  subcategory: "Fancy Clutch",
  desc: "Premium designer party clutch with crystal detailing, elegant golden metal handle, spacious inner compartment and detachable side chain strap, perfect for weddings, receptions, festive occasions and party wear looks.",
  bestseller: true,

  badge: "Luxury",

  image: "images/clutch143-1.jpg",

  hasChain: true,

  shades: [
    {
      code: "01",
      name: "Pearl Ivory",
      color: "#efe3d2",
      image: "images/clutch143-1.jpg"
    },
    {
      code: "02",
      name: "Rose Pink",
      color: "#c97c91",
      image: "images/clutch143-2.jpg"
    }
  ]
},

{
  id: 515,
  name: "Princess Pearl Party Clutch",
  price: 690,
  mrp: 899,
  category: "Bags",
  subcategory: "Fancy Clutch",
  desc: "Elegant glitter finish party clutch with crystal flower lock, pearl chain handle and detachable golden side chain, perfect for weddings, festive occasions, parties and ethnic looks.",
  bestseller: true,

  badge: "Party Wear",

  image: "images/clutch144-1.jpg",

  hasChain: true,

  shades: [
    {
      code: "01",
      name: "Blush Pink",
      color: "#d9a3b2",
      image: "images/clutch144-1.jpg"
    }
  ]
},

/*nailpaint*/
/*
{
  id: 0,
  name: "Swiss Beauty Classic Reds Nail Paint",
  price: 99,
  mrp: 129,

  category: "DailyBeauty",
  subcategory: "Nail Paint",

  desc: "Glossy long-lasting nail paint collection featuring vibrant reds and rich maroon shades with smooth application and salon-like shine.",

  bestseller: true,

  badge: "Glossy Finish",
  badgeClass: "glossy",

  image: "images/swiss-reds-201.jpg",

  shades: [
    {
      code: "201",
      name: "Cherry Scarlet",
      color: "#cf756d",
      image: "images/swiss-reds-201.jpg"
    },
    {
      code: "202",
      name: "Classic Rouge",
      color: "#bf5a4e",
      image: "images/swiss-reds-202.jpg"
    },
    {
      code: "203",
      name: "Ruby Flame",
      color: "#d26b60",
      image: "images/swiss-reds-203.jpg"
    },
    {
      code: "204",
      name: "Crimson Pop",
      color: "#bf4a48",
      image: "images/swiss-reds-204.jpg"
    },
    {
      code: "205",
      name: "Rosy Red",
      color: "#d07a82",
      image: "images/swiss-reds-205.jpg"
    },
    {
      code: "206",
      name: "Wine Brick",
      color: "#a94f52",
      image: "images/swiss-reds-206.jpg"
    },
    {
      code: "207",
      name: "Burnt Maroon",
      color: "#714548",
      image: "images/swiss-reds-207.jpg"
    },
    {
      code: "208",
      name: "Dark Espresso",
      color: "#322126",
      image: "images/swiss-reds-208.jpg"
    }
  ]
},
*/



]

const under99Products = [

  {
  id: 901,
  name: "Crystal Flower Bridal Hair Vine",
  price: 45,
  mrp: 149,
  category: "FancyJewelry",
  subcategory: "Hair Accessories",
  desc: "Stylish crystal flower bridal hair vine with pearl detailing and elegant silver finish, perfect for bridal hairstyles and wedding functions.",
  bestseller: true,

  badge: "Bridal",

  image: "images/hair3.jpg"
},
{
  id: 902,
  name: "Cute Pink Bow Hair Band",
  price: 45,
  mrp: 149,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Cute pink bow hair band with lace detailing and soft pom-pom tassels, perfect for kids styling, birthdays and aesthetic looks.",
  bestseller: true,

  badge: "Cute",

  image: "images/hairband3.jpg"
},

{
  id: 903,
  name: "Kawaii Purple Bow Hair Band",
  price: 85,
  mrp: 199,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Adorable kawaii purple bow hair band with cute cartoon detailing and soft ribbon styling, perfect for aesthetic outfits and cute party looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/hairband4.jpg"
},

{
  id: 904,
  name: "Golden Floral Crystal Hair Band",
  price: 85,
  mrp: 249,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Elegant golden floral hair band with crystal bead detailing and premium handcrafted design, perfect for weddings and festive hairstyles.",
  bestseller: true,

  badge: "Elegant",

  image: "images/hairband5.jpg"
},

{
  id: 905,
  name: "Pink Crystal Beads Hair Band",
  price: 85,
  mrp: 249,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Stylish pink crystal beads hair band with soft pastel detailing and sparkling finish, perfect for parties and aesthetic hairstyles.",
  bestseller: true,

  badge: "Cute",

  image: "images/hairband6.jpg"
},

{
  id: 906,
  name: "Pearl Crystal Designer Hair Band",
  price: 35,
  mrp: 149,
  category: "FancyJewelry",
  subcategory: "Hair Band",
  desc: "Elegant pearl crystal designer hair band with premium floral detailing and stylish finish, perfect for parties, weddings and everyday glam looks.",
  bestseller: true,

  badge: "Trending",

  image: "images/hairband9.jpg"
},

{
  id: 907,
  name: "Swiss Beauty Eyebrow Pencil With Brush",
  price: 79,
  mrp: 129,
  category: "DailyBeauty",
  subcategory: "Eyebrow Pencil",
  desc: "Smooth eyebrow pencil with built-in brow brush that helps shape, define and fill brows naturally with long-lasting comfortable wear.",
  bestseller: true,

  badge: "Natural Finish",

  image: "images/eyebrow4.jpg",

  shades: [
  {
    code: "01",
    name: "Black",
    color: "#0d0d0d",
    image: "images/eyebrow4.jpg"
  },
  {
    code: "02",
    name: "Brown",
    color: "#6a4a43",
    image: "images/eyebrow5.jpg"
  }
]
},
{
  id: 908,
  name: "MARS Full Of Water Sheer Tinted Lip Balm",
  price: 81,
  mrp: 89,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "Sheer tinted lip balm enriched with Shea Butter that deeply hydrates, moisturises and nourishes lips with a lightweight long-lasting glossy formula.",
  bestseller: true,

  badge: "Sheer Tint",

  image: "images/mars-waterbalm1.jpg",

  shades: [
    {
      code: "01",
      name: "Peachy Pie",
      color: "#d9967d",
      image: "images/mars-waterbalm1.jpg"
    },
    {
      code: "02",
      name: "Strawberry Crush",
      color: "#e6b6c9",
      image: "images/mars-waterbalm2.jpg"
    },
    {
      code: "03",
      name: "Cherry Love",
      color: "#d94b4f",
      image: "images/mars-waterbalm3.jpg"
    }
  ]
},

{
  id: 909,
  name: "Hilary Rhoda Colour Splash Lip Balm",
  price: 84,
  mrp: 99,
  category: "DailyBeauty",
  subcategory: "Lip Balm",
  desc: "Moisturizing lip treatment enriched with Vitamin E & Cocoa Butter that provides intense hydration, SPF-15 protection and keeps dry chapped lips soft & nourished.",
  bestseller: true,

  badge: "SPF-15",

  image: "images/hr-splashbalm1.jpg",

  shades: [
  {
    code: "01",
    name: "Coffee",
    color: "#9c5b4d",
    image: "images/hr-splashbalm1.jpg"
  },
  {
    code: "02",
    name: "Strawberry",
    color: "#d81d67",
    image: "images/hr-splashbalm2.jpg"
  },
  {
    code: "03",
    name: "Apricot",
    color: "#ef847d",
    image: "images/hr-splashbalm3.jpg"
  },
  {
    code: "04",
    name: "Rose",
    color: "#ec8db6",
    image: "images/hr-splashbalm4.jpg"
  }
]
},
{
  id: 910,
  name: "Swiss Beauty Bold Matt Lip Liner",
  price: 60,
  mrp: 69,
  category: "DailyBeauty",
  subcategory: "Lip Liner",
  desc: "Long-lasting matte lip liner with smooth glide formula that defines lips perfectly, delivers rich color payoff and provides a non-drying comfortable finish.",
  bestseller: true,

  badge: "Matte Finish",

  image: "images/lipliner1.jpg",

  shades: [
    { code: "01", name: "Shade01", color: "#AE3243", image: "images/lipliner1.jpg" },
    { code: "02", name: "Shade02", color: "#6C383C", image: "images/lipliner2.jpg" },
    { code: "03", name: "Shade03", color: "#966156", image: "images/lipliner3.jpg" },
    { code: "04", name: "Shade04", color: "#BA3D4B", image: "images/lipliner4.jpg" },
    { code: "05", name: "Shade05", color: "#BF3642", image: "images/lipliner5.jpg" },
    { code: "06", name: "Shade06", color: "#793A30", image: "images/lipliner6.jpg" },

    { code: "07", name: "Shade07", color: "#B44A57", image: "images/lipliner7.jpg" },
    { code: "08", name: "Shade08", color: "#E04727", image: "images/lipliner8.jpg" },
    { code: "09", name: "Shade09", color: "#6A2F3D", image: "images/lipliner9.jpg" },
    { code: "10", name: "Shade10", color: "#E44C82", image: "images/lipliner10.jpg" },
    { code: "11", name: "Shade11", color: "#8D4B70", image: "images/lipliner11.jpg" },
    { code: "12", name: "Shade12", color: "#6A463D", image: "images/lipliner12.jpg" },

    { code: "13", name: "Shade13", color: "#B65F69", image: "images/lipliner13.jpg" },
    { code: "14", name: "Shade14", color: "#5A342F", image: "images/lipliner14.jpg" },
    { code: "15", name: "Shade15", color: "#7B4B68", image: "images/lipliner15.jpg" }
  ]
},

{
  id: 911,
  name: "POND'S BB+ Cream Instant Spot Coverage + Light Make-up Glow Natural",
  price: 95,
  mrp: 99,
  category: "PersonalCare",
  subcategory: "Face Cream",
  desc: "Lightweight BB+ cream that provides instant spot coverage, natural makeup glow and an even skin tone with a smooth non-greasy finish for daily use.",
  bestseller: true,

  badge: "Instant Glow",

  image: "images/ponds-bbcream9g.jpg",

  sizes: [
    {
      size: "9g",
      price: 95,
      mrp: 99,
      image: "images/ponds-bbcream9g.jpg"
    },
    {
      size: "18g",
      price: 234,
      mrp: 207,
      image: "images/ponds-bbcream9g.jpg"
    }
  ]
},
{
  id: 912,
  name: "Clean & Clear Foaming Face Wash",
  price: 95,
  mrp: 99,

  category: "PersonalCare",
  subcategory: "Facewash",

  desc: "Refreshing foaming face wash that helps remove excess oil, dirt and impurities for clean, fresh and healthy looking skin.",

  bestseller: true,

  badge: "Daily Fresh",

  image: "images/clean-clear-50ml.jpg",

  sizes: [
    {
      size: "50ml",
      price: 95,
      mrp: 99,
      image: "images/clean-clear-50ml.jpg"
    },
    {
      size: "100ml",
      price: 190,
      mrp: 199,
      image: "images/clean-clear-100ml.jpg"
    }
  ]
},
]

document.addEventListener("DOMContentLoaded", () => {
  const under99Container = document.getElementById("under99Container")
  || document.getElementById("under99Page");

  if(under99Container){

    // ✅ AUTO Under ₹99: every product priced ₹99 or below, from the whole catalog
    const __seen99 = new Set();
    const under99List = [...products, ...under99Products].filter(p => {
      if(Number(p.price) > 99) return false;
      if(__seen99.has(p.id)) return false;
      __seen99.add(p.id);
      return true;
    }).sort((a,b) => Number(a.price) - Number(b.price));

    // Homepage strip shows a preview; the full Under ₹99 page shows everything
    const __isFullPage = under99Container.id === "under99Page";
    let __listToRender;
    if(__isFullPage){
      __listToRender = under99List; // full page: ALL products ₹99 & under
    } else if(typeof HOME_UNDER99_IDS !== "undefined" && HOME_UNDER99_IDS.length){
      // Homepage strip: show exactly the products you chose, in your order
      const __allProducts = [...products, ...under99Products];
      __listToRender = HOME_UNDER99_IDS.map(id => __allProducts.find(p => p.id === id)).filter(Boolean);
    } else {
      __listToRender = under99List.slice(0, 15); // fallback: cheapest 15
    }

    __listToRender.forEach(product => {

  const card = `
    <div class="under-99-card"
  data-name="${String(product.name).replace(/"/g,'&quot;')}"
  data-price="${product.price}"
  data-image="${product.image}"
  data-desc="${String(product.desc||'').replace(/"/g,'&quot;')}">

      <div class="badge bestseller">🔥 Under ₹99</div>

      <img src="${product.image}">
      <p>${product.name}</p>

      <div class="price">
  <div class="price-left">
    <span class="new-price">₹${product.price}</span>

    ${product.mrp ? `<span class="old-price">₹${product.mrp}</span>` : ''}
  </div>

  ${product.mrp && product.mrp > product.price ? `
    <span class="discount">
      -${Math.round((1 - product.price/product.mrp)*100)}%
    </span>
  ` : ''}
</div>

      <button class="mini-add"
        data-product='${JSON.stringify(product).replace(/'/g,"&#39;")}'>
        + Add
</button>
    </div>
  `;


  // ✅ ADD TO PAGE
  under99Container.insertAdjacentHTML("beforeend", card);
});

    document.querySelectorAll(".under-99-card").forEach(card => {
      card.addEventListener("click", (e) => {

  // ⭐ अगर click button pe hua → kuch mat karo
  if(e.target.closest(".mini-add")) return;

  const name = card.dataset.name;
  const price = card.dataset.price;
  const image = card.dataset.image;
  const desc = card.dataset.desc;

// ✅ find correct product
const productObj = under99List.find(p => p.name === name);

goToProduct(productObj.id);
});
    });

    document.querySelectorAll(".mini-add").forEach(btn => {
  btn.addEventListener("click", function(e){

    e.stopPropagation();

    const product = JSON.parse(this.dataset.product);

    addToCart(
      product.id,
      product.name,
      product.price,
      product.mrp,
      product.image,
      1
    );

  });

});
  }
});




function searchProducts(query){
  query = query.toLowerCase();

  return products
    .map(p => {
      let score = 0;

      const name = p.name.toLowerCase();
      const category = p.category.toLowerCase();

      if(name === query) score += 100;
      else if(name.startsWith(query)) score += 70;
      else if(name.includes(query)) score += 50;

      if(category.includes(query)) score += 30;

      if(p.bestseller) score += 50;
      if(p.badge === "Trending") score += 40;
      if(p.badge === "Price Drop") score += 30;
      if(p.badge === "Hot") score += 35;

      return { ...p, score };
    })
    .filter(p => p.score > 0)
    .sort((a,b) => b.score - a.score);
}







// 🔥 OUTSIDE (GLOBAL)
function goToProduct(id){
  window.location.href = `product.html?id=${id}`;

}

const searchInput = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestionsBox");

if(searchInput && suggestionsBox){

  searchInput.addEventListener("input", () => {
    let value = searchInput.value.toLowerCase().trim();

    if(value === ""){
      suggestionsBox.innerHTML = "";
      if (suggestionsBox) {
  suggestionsBox.style.display = "none";
}
      return;
    }

    let filtered = searchProducts(value);

    showSuggestions(filtered);
    updateSuggestionPosition();
  });

}
  const scrollContainer = document.getElementById("under99Container")
  || document.getElementById("under99Page");

if(scrollContainer){

  let scrollAmount = 0;

  setInterval(() => {

    scrollAmount += 180;

    if(scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth){
      scrollAmount = 0;
    }

    scrollContainer.scrollTo({
      left: scrollAmount,
      behavior: "smooth"
    });

  }, 3000);
}

// ✅ SEARCH SAFE
if(searchInput){
  searchInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
      let value = searchInput.value.toLowerCase().trim();

      let results = searchProducts(value);
      let match = results[0];

      if(match){
        window.location.href = `product.html?id=${match.id}`;
      }
    }
  });
}
function showSuggestions(list){
  suggestionsBox.innerHTML = "";
  suggestionsBox.style.display = "block";


  list.slice(0,5).forEach(item => {
    let div = document.createElement("div");
    div.classList.add("suggestion-item");
    let input = searchInput.value.toLowerCase();

let highlighted = item.name.replace(
  new RegExp(input, "gi"),
  match => `<b style="color:var(--gold-main);">${match}</b>`
);

div.innerHTML = `
  <img src="${item.image}">
  <div>
    <p>${highlighted}</p>
    <span>₹${item.price}</span>
  </div>
`;
    div.onclick = () => {
  window.location.href = `product.html?id=${item.id}`;
};

    suggestionsBox.appendChild(div);
  });
}
// 👇 YAHAN ADD KAR
function updateSuggestionPosition(){
  const input = document.getElementById("searchInput");
  const box = document.getElementById("suggestionsBox");

  const rect = input.getBoundingClientRect();

  box.style.top = rect.bottom + "px";
  box.style.left = rect.left + "px";
  box.style.width = rect.width + "px";
}

document.addEventListener("click", (e) => {
  if(!suggestionsBox) return;
  if(!e.target.closest(".search-box")){
    suggestionsBox.style.display = "none";

  }
});

function goToUnder99(){
  window.location.href = "under99.html";
}

function loadTrendingProducts(){

  const container = document.getElementById("trendingContainer");
  if(!container) return;

  let allProducts = [...products, ...under99Products];
  let trending = allProducts.filter(p => p.featured === true);

  container.innerHTML = "";

  trending.slice(0,15).forEach(p => {

    container.innerHTML += `
  <div class="related-card"
    onclick="goToProduct(${p.id})">

    ${p.badge ? `
  <div class="badge ${p.badge.toLowerCase().replace(/\s+/g, "-")}">
    ${
      p.badge === "Price Drop" ? "💚" :
      p.badge === "Hot" ? "🔥" :
      p.badge === "Bestseller" ? "⭐" :
      "🔥"
    }
    ${p.badge}
  </div>
` : ''}

<img src="${p.image}">
<p>${p.name}</p>

<div class="price">
  <span class="new-price">₹${p.price}</span>
  ${p.mrp ? `<span class="old-price">₹${p.mrp}</span>` : ''}
</div>
`;
  });
}

function filterBySubcategory(sub){
  return products.filter(p => p.subcategory === sub);
}

loadTrendingProducts();

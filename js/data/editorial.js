// Editorial lookbook outfits, FAQ items, size guide tables, and seeded customer reviews.
export const LOOKBOOK_ITEMS = [
  {
    id: "look-1",
    title: "Autumn Studio Layer",
    caption: "Wool-blend trench paired with pleated chinos and court sneakers.",
    season: "AW 2026",
    productIds: ["fs-203", "fs-201", "fs-301"],
    accent: "#b38d65",
    silhouette: "coat"
  },
  {
    id: "look-2",
    title: "Weekend Campus Edit",
    caption: "Heavyweight crew tee, tapered cargos, and polarized acetate frames.",
    season: "EVERYDAY",
    productIds: ["fs-101", "fs-202", "fs-302"],
    accent: "#5f7a8a",
    silhouette: "tshirt"
  },
  {
    id: "look-3",
    title: "Evening Satin Minimal",
    caption: "Bias-cut satin midi matched with structured tote and Amber & Cedar.",
    season: "EVENING",
    productIds: ["fs-204", "fs-303", "fs-304"],
    accent: "#8e4e57",
    silhouette: "dress"
  }
];

export const FAQ_ITEMS = [
  {
    q: "How do I qualify for free shipping?",
    a: "Standard delivery is automatically free on all orders with a subtotal of $99 or more after discounts. Track your progress right inside the shopping cart drawer."
  },
  {
    q: "Can I use festival promo codes on already discounted items?",
    a: "Yes! Promo codes like WELCOME15, FESTIVE20, and SAVE10 apply on top of sale prices once the minimum subtotal is reached."
  },
  {
    q: "What is your return and exchange policy?",
    a: "Unworn items with original tags may be returned or exchanged within 30 days of delivery. Perfumes must remain sealed for eligibility."
  },
  {
    q: "How should I pick my size?",
    a: "Open any product quick view and click “Size guide” to switch between centimeters and inches for chest, waist, and hip measurements."
  }
];

export const SIZE_GUIDE_CM = [
  { size: "XS", chest: "82–86", waist: "64–68", hips: "88–92" },
  { size: "S", chest: "87–92", waist: "69–74", hips: "93–98" },
  { size: "M", chest: "93–99", waist: "75–81", hips: "99–105" },
  { size: "L", chest: "100–107", waist: "82–89", hips: "106–113" },
  { size: "XL", chest: "108–116", waist: "90–98", hips: "114–122" }
];

export const SIZE_GUIDE_IN = [
  { size: "XS", chest: "32–34", waist: "25–27", hips: "35–36" },
  { size: "S", chest: "34–36", waist: "27–29", hips: "37–39" },
  { size: "M", chest: "37–39", waist: "30–32", hips: "39–41" },
  { size: "L", chest: "39–42", waist: "32–35", hips: "42–44" },
  { size: "XL", chest: "43–46", waist: "35–39", hips: "45–48" }
];

export const SEED_REVIEWS = {
  "fs-101": [
    { author: "Ananya S.", rating: 5, date: "2026-12-12", comment: "Thick fabric that holds its shape after multiple washes." },
    { author: "Rohan K.", rating: 5, date: "2026-12-03", comment: "Perfect relaxed fit without feeling oversized." }
  ],
  "fs-103": [
    { author: "Meera P.", rating: 5, date: "2026-12-15", comment: "The terracotta shade looks even better in person." }
  ],
  "fs-301": [
    { author: "Kabir V.", rating: 5, date: "2026-12-01", comment: "Super comfortable straight out of the box for daily walks." }
  ],
  "fs-304": [
    { author: "Neha R.", rating: 5, date: "2026-12-09", comment: "Warm amber scent lasts well over 7 hours." }
  ]
};

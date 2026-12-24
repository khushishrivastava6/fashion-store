// Available fashion options (matches CodeChef Fashion Store categories) and catalog groups.
export const FASHION_OPTIONS = [
  { id: "tshirts", label: "T-Shirts", subtitle: "From $19", icon: "tshirt", color: "#5f7a8a", category: "tshirts" },
  { id: "sunglasses", label: "Sun Glasses", subtitle: "From $29", icon: "sunglasses", color: "#3d3632", category: "accessories" },
  { id: "shirts", label: "Shirts", subtitle: "From $34", icon: "shirt", color: "#8f4f3c", category: "shirts" },
  { id: "shoes", label: "Shoes", subtitle: "From $59", icon: "shoe", color: "#6c5342", category: "shoes" },
  { id: "pants", label: "Pants", subtitle: "From $44", icon: "pants", color: "#2f3e46", category: "pants" },
  { id: "perfumes", label: "Perfumes", subtitle: "From $39", icon: "perfume", color: "#b89252", category: "perfumes" }
];

export const CATEGORY_LABELS = {
  all: "All Styles",
  tshirts: "T-Shirts",
  shirts: "Shirts",
  pants: "Pants",
  dresses: "Dresses & Coats",
  shoes: "Shoes",
  accessories: "Sun Glasses & Bags",
  perfumes: "Perfumes"
};

export const STORE_BENEFITS = [
  {
    id: "festival-offers",
    icon: "✦",
    title: "Festival & Seasonal Sales",
    description: "From Independence Day and Diwali to New Year clearance, enjoy transparent markdowns up to 50% off with strikethrough original prices."
  },
  {
    id: "free-delivery",
    icon: "◷",
    title: "Fast Free Delivery",
    description: "Orders above $99 qualify for complimentary tracked shipping right to your doorstep within 3–5 business days."
  },
  {
    id: "easy-returns",
    icon: "↺",
    title: "30-Day Easy Returns",
    description: "Changed your mind or need a different size? Exchange or return unworn items effortlessly within 30 days."
  },
  {
    id: "authentic-quality",
    icon: "✓",
    title: "Authentic Quality",
    description: "Every garment, pair of footwear, and fragrance is inspected for breathable fabrics, clean stitching, and lasting finish."
  },
  {
    id: "secure-checkout",
    icon: "◆",
    title: "Safe & Simple Checkout",
    description: "Apply promo codes instantly, review taxes and shipping upfront, and track recent orders directly from your workspace."
  },
  {
    id: "support",
    icon: "◎",
    title: "24/7 Student & Style Support",
    description: "Need help choosing between sizes? Check our interactive cm/inch size guide or reach our support desk anytime."
  }
];

// Promo codes and shipping methods.
export const PROMO_CODES = {
  WELCOME15: { code: "WELCOME15", type: "percent", value: 15, minSubtotal: 0, label: "15% off first order" },
  FESTIVE20: { code: "FESTIVE20", type: "percent", value: 20, minSubtotal: 60, label: "20% off orders $60+" },
  SAVE10: { code: "SAVE10", type: "flat", value: 10, minSubtotal: 40, label: "$10 off orders $40+" },
  NEWYEAR25: { code: "NEWYEAR25", type: "percent", value: 25, minSubtotal: 120, label: "25% off orders $120+" }
};

export const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard Delivery", eta: "4–6 business days", cost: 6.99, freeOver: 99 },
  { id: "express", label: "Express Delivery", eta: "2–3 business days", cost: 14.99, freeOver: null },
  { id: "overnight", label: "Next-Day Priority", eta: "1 business day", cost: 24.99, freeOver: null }
];

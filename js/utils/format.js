// Currency formatting, discount calculation, and display helpers.
export function formatCurrency(amount, currency = "USD") {
  const safe = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  }).format(safe);
}

export function getDiscountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price || price < 0) {
    return 0;
  }
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function roundMoney(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function formatStars(rating) {
  const full = Math.round(Math.max(0, Math.min(5, Number(rating) || 0)));
  return "★".repeat(full) + "☆".repeat(5 - full);
}

export function formatDateShort(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return String(isoDate);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

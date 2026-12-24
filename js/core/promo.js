// Promo code validation, discount math, shipping calculation, and order totals.
import { PROMO_CODES, SHIPPING_OPTIONS } from "../data/promotions.js";
import { roundMoney } from "../utils/format.js";

export function validatePromoCode(rawCode, subtotal) {
  const normalized = String(rawCode ?? "").trim().toUpperCase();
  if (!normalized) {
    return { valid: false, error: "Enter a promo code to apply.", promo: null };
  }
  const promo = PROMO_CODES[normalized];
  if (!promo) {
    return { valid: false, error: `Code “${normalized}” is not valid.`, promo: null };
  }
  if (subtotal < promo.minSubtotal) {
    return {
      valid: false,
      error: `Spend at least $${promo.minSubtotal} to use ${promo.code}.`,
      promo: null
    };
  }
  return { valid: true, error: null, promo };
}

export function calculateDiscount(subtotal, promo) {
  if (!promo || subtotal <= 0) {
    return 0;
  }
  if (promo.type === "percent") {
    return roundMoney((subtotal * promo.value) / 100);
  }
  if (promo.type === "flat") {
    return roundMoney(Math.min(subtotal, promo.value));
  }
  return 0;
}

export function calculateShipping(discountedSubtotal, shippingId = "standard") {
  if (discountedSubtotal <= 0) {
    return 0;
  }
  const option = SHIPPING_OPTIONS.find(item => item.id === shippingId) || SHIPPING_OPTIONS[0];
  if (option.freeOver !== null && discountedSubtotal >= option.freeOver) {
    return 0;
  }
  return option.cost;
}

export function calculateTotals({ subtotal, promo = null, shippingId = "standard", taxRate = 0.08 }) {
  const safeSubtotal = roundMoney(Math.max(0, subtotal));
  const discount = calculateDiscount(safeSubtotal, promo);
  const discountedSubtotal = roundMoney(Math.max(0, safeSubtotal - discount));
  const shipping = calculateShipping(discountedSubtotal, shippingId);
  const tax = roundMoney(discountedSubtotal * taxRate);
  const total = roundMoney(discountedSubtotal + shipping + tax);
  return { subtotal: safeSubtotal, discount, discountedSubtotal, shipping, tax, total };
}

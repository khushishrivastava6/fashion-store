// Pure shopping cart operations with variant-aware line keys.
import { roundMoney } from "../utils/format.js";

export function makeCartLineKey(productId, size, colorName) {
  return `${productId}::${size || "DEFAULT"}::${colorName || "DEFAULT"}`;
}

export function addToCart(items, payload) {
  const { productId, name, price, size, colorName, colorHex, silhouette, quantity = 1 } = payload;
  const qty = Math.max(1, Math.min(20, Number(quantity) || 1));
  const key = makeCartLineKey(productId, size, colorName);
  const existing = items.find(item => item.key === key);
  if (existing) {
    return items.map(item =>
      item.key === key ? { ...item, quantity: Math.min(20, item.quantity + qty) } : item
    );
  }
  return [
    ...items,
    {
      key,
      productId,
      name,
      price: Number(price),
      size: size || "ONE SIZE",
      colorName: colorName || "Standard",
      colorHex: colorHex || "#5f7a8a",
      silhouette: silhouette || "tshirt",
      quantity: qty
    }
  ];
}

export function updateCartQuantity(items, key, nextQuantity) {
  const qty = Number(nextQuantity);
  if (!Number.isFinite(qty) || qty <= 0) {
    return removeFromCart(items, key);
  }
  return items.map(item =>
    item.key === key ? { ...item, quantity: Math.min(20, Math.round(qty)) } : item
  );
}

export function removeFromCart(items, key) {
  return items.filter(item => item.key !== key);
}

export function getCartItemCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSubtotal(items) {
  return roundMoney(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
}

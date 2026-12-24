// Order record creation and persistence helpers.
import { readStorage, writeStorage } from "../utils/storage.js";

const ORDERS_KEY = "fashionstore.orders";

export function generateOrderId(now = new Date()) {
  const year = now.getFullYear();
  const suffix = String(Math.floor(10000 + Math.random() * 89999));
  return `FS-${year}-${suffix}`;
}

export function createOrder({ items, shipping, paymentMethod, totals, promoCode = null, now = new Date() }) {
  return {
    id: generateOrderId(now),
    createdAt: now.toISOString(),
    status: "Confirmed",
    items: items.map(item => ({ ...item })),
    shipping: {
      fullName: shipping.fullName.trim(),
      email: shipping.email.trim(),
      address: shipping.address.trim(),
      city: shipping.city.trim(),
      postalCode: shipping.postalCode.trim(),
      method: shipping.method || "standard"
    },
    paymentMethod: paymentMethod || "card",
    promoCode,
    totals: { ...totals }
  };
}

export function loadOrders() {
  const saved = readStorage(ORDERS_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveOrder(order) {
  const existing = loadOrders();
  const updated = [order, ...existing].slice(0, 15);
  writeStorage(ORDERS_KEY, updated);
  return updated;
}

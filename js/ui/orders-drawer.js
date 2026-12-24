// Recent orders slide-over drawer.
import { escapeHtml } from "../utils/dom.js";
import { formatCurrency, formatDateShort } from "../utils/format.js";

export function renderOrdersDrawer(orders) {
  const body = document.getElementById("ordersDrawerBody");
  if (!body) return;

  if (!orders.length) {
    body.innerHTML = `
      <div class="drawer-empty">
        <span class="drawer-empty-icon" aria-hidden="true">📦</span>
        <strong>No orders placed yet</strong>
        <p class="muted">Completed demo orders will appear here with full summaries.</p>
      </div>`;
    return;
  }

  body.innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-card-head">
        <strong>${escapeHtml(order.id)}</strong>
        <span class="tag tag-success">${escapeHtml(order.status)}</span>
      </div>
      <small class="muted">${escapeHtml(formatDateShort(order.createdAt))} · ${escapeHtml(order.shipping.city)}</small>
      <ul class="order-items-mini">
        ${order.items.map(item => `<li>${item.quantity}× ${escapeHtml(item.name)} (${escapeHtml(item.size)})</li>`).join("")}
      </ul>
      <div class="order-card-foot">
        <span class="muted">${escapeHtml(order.paymentMethod.toUpperCase())}</span>
        <strong>${formatCurrency(order.totals.total)}</strong>
      </div>
    </article>
  `).join("");
}

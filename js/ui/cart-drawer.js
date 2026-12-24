// Slide-over shopping cart drawer with free-shipping bar and promo code support.
import { STORE_CONFIG } from "../data/store-config.js";
import { renderGarmentSvg } from "./artwork.js";
import { escapeHtml } from "../utils/dom.js";
import { formatCurrency } from "../utils/format.js";
import { calculateTotals, validatePromoCode } from "../core/promo.js";
import { getCartSubtotal } from "../core/cart.js";
import { showToast } from "./toast.js";

export function renderCartDrawer({
  items,
  appliedPromo,
  onUpdateQty,
  onRemove,
  onApplyPromo,
  onClearPromo,
  onCheckout
}) {
  const body = document.getElementById("cartDrawerBody");
  const foot = document.getElementById("cartDrawerFoot");
  if (!body || !foot) return;

  const subtotal = getCartSubtotal(items);
  const totals = calculateTotals({
    subtotal,
    promo: appliedPromo,
    shippingId: "standard",
    taxRate: STORE_CONFIG.taxRate
  });

  if (!items.length) {
    body.innerHTML = `
      <div class="drawer-empty">
        <span class="drawer-empty-icon" aria-hidden="true">🛍</span>
        <strong>Your shopping bag is empty</strong>
        <p class="muted">Explore our latest arrivals and festival offers to start building your look.</p>
      </div>`;
    foot.innerHTML = "";
    return;
  }

  const remaining = Math.max(0, STORE_CONFIG.freeShippingThreshold - totals.discountedSubtotal);
  const progress = Math.min(100, (totals.discountedSubtotal / STORE_CONFIG.freeShippingThreshold) * 100);

  body.innerHTML = `
    <div class="shipping-meter">
      <p>${remaining === 0
        ? "🎉 You unlocked <strong>free standard shipping</strong>!"
        : `Add <strong>${formatCurrency(remaining)}</strong> more for free standard shipping`}</p>
      <div class="meter-track"><i style="width:${progress}%"></i></div>
    </div>
    <ul class="cart-list">
      ${items.map(item => `
        <li class="cart-item">
          <div class="cart-thumb">${renderGarmentSvg(item.silhouette, item.colorHex)}</div>
          <div class="cart-item-info">
            <strong>${escapeHtml(item.name)}</strong>
            <small class="muted">${escapeHtml(item.colorName)} · Size ${escapeHtml(item.size)}</small>
            <div class="cart-item-bottom">
              <div class="qty-stepper sm">
                <button type="button" data-cart-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-cart-inc="${escapeHtml(item.key)}" aria-label="Increase quantity">＋</button>
              </div>
              <strong>${formatCurrency(item.price * item.quantity)}</strong>
            </div>
          </div>
          <button class="icon-btn remove-btn" type="button" data-cart-remove="${escapeHtml(item.key)}" aria-label="Remove item">×</button>
        </li>
      `).join("")}
    </ul>`;

  foot.innerHTML = `
    <form id="promoForm" class="promo-form" novalidate>
      <input id="promoInput" placeholder="Promo code (e.g. WELCOME15)" value="${appliedPromo ? escapeHtml(appliedPromo.code) : ""}" aria-label="Promo code">
      ${appliedPromo
        ? `<button class="btn btn-outline btn-sm" type="button" id="removePromoBtn">Remove</button>`
        : `<button class="btn btn-outline btn-sm" type="submit">Apply</button>`}
    </form>
    <p id="promoFeedback" class="promo-feedback hidden"></p>
    <div class="summary-lines">
      <div><span>Subtotal</span><span>${formatCurrency(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div class="discount-line"><span>Discount (${escapeHtml(appliedPromo.code)})</span><span>−${formatCurrency(totals.discount)}</span></div>` : ""}
      <div><span>Estimated shipping</span><span>${totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</span></div>
      <div><span>Estimated tax</span><span>${formatCurrency(totals.tax)}</span></div>
      <div class="total-line"><strong>Total</strong><strong>${formatCurrency(totals.total)}</strong></div>
    </div>
    <button id="proceedCheckoutBtn" class="btn btn-accent btn-block" type="button">Proceed to Checkout</button>`;

  body.onclick = event => {
    const dec = event.target.closest("button[data-cart-dec]");
    const inc = event.target.closest("button[data-cart-inc]");
    const rem = event.target.closest("button[data-cart-remove]");
    if (dec) {
      const target = items.find(i => i.key === dec.dataset.cartDec);
      if (target) onUpdateQty(target.key, target.quantity - 1);
    } else if (inc) {
      const target = items.find(i => i.key === inc.dataset.cartInc);
      if (target) onUpdateQty(target.key, target.quantity + 1);
    } else if (rem) {
      onRemove(rem.dataset.cartRemove);
    }
  };

  const removePromoBtn = document.getElementById("removePromoBtn");
  if (removePromoBtn) {
    removePromoBtn.addEventListener("click", () => {
      onClearPromo();
      showToast("Promo code removed.");
    });
  }

  const promoForm = document.getElementById("promoForm");
  if (promoForm) {
    promoForm.addEventListener("submit", event => {
      event.preventDefault();
      const input = document.getElementById("promoInput");
      const feedback = document.getElementById("promoFeedback");
      const check = validatePromoCode(input.value, subtotal);
      if (!check.valid) {
        feedback.textContent = check.error;
        feedback.classList.remove("hidden", "is-ok");
        feedback.classList.add("is-err");
        return;
      }
      onApplyPromo(check.promo);
      showToast(`Applied ${check.promo.code} (${check.promo.label})!`, "success");
    });
  }

  document.getElementById("proceedCheckoutBtn")?.addEventListener("click", onCheckout);
}

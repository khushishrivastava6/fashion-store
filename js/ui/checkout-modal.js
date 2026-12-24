// Multi-step checkout modal: Shipping -> Payment -> Order Confirmation.
import { SHIPPING_OPTIONS } from "../data/promotions.js";
import { STORE_CONFIG } from "../data/store-config.js";
import { calculateTotals } from "../core/promo.js";
import { getCartSubtotal } from "../core/cart.js";
import { createOrder } from "../core/orders.js";
import { escapeHtml } from "../utils/dom.js";
import { formatCurrency } from "../utils/format.js";
import { validatePaymentForm, validateShippingForm } from "../utils/validators.js";

export function openCheckoutModal({ items, appliedPromo, onOrderComplete }) {
  const modal = document.getElementById("checkoutModal");
  const body = document.getElementById("checkoutBody");
  if (!modal || !body || !items.length) return;

  let step = 1;
  let shippingData = {
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    method: "standard"
  };
  let paymentData = { method: "card", cardNumber: "", expiry: "", cvv: "", upiId: "" };
  let confirmedOrder = null;

  const close = () => modal.classList.add("hidden");

  const renderStepErrors = errors => {
    const messages = Object.values(errors);
    if (!messages.length) return "";
    return `<div class="form-error">${escapeHtml(messages[0])}</div>`;
  };

  const render = (errors = {}) => {
    const subtotal = getCartSubtotal(items);
    const totals = calculateTotals({
      subtotal,
      promo: appliedPromo,
      shippingId: shippingData.method,
      taxRate: STORE_CONFIG.taxRate
    });

    const stepBar = `
      <ol class="checkout-steps" aria-label="Checkout progress">
        <li class="${step >= 1 ? "active" : ""}">1. Shipping</li>
        <li class="${step >= 2 ? "active" : ""}">2. Payment</li>
        <li class="${step >= 3 ? "active" : ""}">3. Done</li>
      </ol>`;

    if (step === 1) {
      body.innerHTML = `
        ${stepBar}
        <form id="shippingForm" class="checkout-form" novalidate>
          <div class="form-grid-2">
            <label>Full name<input name="fullName" value="${escapeHtml(shippingData.fullName)}" placeholder="Khushi Shrivastava" required></label>
            <label>Email<input name="email" type="email" value="${escapeHtml(shippingData.email)}" placeholder="khushi@example.com" required></label>
          </div>
          <label>Street address<input name="address" value="${escapeHtml(shippingData.address)}" placeholder="221B Park Avenue" required></label>
          <div class="form-grid-2">
            <label>City<input name="city" value="${escapeHtml(shippingData.city)}" placeholder="Lucknow" required></label>
            <label>Postal code<input name="postalCode" value="${escapeHtml(shippingData.postalCode)}" placeholder="226001" required></label>
          </div>
          <fieldset class="ship-methods">
            <legend>Delivery method</legend>
            ${SHIPPING_OPTIONS.map(opt => {
              const cost = opt.freeOver !== null && totals.discountedSubtotal >= opt.freeOver ? 0 : opt.cost;
              return `
                <label class="radio-card">
                  <input type="radio" name="method" value="${opt.id}" ${shippingData.method === opt.id ? "checked" : ""}>
                  <span><strong>${escapeHtml(opt.label)}</strong><small class="muted">${escapeHtml(opt.eta)}</small></span>
                  <strong>${cost === 0 ? "Free" : formatCurrency(cost)}</strong>
                </label>`;
            }).join("")}
          </fieldset>
          ${renderStepErrors(errors)}
          <div class="checkout-foot">
            <span>Total: <strong>${formatCurrency(totals.total)}</strong></span>
            <button class="btn btn-primary" type="submit">Continue to Payment</button>
          </div>
        </form>`;

      body.querySelector("#shippingForm").addEventListener("change", event => {
        if (event.target.name === "method") {
          shippingData.method = event.target.value;
          const formEl = body.querySelector("#shippingForm");
          shippingData.fullName = formEl.fullName.value;
          shippingData.email = formEl.email.value;
          shippingData.address = formEl.address.value;
          shippingData.city = formEl.city.value;
          shippingData.postalCode = formEl.postalCode.value;
          render();
        }
      });

      body.querySelector("#shippingForm").addEventListener("submit", event => {
        event.preventDefault();
        const formEl = event.target;
        shippingData = {
          fullName: formEl.fullName.value,
          email: formEl.email.value,
          address: formEl.address.value,
          city: formEl.city.value,
          postalCode: formEl.postalCode.value,
          method: formEl.method.value
        };
        const check = validateShippingForm(shippingData);
        if (!check.valid) {
          render(check.errors);
          return;
        }
        step = 2;
        render();
      });
    } else if (step === 2) {
      body.innerHTML = `
        ${stepBar}
        <p class="demo-notice">Demo checkout only — no real payments are processed or stored.</p>
        <form id="paymentForm" class="checkout-form" novalidate>
          <fieldset class="ship-methods">
            <legend>Payment method</legend>
            <label class="radio-card">
              <input type="radio" name="payMethod" value="card" ${paymentData.method === "card" ? "checked" : ""}>
              <span><strong>Credit / Debit Card</strong><small class="muted">Demo verification</small></span>
            </label>
            <label class="radio-card">
              <input type="radio" name="payMethod" value="upi" ${paymentData.method === "upi" ? "checked" : ""}>
              <span><strong>UPI</strong><small class="muted">Instant transfer (demo)</small></span>
            </label>
            <label class="radio-card">
              <input type="radio" name="payMethod" value="cod" ${paymentData.method === "cod" ? "checked" : ""}>
              <span><strong>Cash on Delivery</strong><small class="muted">Pay when your order arrives</small></span>
            </label>
          </fieldset>
          ${paymentData.method === "card" ? `
            <label>Card number<input name="cardNumber" value="${escapeHtml(paymentData.cardNumber)}" placeholder="4242 4242 4242 4242" inputmode="numeric"></label>
            <div class="form-grid-2">
              <label>Expiry (MM/YY)<input name="expiry" value="${escapeHtml(paymentData.expiry)}" placeholder="08/29"></label>
              <label>CVV<input name="cvv" value="${escapeHtml(paymentData.cvv)}" placeholder="123" inputmode="numeric" maxlength="4"></label>
            </div>` : ""}
          ${paymentData.method === "upi" ? `
            <label>UPI ID<input name="upiId" value="${escapeHtml(paymentData.upiId)}" placeholder="khushi@upi"></label>` : ""}
          ${renderStepErrors(errors)}
          <div class="summary-lines compact">
            <div><span>Subtotal</span><span>${formatCurrency(totals.subtotal)}</span></div>
            ${totals.discount > 0 ? `<div class="discount-line"><span>Discount</span><span>−${formatCurrency(totals.discount)}</span></div>` : ""}
            <div><span>Shipping</span><span>${totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</span></div>
            <div><span>Tax</span><span>${formatCurrency(totals.tax)}</span></div>
            <div class="total-line"><strong>Order total</strong><strong>${formatCurrency(totals.total)}</strong></div>
          </div>
          <div class="checkout-foot">
            <button class="btn btn-outline" type="button" id="backToShipping">Back</button>
            <button class="btn btn-accent" type="submit">Place Order (${formatCurrency(totals.total)})</button>
          </div>
        </form>`;

      body.querySelectorAll('input[name="payMethod"]').forEach(radio => {
        radio.addEventListener("change", () => {
          paymentData.method = radio.value;
          render();
        });
      });
      body.querySelector("#backToShipping").addEventListener("click", () => {
        step = 1;
        render();
      });
      body.querySelector("#paymentForm").addEventListener("submit", event => {
        event.preventDefault();
        const formEl = event.target;
        if (paymentData.method === "card") {
          paymentData.cardNumber = formEl.cardNumber.value;
          paymentData.expiry = formEl.expiry.value;
          paymentData.cvv = formEl.cvv.value;
        } else if (paymentData.method === "upi") {
          paymentData.upiId = formEl.upiId.value;
        }
        const check = validatePaymentForm(paymentData);
        if (!check.valid) {
          render(check.errors);
          return;
        }
        confirmedOrder = createOrder({
          items,
          shipping: shippingData,
          paymentMethod: paymentData.method,
          totals,
          promoCode: appliedPromo ? appliedPromo.code : null
        });
        onOrderComplete(confirmedOrder);
        step = 3;
        render();
      });
    } else if (step === 3 && confirmedOrder) {
      body.innerHTML = `
        ${stepBar}
        <div class="order-success">
          <div class="success-circle" aria-hidden="true">✓</div>
          <h3>Order confirmed!</h3>
          <p class="muted">Thank you, <strong>${escapeHtml(confirmedOrder.shipping.fullName)}</strong>. A confirmation summary has been saved to your recent orders.</p>
          <div class="order-pill">Order ID: <strong>${escapeHtml(confirmedOrder.id)}</strong></div>
          <div class="summary-lines compact">
            <div><span>Items</span><span>${confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)}</span></div>
            <div><span>Delivery to</span><span>${escapeHtml(confirmedOrder.shipping.city)}</span></div>
            <div class="total-line"><strong>Total paid</strong><strong>${formatCurrency(confirmedOrder.totals.total)}</strong></div>
          </div>
          <button class="btn btn-primary" type="button" id="doneCheckoutBtn">Continue Shopping</button>
        </div>`;
      body.querySelector("#doneCheckoutBtn").addEventListener("click", close);
    }
  };

  render();
  modal.classList.remove("hidden");
  document.getElementById("closeCheckout").onclick = close;
  modal.onclick = event => {
    if (event.target === modal) close();
  };
}

// Quick-view product modal with live garment color preview, size picker, and reviews.
import { renderGarmentSvg } from "./artwork.js";
import { escapeHtml } from "../utils/dom.js";
import { formatCurrency, formatDateShort, formatStars, getDiscountPercent } from "../utils/format.js";
import { validateReview } from "../utils/validators.js";
import { showToast } from "./toast.js";

export function openQuickView({
  product,
  initialColorIdx = 0,
  reviews,
  onAddToCart,
  onToggleWishlist,
  isSaved,
  onAddReview,
  onOpenSizeGuide,
  triggerEl
}) {
  const modal = document.getElementById("quickViewModal");
  const body = document.getElementById("quickViewBody");
  if (!modal || !body || !product) return;

  let selectedColorIdx = initialColorIdx;
  let selectedSize = product.sizes.includes("M") ? "M" : product.sizes[0];
  let quantity = 1;
  let saved = isSaved;
  const lastFocus = triggerEl || document.activeElement;

  const closeModal = () => {
    modal.classList.add("hidden");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  const render = () => {
    const color = product.colors[selectedColorIdx] || product.colors[0];
    const discount = getDiscountPercent(product.price, product.compareAtPrice);
    const productReviews = reviews || [];

    body.innerHTML = `
      <div class="qv-grid">
        <div class="qv-media">
          ${renderGarmentSvg(product.silhouette, color.hex, "qv-svg")}
          <span class="qv-color-label">${escapeHtml(color.name)}</span>
        </div>
        <div class="qv-info">
          <p class="eyebrow">${escapeHtml(product.category)} · ${escapeHtml(product.material)}</p>
          <h2 id="quickViewTitle">${escapeHtml(product.name)}</h2>
          <div class="product-meta">
            <span class="stars">${formatStars(product.rating)}</span>
            <small class="muted">${product.rating} · ${product.reviewCount + Math.max(0, productReviews.length)} reviews</small>
          </div>
          <div class="price-row qv-price">
            <strong>${formatCurrency(product.price)}</strong>
            ${product.compareAtPrice ? `<s class="compare-price">${formatCurrency(product.compareAtPrice)}</s>` : ""}
            ${discount > 0 ? `<span class="tag tag-sale">Save ${discount}%</span>` : ""}
          </div>
          <p class="qv-desc">${escapeHtml(product.description)}</p>

          <div class="qv-group">
            <span class="qv-label">Color: <strong>${escapeHtml(color.name)}</strong></span>
            <div class="swatch-row">
              ${product.colors.map((c, idx) => `
                <button class="swatch-dot lg ${idx === selectedColorIdx ? "active" : ""}" type="button"
                        style="background:${escapeHtml(c.hex)}" data-qv-color="${idx}" aria-label="${escapeHtml(c.name)}"></button>
              `).join("")}
            </div>
          </div>

          <div class="qv-group">
            <div class="qv-label-row">
              <span class="qv-label">Size: <strong>${escapeHtml(selectedSize)}</strong></span>
              <button class="link-btn" type="button" id="qvSizeGuideBtn">Size guide</button>
            </div>
            <div class="size-row">
              ${product.sizes.map(size => `
                <button class="size-btn ${size === selectedSize ? "active" : ""}" type="button" data-qv-size="${escapeHtml(size)}">
                  ${escapeHtml(size)}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="qv-actions">
            <div class="qty-stepper">
              <button type="button" id="qvQtyMinus" aria-label="Decrease quantity">−</button>
              <span id="qvQtyVal">${quantity}</span>
              <button type="button" id="qvQtyPlus" aria-label="Increase quantity">＋</button>
            </div>
            <button type="button" class="btn btn-primary qv-add-btn" id="qvAddBtn">Add to Bag</button>
            <button type="button" class="icon-btn wish-btn-inline ${saved ? "is-saved" : ""}" id="qvWishBtn"
                    aria-label="${saved ? "Remove from wishlist" : "Add to wishlist"}">${saved ? "♥" : "♡"}</button>
          </div>
        </div>
      </div>

      <section class="qv-reviews">
        <h3>Customer Reviews</h3>
        <div class="reviews-list">
          ${productReviews.length
            ? productReviews.map(r => `
                <article class="review-item">
                  <div class="review-head">
                    <strong>${escapeHtml(r.author)}</strong>
                    <span class="stars">${formatStars(r.rating)}</span>
                    <small class="muted">${escapeHtml(formatDateShort(r.date))}</small>
                  </div>
                  <p>${escapeHtml(r.comment)}</p>
                </article>
              `).join("")
            : `<p class="muted">No reviews yet. Be the first to share your thoughts!</p>`}
        </div>
        <form id="reviewForm" class="review-form" novalidate>
          <h4>Write a review</h4>
          <div class="form-grid-2">
            <input id="revAuthor" placeholder="Your name" maxlength="40" required>
            <select id="revRating" aria-label="Rating">
              <option value="5">★★★★★ (5)</option>
              <option value="4">★★★★☆ (4)</option>
              <option value="3">★★★☆☆ (3)</option>
              <option value="2">★★☆☆☆ (2)</option>
              <option value="1">★☆☆☆☆ (1)</option>
            </select>
          </div>
          <textarea id="revComment" rows="2" maxlength="280" placeholder="Share fit, fabric, and style feedback…"></textarea>
          <p id="revError" class="form-error hidden"></p>
          <button class="btn btn-outline btn-sm" type="submit">Post review</button>
        </form>
      </section>
    `;

    body.querySelectorAll("button[data-qv-color]").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedColorIdx = Number(btn.dataset.qvColor);
        render();
      });
    });
    body.querySelectorAll("button[data-qv-size]").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.qvSize;
        render();
      });
    });
    body.querySelector("#qvQtyMinus").addEventListener("click", () => {
      quantity = Math.max(1, quantity - 1);
      body.querySelector("#qvQtyVal").textContent = quantity;
    });
    body.querySelector("#qvQtyPlus").addEventListener("click", () => {
      quantity = Math.min(20, quantity + 1);
      body.querySelector("#qvQtyVal").textContent = quantity;
    });
    body.querySelector("#qvSizeGuideBtn").addEventListener("click", onOpenSizeGuide);
    body.querySelector("#qvAddBtn").addEventListener("click", () => {
      onAddToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        size: selectedSize,
        colorName: color.name,
        colorHex: color.hex,
        silhouette: product.silhouette,
        quantity
      });
      closeModal();
    });
    body.querySelector("#qvWishBtn").addEventListener("click", () => {
      saved = !saved;
      onToggleWishlist(product.id);
      render();
    });
    body.querySelector("#reviewForm").addEventListener("submit", event => {
      event.preventDefault();
      const payload = {
        author: body.querySelector("#revAuthor").value.trim(),
        rating: Number(body.querySelector("#revRating").value),
        comment: body.querySelector("#revComment").value.trim(),
        date: new Date().toISOString().slice(0, 10)
      };
      const result = validateReview(payload);
      const errEl = body.querySelector("#revError");
      if (!result.valid) {
        errEl.textContent = Object.values(result.errors)[0];
        errEl.classList.remove("hidden");
        return;
      }
      reviews = [payload, ...(reviews || [])];
      onAddReview(product.id, payload);
      showToast("Thanks for your review!", "success");
      render();
    });
  };

  render();
  modal.classList.remove("hidden");
  document.getElementById("closeQuickView")?.focus();

  document.getElementById("closeQuickView").onclick = closeModal;
  modal.onclick = event => {
    if (event.target === modal) closeModal();
  };
}

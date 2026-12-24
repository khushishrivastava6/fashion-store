// Slide-over wishlist drawer with remove and move-to-bag actions.
import { findProductById } from "../data/catalog.js";
import { renderGarmentSvg } from "./artwork.js";
import { escapeHtml } from "../utils/dom.js";
import { formatCurrency } from "../utils/format.js";

export function renderWishlistDrawer({ wishlistIds, onRemove, onMoveToCart }) {
  const body = document.getElementById("wishlistDrawerBody");
  if (!body) return;

  const products = wishlistIds.map(findProductById).filter(Boolean);
  if (!products.length) {
    body.innerHTML = `
      <div class="drawer-empty">
        <span class="drawer-empty-icon" aria-hidden="true">♡</span>
        <strong>No saved styles yet</strong>
        <p class="muted">Tap the heart on any piece to keep track of favorites for later.</p>
      </div>`;
    return;
  }

  body.innerHTML = `
    <ul class="cart-list">
      ${products.map(product => {
        const color = product.colors[0];
        const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0];
        return `
          <li class="cart-item">
            <div class="cart-thumb">${renderGarmentSvg(product.silhouette, color.hex)}</div>
            <div class="cart-item-info">
              <strong>${escapeHtml(product.name)}</strong>
              <small class="muted">${formatCurrency(product.price)} · ${escapeHtml(color.name)}</small>
              <div class="cart-item-bottom">
                <button class="btn btn-primary btn-sm" type="button" data-wish-move="${escapeHtml(product.id)}" data-size="${escapeHtml(defaultSize)}">Move to Bag</button>
              </div>
            </div>
            <button class="icon-btn remove-btn" type="button" data-wish-remove="${escapeHtml(product.id)}" aria-label="Remove from wishlist">×</button>
          </li>`;
      }).join("")}
    </ul>`;

  body.onclick = event => {
    const moveBtn = event.target.closest("button[data-wish-move]");
    const remBtn = event.target.closest("button[data-wish-remove]");
    if (moveBtn) onMoveToCart(moveBtn.dataset.wishMove, moveBtn.dataset.size);
    else if (remBtn) onRemove(remBtn.dataset.wishRemove);
  };
}

// Editorial lookbook gallery with shop-the-look bundle action.
import { LOOKBOOK_ITEMS } from "../data/editorial.js";
import { renderGarmentSvg } from "./artwork.js";
import { escapeHtml } from "../utils/dom.js";

export function renderLookbook(onShopLook) {
  const grid = document.getElementById("lookbookGrid");
  if (!grid) return;

  grid.innerHTML = LOOKBOOK_ITEMS.map(look => `
    <article class="look-card">
      <div class="look-art" style="background:linear-gradient(145deg, var(--surface-soft), ${escapeHtml(look.accent)}22)">
        <span class="tag look-season">${escapeHtml(look.season)}</span>
        ${renderGarmentSvg(look.silhouette, look.accent)}
      </div>
      <div class="look-body">
        <h3>${escapeHtml(look.title)}</h3>
        <p class="muted">${escapeHtml(look.caption)}</p>
        <button class="btn btn-outline btn-sm" type="button" data-look="${escapeHtml(look.id)}">
          Shop the look (${look.productIds.length} items)
        </button>
      </div>
    </article>
  `).join("");

  grid.addEventListener("click", event => {
    const btn = event.target.closest("button[data-look]");
    if (!btn) return;
    const look = LOOKBOOK_ITEMS.find(item => item.id === btn.dataset.look);
    if (look) onShopLook(look);
  });
}

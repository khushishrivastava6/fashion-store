// Benefits of FASHION STORE section renderer.
import { STORE_BENEFITS } from "../data/categories.js";
import { escapeHtml } from "../utils/dom.js";

export function renderBenefitsSection() {
  const grid = document.getElementById("benefitsGrid");
  if (!grid) return;

  grid.innerHTML = STORE_BENEFITS.map(item => `
    <article class="benefit-card">
      <span class="benefit-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join("");
}

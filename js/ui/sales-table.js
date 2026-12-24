// Upcoming Sales semantic HTML table with strikethrough original discounts and promo copy.
import { UPCOMING_SALES } from "../data/sales.js";
import { escapeHtml } from "../utils/dom.js";
import { showToast } from "./toast.js";

export function renderSalesTable(onApplyCode) {
  const tbody = document.getElementById("salesTableBody");
  if (!tbody) return;

  tbody.innerHTML = UPCOMING_SALES.map(sale => `
    <tr>
      <td><strong>${escapeHtml(sale.festival)}</strong><small class="table-sub">${escapeHtml(sale.highlight)}</small></td>
      <td>
        <span class="discount-cell">
          <s class="strike-text">${escapeHtml(sale.originalLabel)}</s>
          <strong class="sale-highlight">${escapeHtml(sale.saleLabel)} OFF</strong>
        </span>
      </td>
      <td>${escapeHtml(sale.startingDate)}</td>
      <td>${escapeHtml(sale.endingDate)}</td>
      <td>
        <button class="code-chip" type="button" data-code="${escapeHtml(sale.code)}" title="Copy promo code">
          ${escapeHtml(sale.code)}
        </button>
      </td>
    </tr>
  `).join("");

  tbody.addEventListener("click", event => {
    const chip = event.target.closest("button[data-code]");
    if (!chip) return;
    const code = chip.dataset.code;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Copied sale code ${code}!`, "success");
    if (typeof onApplyCode === "function") onApplyCode(code);
  });
}

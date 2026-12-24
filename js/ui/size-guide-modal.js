// Interactive size guide modal with cm / inches unit toggle.
import { SIZE_GUIDE_CM, SIZE_GUIDE_IN } from "../data/editorial.js";
import { escapeHtml } from "../utils/dom.js";

export function openSizeGuide() {
  const modal = document.getElementById("sizeGuideModal");
  const tbody = document.getElementById("sizeGuideBody");
  const cmBtn = document.getElementById("unitCmBtn");
  const inBtn = document.getElementById("unitInBtn");
  if (!modal || !tbody) return;

  const renderRows = unit => {
    const rows = unit === "in" ? SIZE_GUIDE_IN : SIZE_GUIDE_CM;
    cmBtn?.classList.toggle("active", unit === "cm");
    inBtn?.classList.toggle("active", unit === "in");
    tbody.innerHTML = rows.map(row => `
      <tr>
        <td><strong>${escapeHtml(row.size)}</strong></td>
        <td>${escapeHtml(row.chest)}</td>
        <td>${escapeHtml(row.waist)}</td>
        <td>${escapeHtml(row.hips)}</td>
      </tr>
    `).join("");
  };

  renderRows("cm");
  modal.classList.remove("hidden");

  if (cmBtn) cmBtn.onclick = () => renderRows("cm");
  if (inBtn) inBtn.onclick = () => renderRows("in");
  document.getElementById("closeSizeGuide").onclick = () => modal.classList.add("hidden");
  modal.onclick = event => {
    if (event.target === modal) modal.classList.add("hidden");
  };
}

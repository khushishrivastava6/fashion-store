// Accessible FAQ accordion renderer.
import { FAQ_ITEMS } from "../data/editorial.js";
import { escapeHtml } from "../utils/dom.js";

export function renderFaqSection() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.innerHTML = FAQ_ITEMS.map((item, idx) => `
    <div class="faq-item">
      <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="faq-panel-${idx}">
        <span>${escapeHtml(item.q)}</span>
        <span class="faq-icon" aria-hidden="true">＋</span>
      </button>
      <div class="faq-panel hidden" id="faq-panel-${idx}">
        <p>${escapeHtml(item.a)}</p>
      </div>
    </div>
  `).join("");

  list.addEventListener("click", event => {
    const trigger = event.target.closest(".faq-trigger");
    if (!trigger) return;
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    trigger.setAttribute("aria-expanded", String(!expanded));
    trigger.querySelector(".faq-icon").textContent = expanded ? "＋" : "−";
    panel?.classList.toggle("hidden", expanded);
  });
}

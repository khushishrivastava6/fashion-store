// Announcement bar rotation, sticky header badges, and mobile navigation drawer.
import { STORE_CONFIG } from "../data/store-config.js";
import { escapeHtml } from "../utils/dom.js";

export function initHeader({ onOpenCart, onOpenWishlist, onOpenOrders }) {
  const navList = document.getElementById("desktopNav");
  const mobileNavList = document.getElementById("mobileNavLinks");
  const linkMarkup = STORE_CONFIG.navLinks
    .map(link => `<li><a href="${escapeHtml(link.href)}" class="nav-link">${escapeHtml(link.label)}</a></li>`)
    .join("");
  if (navList) navList.innerHTML = linkMarkup;
  if (mobileNavList) mobileNavList.innerHTML = linkMarkup;

  // Announcement ticker
  const ticker = document.getElementById("announcementText");
  if (ticker && STORE_CONFIG.announcements.length) {
    let idx = 0;
    ticker.textContent = STORE_CONFIG.announcements[0];
    setInterval(() => {
      idx = (idx + 1) % STORE_CONFIG.announcements.length;
      ticker.textContent = STORE_CONFIG.announcements[idx];
    }, 4500);
  }

  // Mobile drawer toggle
  const menuBtn = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileNavDrawer");
  const closeMobileBtn = document.getElementById("closeMobileNav");

  const setMenuOpen = open => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("hidden", !open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
  };

  if (menuBtn) menuBtn.addEventListener("click", () => setMenuOpen(true));
  if (closeMobileBtn) closeMobileBtn.addEventListener("click", () => setMenuOpen(false));
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", event => {
      if (event.target === mobileDrawer || event.target.closest("a")) {
        setMenuOpen(false);
      }
    });
  }

  document.getElementById("openCartBtn")?.addEventListener("click", onOpenCart);
  document.getElementById("openWishlistBtn")?.addEventListener("click", onOpenWishlist);
  document.getElementById("openOrdersBtn")?.addEventListener("click", onOpenOrders);
}

export function updateHeaderBadges({ cartCount, wishlistCount, ordersCount }) {
  const cartBadge = document.getElementById("cartBadge");
  const wishBadge = document.getElementById("wishlistBadge");
  const ordersBadge = document.getElementById("ordersBadge");
  if (cartBadge) {
    cartBadge.textContent = cartCount;
    cartBadge.classList.toggle("hidden", cartCount === 0);
  }
  if (wishBadge) {
    wishBadge.textContent = wishlistCount;
    wishBadge.classList.toggle("hidden", wishlistCount === 0);
  }
  if (ordersBadge) {
    ordersBadge.textContent = ordersCount;
    ordersBadge.classList.toggle("hidden", ordersCount === 0);
  }
}

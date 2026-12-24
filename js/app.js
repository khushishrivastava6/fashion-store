// Application bootstrap wiring state, persistence, filters, drawers, and modals.
import { PRODUCTS, findProductById } from "./data/catalog.js";
import { SEED_REVIEWS } from "./data/editorial.js";
import { createStore } from "./core/state.js";
import { addToCart, getCartItemCount, removeFromCart, updateCartQuantity } from "./core/cart.js";
import { toggleWishlist, isWishlisted } from "./core/wishlist.js";
import { collectSizes, filterProducts } from "./core/catalog-filter.js";
import { sortProducts } from "./core/catalog-sort.js";
import { loadOrders, saveOrder } from "./core/orders.js";
import { readStorage, writeStorage } from "./utils/storage.js";
import { debounce } from "./utils/dom.js";
import { initTheme } from "./ui/theme.js";
import { initHeader, updateHeaderBadges } from "./ui/header.js";
import { renderFashionOptions } from "./ui/options-section.js";
import { renderSalesTable } from "./ui/sales-table.js";
import { renderBenefitsSection } from "./ui/benefits-section.js";
import { renderCategoryPills, renderActiveChips, renderProductGrid } from "./ui/catalog-section.js";
import { openQuickView } from "./ui/quickview-modal.js";
import { openSizeGuide } from "./ui/size-guide-modal.js";
import { renderCartDrawer } from "./ui/cart-drawer.js";
import { renderWishlistDrawer } from "./ui/wishlist-drawer.js";
import { renderOrdersDrawer } from "./ui/orders-drawer.js";
import { openCheckoutModal } from "./ui/checkout-modal.js";
import { renderLookbook } from "./ui/lookbook-section.js";
import { renderFaqSection } from "./ui/faq-section.js";
import { initNewsletter } from "./ui/newsletter.js";
import { initShortcuts } from "./ui/shortcuts.js";
import { showToast } from "./ui/toast.js";

const CART_KEY = "fashionstore.cart";
const WISH_KEY = "fashionstore.wishlist";
const REVIEWS_KEY = "fashionstore.reviews";

const DEFAULT_FILTERS = {
  category: "all",
  query: "",
  maxPrice: 150,
  size: "",
  saleOnly: false,
  newOnly: false,
  sort: "featured"
};

const store = createStore({
  cart: readStorage(CART_KEY, []),
  wishlist: readStorage(WISH_KEY, []),
  orders: loadOrders(),
  reviews: readStorage(REVIEWS_KEY, SEED_REVIEWS),
  appliedPromo: null,
  selectedColors: {},
  filters: { ...DEFAULT_FILTERS },
  visibleCount: 8
});

function setOverlayVisible(id, visible) {
  document.getElementById(id)?.classList.toggle("hidden", !visible);
}

function closeAllOverlays() {
  ["cartDrawer", "wishlistDrawer", "ordersDrawer", "quickViewModal", "sizeGuideModal", "checkoutModal", "mobileNavDrawer"]
    .forEach(id => setOverlayVisible(id, false));
}

function syncUI(state) {
  updateHeaderBadges({
    cartCount: getCartItemCount(state.cart),
    wishlistCount: state.wishlist.length,
    ordersCount: state.orders.length
  });

  renderCategoryPills(state.filters.category, category => {
    store.setState(prev => ({
      filters: { ...prev.filters, category },
      visibleCount: 8
    }));
  });

  const filtered = sortProducts(filterProducts(PRODUCTS, state.filters), state.filters.sort);

  renderActiveChips(
    state.filters,
    key => {
      store.setState(prev => ({
        filters: {
          ...prev.filters,
          [key]: DEFAULT_FILTERS[key]
        }
      }));
      syncFilterInputs();
    },
    () => {
      store.setState({ filters: { ...DEFAULT_FILTERS }, visibleCount: 8 });
      syncFilterInputs();
    }
  );

  renderProductGrid({
    products: filtered,
    visibleCount: state.visibleCount,
    wishlistIds: state.wishlist,
    selectedColors: state.selectedColors,
    onColorSelect: (productId, idx) => {
      store.setState(prev => ({
        selectedColors: { ...prev.selectedColors, [productId]: idx }
      }));
    },
    onToggleWishlist: handleToggleWishlist,
    onQuickAdd: (productId, size) => {
      const product = findProductById(productId);
      if (!product) return;
      const colorIdx = state.selectedColors[productId] || 0;
      const color = product.colors[colorIdx] || product.colors[0];
      handleAddToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        size,
        colorName: color.name,
        colorHex: color.hex,
        silhouette: product.silhouette,
        quantity: 1
      });
    },
    onQuickView: (productId, triggerEl) => {
      const product = findProductById(productId);
      if (!product) return;
      const current = store.getState();
      openQuickView({
        product,
        initialColorIdx: current.selectedColors[productId] || 0,
        reviews: current.reviews[productId] || [],
        isSaved: isWishlisted(current.wishlist, productId),
        onAddToCart: handleAddToCart,
        onToggleWishlist: handleToggleWishlist,
        onAddReview: (id, review) => {
          const prev = store.getState().reviews;
          const updated = { ...prev, [id]: [review, ...(prev[id] || [])] };
          writeStorage(REVIEWS_KEY, updated);
          store.setState({ reviews: updated });
        },
        onOpenSizeGuide: openSizeGuide,
        triggerEl
      });
    },
    onLoadMore: () => store.setState(prev => ({ visibleCount: prev.visibleCount + 4 }))
  });

  renderCartDrawer({
    items: state.cart,
    appliedPromo: state.appliedPromo,
    onUpdateQty: (key, qty) => {
      const next = updateCartQuantity(store.getState().cart, key, qty);
      writeStorage(CART_KEY, next);
      store.setState({ cart: next });
    },
    onRemove: key => {
      const next = removeFromCart(store.getState().cart, key);
      writeStorage(CART_KEY, next);
      store.setState({ cart: next, appliedPromo: next.length ? store.getState().appliedPromo : null });
      showToast("Item removed from bag.");
    },
    onApplyPromo: promo => store.setState({ appliedPromo: promo }),
    onClearPromo: () => store.setState({ appliedPromo: null }),
    onCheckout: () => {
      setOverlayVisible("cartDrawer", false);
      const curr = store.getState();
      openCheckoutModal({
        items: curr.cart,
        appliedPromo: curr.appliedPromo,
        onOrderComplete: order => {
          const updatedOrders = saveOrder(order);
          writeStorage(CART_KEY, []);
          store.setState({ cart: [], appliedPromo: null, orders: updatedOrders });
          showToast(`Order ${order.id} confirmed!`, "success", 4200);
        }
      });
    }
  });

  renderWishlistDrawer({
    wishlistIds: state.wishlist,
    onRemove: handleToggleWishlist,
    onMoveToCart: (productId, size) => {
      const product = findProductById(productId);
      if (!product) return;
      const color = product.colors[0];
      handleAddToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        size,
        colorName: color.name,
        colorHex: color.hex,
        silhouette: product.silhouette,
        quantity: 1
      });
      handleToggleWishlist(productId);
    }
  });

  renderOrdersDrawer(state.orders);
}

function handleAddToCart(payload) {
  const next = addToCart(store.getState().cart, payload);
  writeStorage(CART_KEY, next);
  store.setState({ cart: next });
  showToast(`Added ${payload.name} (${payload.size}) to your bag.`, "success");
}

function handleToggleWishlist(productId) {
  const prev = store.getState().wishlist;
  const savedNow = !prev.includes(productId);
  const next = toggleWishlist(prev, productId);
  writeStorage(WISH_KEY, next);
  store.setState({ wishlist: next });
  showToast(savedNow ? "Saved to your wishlist." : "Removed from wishlist.");
}

function syncFilterInputs() {
  const f = store.getState().filters;
  const search = document.getElementById("searchInput");
  const range = document.getElementById("priceRange");
  const rangeVal = document.getElementById("priceRangeVal");
  const sizeSelect = document.getElementById("sizeFilter");
  const saleCheck = document.getElementById("saleOnlyCheck");
  const newCheck = document.getElementById("newOnlyCheck");
  const sortSelect = document.getElementById("sortSelect");

  if (search) search.value = f.query;
  if (range) range.value = String(f.maxPrice);
  if (rangeVal) rangeVal.textContent = `$${f.maxPrice}`;
  if (sizeSelect) sizeSelect.value = f.size;
  if (saleCheck) saleCheck.checked = f.saleOnly;
  if (newCheck) newCheck.checked = f.newOnly;
  if (sortSelect) sortSelect.value = f.sort;
}

function bindFilterControls() {
  const sizeFilter = document.getElementById("sizeFilter");
  if (sizeFilter) {
    sizeFilter.innerHTML =
      `<option value="">All sizes</option>` +
      collectSizes(PRODUCTS).map(size => `<option value="${size}">${size}</option>`).join("");
    sizeFilter.addEventListener("change", () => {
      store.setState(prev => ({ filters: { ...prev.filters, size: sizeFilter.value } }));
    });
  }

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    const onSearch = debounce(() => {
      store.setState(prev => ({ filters: { ...prev.filters, query: searchInput.value.trim() } }));
    }, 140);
    searchInput.addEventListener("input", onSearch);
  }

  const priceRange = document.getElementById("priceRange");
  const priceRangeVal = document.getElementById("priceRangeVal");
  if (priceRange) {
    priceRange.addEventListener("input", () => {
      const value = Number(priceRange.value);
      if (priceRangeVal) priceRangeVal.textContent = `$${value}`;
      store.setState(prev => ({ filters: { ...prev.filters, maxPrice: value } }));
    });
  }

  document.getElementById("saleOnlyCheck")?.addEventListener("change", event => {
    store.setState(prev => ({ filters: { ...prev.filters, saleOnly: event.target.checked } }));
  });
  document.getElementById("newOnlyCheck")?.addEventListener("change", event => {
    store.setState(prev => ({ filters: { ...prev.filters, newOnly: event.target.checked } }));
  });
  document.getElementById("sortSelect")?.addEventListener("change", event => {
    store.setState(prev => ({ filters: { ...prev.filters, sort: event.target.value } }));
  });

  const toggleBtn = document.getElementById("toggleFiltersBtn");
  const panel = document.getElementById("filterPanel");
  toggleBtn?.addEventListener("click", () => {
    const hidden = panel.classList.toggle("hidden");
    toggleBtn.setAttribute("aria-expanded", String(!hidden));
  });
}

function bindDrawers() {
  const bindings = [
    ["cartDrawer", "closeCartDrawer"],
    ["wishlistDrawer", "closeWishlistDrawer"],
    ["ordersDrawer", "closeOrdersDrawer"]
  ];
  bindings.forEach(([drawerId, closeId]) => {
    const drawer = document.getElementById(drawerId);
    document.getElementById(closeId)?.addEventListener("click", () => setOverlayVisible(drawerId, false));
    drawer?.addEventListener("click", event => {
      if (event.target === drawer) setOverlayVisible(drawerId, false);
    });
  });
}

// Initialize app
initTheme();
initHeader({
  onOpenCart: () => setOverlayVisible("cartDrawer", true),
  onOpenWishlist: () => setOverlayVisible("wishlistDrawer", true),
  onOpenOrders: () => setOverlayVisible("ordersDrawer", true)
});
renderFashionOptions(category => {
  store.setState(prev => ({ filters: { ...prev.filters, category }, visibleCount: 8 }));
});
renderSalesTable();
renderBenefitsSection();
renderLookbook(look => {
  look.productIds.forEach(id => {
    const p = findProductById(id);
    if (!p) return;
    const c = p.colors[0];
    const size = p.sizes.includes("M") ? "M" : p.sizes[0];
    const next = addToCart(store.getState().cart, {
      productId: p.id,
      name: p.name,
      price: p.price,
      size,
      colorName: c.name,
      colorHex: c.hex,
      silhouette: p.silhouette,
      quantity: 1
    });
    writeStorage(CART_KEY, next);
    store.setState({ cart: next });
  });
  showToast(`Added “${look.title}” (${look.productIds.length} items) to your bag!`, "success");
  setOverlayVisible("cartDrawer", true);
});
renderFaqSection();
initNewsletter();
bindFilterControls();
bindDrawers();
document.getElementById("footerSizeGuideBtn")?.addEventListener("click", openSizeGuide);
initShortcuts({
  onEscape: closeAllOverlays,
  onFocusSearch: () => document.getElementById("searchInput")?.focus(),
  onOpenCart: () => setOverlayVisible("cartDrawer", true),
  onOpenWishlist: () => setOverlayVisible("wishlistDrawer", true)
});

store.subscribe(syncUI);
syncUI(store.getState());

// Global keyboard shortcuts for fast storefront navigation.
export function initShortcuts({ onEscape, onFocusSearch, onOpenCart, onOpenWishlist }) {
  document.addEventListener("keydown", event => {
    const target = event.target;
    const isTyping =
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable);

    if (event.key === "Escape") {
      onEscape();
      return;
    }

    if (isTyping || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    if (event.key === "/") {
      event.preventDefault();
      onFocusSearch();
    } else if (event.key.toLowerCase() === "c") {
      onOpenCart();
    } else if (event.key.toLowerCase() === "w") {
      onOpenWishlist();
    }
  });
}

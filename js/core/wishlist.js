// Wishlist state helpers.
export function toggleWishlist(wishlistIds, productId) {
  if (wishlistIds.includes(productId)) {
    return wishlistIds.filter(id => id !== productId);
  }
  return [...wishlistIds, productId];
}

export function isWishlisted(wishlistIds, productId) {
  return wishlistIds.includes(productId);
}

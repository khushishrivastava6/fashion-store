// Product sorting strategies.
export function sortProducts(products, sortKey = "featured") {
  const copy = [...products];
  switch (sortKey) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "newest":
      return copy.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    case "featured":
    default:
      return copy.sort((a, b) => b.popularity - a.popularity);
  }
}

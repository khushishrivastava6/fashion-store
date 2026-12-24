// Multi-criteria catalog filtering helpers.
export function filterProducts(products, filters = {}) {
  const query = String(filters.query ?? "").trim().toLowerCase();
  const category = filters.category && filters.category !== "all" ? filters.category : null;
  const maxPrice = Number.isFinite(Number(filters.maxPrice)) ? Number(filters.maxPrice) : null;
  const size = filters.size || null;
  const saleOnly = Boolean(filters.saleOnly);
  const newOnly = Boolean(filters.newOnly);

  return products.filter(product => {
    if (category && product.category !== category) {
      return false;
    }
    if (maxPrice !== null && product.price > maxPrice) {
      return false;
    }
    if (size && !product.sizes.includes(size)) {
      return false;
    }
    if (saleOnly && !(product.compareAtPrice && product.compareAtPrice > product.price)) {
      return false;
    }
    if (newOnly && !product.isNew) {
      return false;
    }
    if (query) {
      const haystack = `${product.name} ${product.category} ${product.description} ${product.material}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function collectSizes(products) {
  const preferredOrder = ["XS", "S", "M", "L", "XL", "6", "7", "8", "9", "10", "11", "50ml", "100ml", "ONE SIZE"];
  const unique = new Set();
  products.forEach(product => product.sizes.forEach(s => unique.add(s)));
  return [...unique].sort((a, b) => {
    const ia = preferredOrder.indexOf(a);
    const ib = preferredOrder.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

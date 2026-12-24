// Combined catalog export.
import { TOPS_PRODUCTS } from "./products-tops.js";
import { BOTTOMS_AND_OUTER_PRODUCTS } from "./products-bottoms.js";
import { ACCESSORIES_PRODUCTS } from "./products-accessories.js";

export const PRODUCTS = [
  ...TOPS_PRODUCTS,
  ...BOTTOMS_AND_OUTER_PRODUCTS,
  ...ACCESSORIES_PRODUCTS
];

export function findProductById(productId) {
  return PRODUCTS.find(item => item.id === productId) || null;
}

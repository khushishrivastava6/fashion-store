// Automated unit test suite for core Fashion Store logic.
import assert from "assert";
import { PRODUCTS, findProductById } from "../js/data/catalog.js";
import {
  addToCart,
  getCartItemCount,
  getCartSubtotal,
  makeCartLineKey,
  removeFromCart,
  updateCartQuantity
} from "../js/core/cart.js";
import {
  calculateDiscount,
  calculateShipping,
  calculateTotals,
  validatePromoCode
} from "../js/core/promo.js";
import { isWishlisted, toggleWishlist } from "../js/core/wishlist.js";
import { collectSizes, filterProducts } from "../js/core/catalog-filter.js";
import { sortProducts } from "../js/core/catalog-sort.js";
import {
  isValidEmail,
  validatePaymentForm,
  validateReview,
  validateShippingForm
} from "../js/utils/validators.js";

let passed = 0;

function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS  ${name}`);
}

console.log("Running Fashion Store unit tests...\n");

test("catalog contains products and supports ID lookup", () => {
  assert.ok(PRODUCTS.length >= 12, "Expected at least 12 catalog products");
  const first = PRODUCTS[0];
  assert.strictEqual(findProductById(first.id)?.id, first.id);
  assert.strictEqual(findProductById("does-not-exist"), null);
});

test("cart merges identical variants and keeps distinct variants separate", () => {
  const keyA = makeCartLineKey("p1", "M", "Black");
  const keyB = makeCartLineKey("p1", "L", "Black");
  assert.notStrictEqual(keyA, keyB);

  let cart = addToCart([], {
    productId: "p1",
    name: "Classic Tee",
    price: 25,
    size: "M",
    colorName: "Black",
    quantity: 1
  });
  cart = addToCart(cart, {
    productId: "p1",
    name: "Classic Tee",
    price: 25,
    size: "M",
    colorName: "Black",
    quantity: 2
  });
  cart = addToCart(cart, {
    productId: "p1",
    name: "Classic Tee",
    price: 25,
    size: "L",
    colorName: "Black",
    quantity: 1
  });

  assert.strictEqual(cart.length, 2);
  assert.strictEqual(getCartItemCount(cart), 4);
  assert.strictEqual(getCartSubtotal(cart), 100);
});

test("cart updates quantities, caps at 20, and removes items", () => {
  let cart = addToCart([], {
    productId: "p2",
    name: "Coat",
    price: 90,
    size: "L",
    colorName: "Camel",
    quantity: 1
  });
  const key = cart[0].key;
  cart = updateCartQuantity(cart, key, 25);
  assert.strictEqual(cart[0].quantity, 20);
  cart = updateCartQuantity(cart, key, 0);
  assert.strictEqual(cart.length, 0);

  cart = addToCart([], { productId: "p3", name: "Scarf", price: 20, size: "ONE SIZE", colorName: "Sand" });
  cart = removeFromCart(cart, cart[0].key);
  assert.strictEqual(cart.length, 0);
});

test("promo validation and order totals calculate correctly", () => {
  const emptyRes = validatePromoCode("", 100);
  assert.strictEqual(emptyRes.valid, false);

  const badRes = validatePromoCode("INVALID", 100);
  assert.strictEqual(badRes.valid, false);

  const validRes = validatePromoCode("welcome15", 100);
  assert.strictEqual(validRes.valid, true);
  assert.strictEqual(calculateDiscount(100, validRes.promo), 15);
  assert.strictEqual(calculateShipping(85, "standard"), 6.99);
  assert.strictEqual(calculateShipping(120, "standard"), 0);

  const totals = calculateTotals({ subtotal: 100, promo: validRes.promo, shippingId: "standard", taxRate: 0.08 });
  assert.strictEqual(totals.subtotal, 100);
  assert.strictEqual(totals.discount, 15);
  assert.strictEqual(totals.discountedSubtotal, 85);
  assert.strictEqual(totals.shipping, 6.99);
  assert.strictEqual(totals.tax, 6.8);
  assert.strictEqual(totals.total, 98.79);
});

test("wishlist toggles IDs cleanly without mutation", () => {
  const start = [];
  const added = toggleWishlist(start, "p1");
  assert.strictEqual(start.length, 0);
  assert.strictEqual(isWishlisted(added, "p1"), true);
  const removed = toggleWishlist(added, "p1");
  assert.strictEqual(isWishlisted(removed, "p1"), false);
});

test("catalog filtering and sorting behave as expected", () => {
  const sizes = collectSizes(PRODUCTS);
  assert.ok(sizes.includes("M"));

  const saleItems = filterProducts(PRODUCTS, { saleOnly: true });
  assert.ok(saleItems.length > 0);
  assert.ok(saleItems.every(item => item.compareAtPrice && item.compareAtPrice > item.price));

  const asc = sortProducts(PRODUCTS, "price-asc");
  assert.ok(asc[0].price <= asc[asc.length - 1].price);

  const desc = sortProducts(PRODUCTS, "price-desc");
  assert.ok(desc[0].price >= desc[desc.length - 1].price);
});

test("validators accept valid inputs and reject invalid ones", () => {
  assert.strictEqual(isValidEmail("shopper@example.com"), true);
  assert.strictEqual(isValidEmail("not-an-email"), false);

  assert.strictEqual(
    validateShippingForm({
      fullName: "Asha Rao",
      email: "asha@example.com",
      address: "12 Park Street",
      city: "Mumbai",
      postalCode: "400001"
    }).valid,
    true
  );
  assert.strictEqual(validateShippingForm({ fullName: "A", email: "bad" }).valid, false);

  assert.strictEqual(validatePaymentForm({ method: "cod" }).valid, true);
  assert.strictEqual(validatePaymentForm({ method: "upi", upiId: "asha@bank" }).valid, true);
  assert.strictEqual(validatePaymentForm({ method: "upi", upiId: "invalid" }).valid, false);

  assert.strictEqual(validateReview({ author: "Maya", rating: 5, comment: "Great fit and fabric!" }).valid, true);
  assert.strictEqual(validateReview({ author: "M", rating: 7, comment: "No" }).valid, false);
});

console.log(`\nAll ${passed} tests passed.`);

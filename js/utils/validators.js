// Validation utilities for newsletter, checkout forms, and product reviews.
export function isValidEmail(email) {
  const value = String(email ?? "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function validateShippingForm(form = {}) {
  const errors = {};
  if (!String(form.fullName ?? "").trim() || String(form.fullName).trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!isValidEmail(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!String(form.address ?? "").trim() || String(form.address).trim().length < 5) {
    errors.address = "Please enter your street address.";
  }
  if (!String(form.city ?? "").trim()) {
    errors.city = "Please enter your city.";
  }
  if (!/^[A-Za-z0-9 -]{4,10}$/.test(String(form.postalCode ?? "").trim())) {
    errors.postalCode = "Please enter a valid postal code.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePaymentForm(form = {}) {
  const errors = {};
  if (form.method === "cod" || form.method === "upi") {
    if (form.method === "upi" && !/^[\w.-]{2,}@[\w]{2,}$/.test(String(form.upiId ?? "").trim())) {
      errors.upiId = "Please enter a valid UPI ID (e.g. name@bank).";
    }
    return { valid: Object.keys(errors).length === 0, errors };
  }
  const digits = String(form.cardNumber ?? "").replace(/\s+/g, "");
  if (!/^\d{13,19}$/.test(digits)) {
    errors.cardNumber = "Enter a valid 13–19 digit card number (demo only).";
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(String(form.expiry ?? "").trim())) {
    errors.expiry = "Use MM/YY format.";
  }
  if (!/^\d{3,4}$/.test(String(form.cvv ?? "").trim())) {
    errors.cvv = "Enter a 3 or 4 digit security code.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateReview(review = {}) {
  const errors = {};
  const author = String(review.author ?? "").trim();
  const comment = String(review.comment ?? "").trim();
  const rating = Number(review.rating);
  if (author.length < 2) {
    errors.author = "Please enter your name.";
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = "Please select a rating between 1 and 5.";
  }
  if (comment.length < 6) {
    errors.comment = "Please write at least 6 characters.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

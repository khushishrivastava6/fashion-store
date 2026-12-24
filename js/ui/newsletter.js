// Newsletter subscription form with inline validation and persistence.
import { isValidEmail } from "../utils/validators.js";
import { readStorage, writeStorage } from "../utils/storage.js";
import { showToast } from "./toast.js";

const SUB_KEY = "fashionstore.newsletter";

export function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const input = document.getElementById("newsletterEmail");
  const message = document.getElementById("newsletterFeedback");
  if (!form || !input || !message) return;

  const savedEmail = readStorage(SUB_KEY, null);
  if (savedEmail) {
    message.textContent = `Subscribed as ${savedEmail} — enjoy code WELCOME15 at checkout!`;
    message.className = "newsletter-feedback is-ok";
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const email = input.value.trim();
    if (!isValidEmail(email)) {
      message.textContent = "Please enter a valid email address.";
      message.className = "newsletter-feedback is-err";
      return;
    }
    writeStorage(SUB_KEY, email);
    form.reset();
    message.textContent = `Welcome aboard! Use code WELCOME15 for 15% off your first order.`;
    message.className = "newsletter-feedback is-ok";
    showToast("Subscribed to Fashion Store updates!", "success");
  });
}

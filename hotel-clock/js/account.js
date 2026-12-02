"use strict";

const PROFILE_KEY = "hotelClockProfile.v1";
const WISHLIST_KEY = "hotelClockWishlist.v1";

const signupView = document.querySelector("#signup-view");
const dashboardView = document.querySelector("#dashboard-view");
const accountForm = document.querySelector("#account-form");
const guestNameInput = document.querySelector("#guest-name");
const guestEmailInput = document.querySelector("#guest-email");
const guestNameDisplay = document.querySelector("#guest-name-display");
const guestEmailDisplay = document.querySelector("#guest-email-display");
const wishlistList = document.querySelector("#wishlist-list");
const checkoutButton = document.querySelector("#checkout-button");
const accountStatus = document.querySelector("#account-status");

function readJson(key, fallback) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "null");
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function renderWishlist() {
  const wishlist = readJson(WISHLIST_KEY, []);

  if (!Array.isArray(wishlist) || !wishlist.length) {
    wishlistList.innerHTML = `
      <div class="empty-state">
        <p>No saved items yet.</p>
        <small>Use “Add to wishlist” underneath any product in the clock storefront.</small>
      </div>
    `;
    return;
  }

  const fragment = document.createDocumentFragment();
  wishlist.forEach((product) => {
    const item = document.createElement("article");
    item.className = "wishlist-item";

    const copy = document.createElement("div");
    const name = document.createElement("p");
    name.textContent = product.name;
    const details = document.createElement("small");
    details.textContent = `${product.department} · ${product.price}`;
    copy.append(name, details);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${product.name} from wishlist`);
    remove.addEventListener("click", () => {
      const current = readJson(WISHLIST_KEY, []);
      writeJson(WISHLIST_KEY, current.filter((entry) => entry.id !== product.id));
      accountStatus.textContent = `${product.name} removed from wishlist.`;
      renderWishlist();
    });

    item.append(copy, remove);
    fragment.append(item);
  });

  wishlistList.replaceChildren(fragment);
}

function showDashboard(profile) {
  signupView.hidden = true;
  dashboardView.hidden = false;
  guestNameDisplay.textContent = profile.name;
  guestEmailDisplay.textContent = profile.email;
  renderWishlist();
}

function showSignup() {
  signupView.hidden = false;
  dashboardView.hidden = true;
}

accountForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const profile = {
    name: guestNameInput.value.trim(),
    email: guestEmailInput.value.trim()
  };

  if (!profile.name || !profile.email) return;
  writeJson(PROFILE_KEY, profile);
  accountStatus.textContent = `Local profile created for ${profile.name}.`;
  showDashboard(profile);
});

checkoutButton.addEventListener("click", () => {
  try {
    window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    // The page still returns to the registration view if storage is blocked.
  }
  accountForm.reset();
  accountStatus.textContent = "Local profile cleared. Your wishlist remains saved.";
  showSignup();
  guestNameInput.focus();
});

const storedProfile = readJson(PROFILE_KEY, null);
if (storedProfile?.name && storedProfile?.email) {
  showDashboard(storedProfile);
} else {
  showSignup();
}

"use strict";

document.documentElement.classList.add("js");

const WISHLIST_KEY = "hotelClockWishlist.v1";
const INSTAGRAM_PROFILE = "https://www.instagram.com/hotelclock.us/";

// Paste individual public post or reel URLs here to show official Instagram
// embeds in the Archive room. An automatically updating account feed still
// requires a protected Meta API/serverless connection or a feed widget.
const instagramPostUrls = [
  // "https://www.instagram.com/p/POST_ID/"
];

function catalogItem(id, name, price) {
  return {
    id: `catalog:${id}`,
    name,
    price,
    image: `assets/products/catalog/${id}.png`
  };
}

// The same catalog item can appear in a collection and in its product-type
// room without duplicating either artwork or wishlist entries.
const catalog = {
  pumpkinvilleHoodiePurple: catalogItem("pumpkinville-hoodie-purple", "Pumpkinville Hoodie — Purple Colorway", "$49.99"),
  pumpkinvilleHoodieOg: catalogItem("pumpkinville-hoodie-og", "Pumpkinville Hoodie — OG Colorway", "$49.99"),
  pumpkinvilleHoodieMonochrome: catalogItem("pumpkinville-hoodie-monochrome", "Pumpkinville Hoodie — Monochrome", "$49.99"),
  collegiateWitchTee: catalogItem("collegiate-witch-tee-lime", "Collegiate Witch Tee — Lime/Black", "$19.99 – $24.99"),
  baalmartTee: catalogItem("baalmart-tee", "Baalmart Tee", "$33.33"),
  baalmartHat: catalogItem("baalmart-embroidered-hat", "Baalmart Embroidered Hat", "$33.33"),
  collegiatePumpkinHoodieOrangeBlack: catalogItem("collegiate-pumpkin-hoodie-orange-black", "Collegiate Pumpkin Hoodie — Orange/Black", "$49.99"),
  collegiatePumpkinHoodieBlackOrange: catalogItem("collegiate-pumpkin-hoodie-black-orange", "Collegiate Pumpkin Hoodie — Black/Orange", "$49.99"),
  collegiatePumpkinHoodieBlackWhite: catalogItem("collegiate-pumpkin-hoodie-black-white", "Collegiate Pumpkin Hoodie — Black/White", "$49.99"),
  collegiatePumpkinTeeOrangeBlack: catalogItem("collegiate-pumpkin-tee-orange-black", "Collegiate Pumpkin Tee — Orange/Black", "$34.99 – $39.99"),
  collegiatePumpkinTeeBlackOrange: catalogItem("collegiate-pumpkin-tee-black-orange", "Collegiate Pumpkin Tee — Black/Orange", "$34.99 – $39.99"),
  collegiatePumpkinTeeBlackWhite: catalogItem("collegiate-pumpkin-tee-black-white", "Collegiate Pumpkin Tee — Black/White", "$34.99 – $39.99"),
  insertSoulsTeeOg: catalogItem("insert-souls-tee-og", "Insert Souls Tee — OG Colorway", "$34.99 – $39.99"),
  pirateFlagTee: catalogItem("pirate-flag-tee", "Pirate Flag Tee — Black/Crystal", "$29.99 – $34.99"),
  pumpkinvilleTeeOg: catalogItem("pumpkinville-tee-og", "Pumpkinville Tee — OG Colorway", "$34.99 – $39.99"),
  pumpkinvilleTeeMonochrome: catalogItem("pumpkinville-tee-monochrome", "Pumpkinville Tee — Monochrome", "$34.99 – $39.99"),
  phoenixTeeOrangeBlack: catalogItem("phoenix-tee-orange-black", "The Phoenix Tee — Orange/Black", "$24.99 – $29.99"),
  phoenixTeeBlackWhite: catalogItem("phoenix-tee-black-white", "The Phoenix Tee — Black/White", "$24.99 – $29.99")
};

const halloweenProducts = [
  catalog.pumpkinvilleHoodiePurple,
  catalog.pumpkinvilleHoodieOg,
  catalog.pumpkinvilleHoodieMonochrome,
  catalog.collegiateWitchTee,
  catalog.baalmartTee,
  catalog.baalmartHat,
  catalog.collegiatePumpkinHoodieOrangeBlack,
  catalog.collegiatePumpkinHoodieBlackOrange,
  catalog.collegiatePumpkinHoodieBlackWhite,
  catalog.collegiatePumpkinTeeOrangeBlack,
  catalog.collegiatePumpkinTeeBlackOrange,
  catalog.collegiatePumpkinTeeBlackWhite,
  catalog.insertSoulsTeeOg,
  catalog.pirateFlagTee,
  catalog.pumpkinvilleTeeOg,
  catalog.pumpkinvilleTeeMonochrome,
  catalog.phoenixTeeOrangeBlack,
  catalog.phoenixTeeBlackWhite
];

const shirtProducts = [
  catalog.collegiateWitchTee,
  catalog.baalmartTee,
  catalog.collegiatePumpkinTeeOrangeBlack,
  catalog.collegiatePumpkinTeeBlackOrange,
  catalog.collegiatePumpkinTeeBlackWhite,
  catalog.insertSoulsTeeOg,
  catalog.pirateFlagTee,
  catalog.pumpkinvilleTeeOg,
  catalog.pumpkinvilleTeeMonochrome,
  catalog.phoenixTeeOrangeBlack,
  catalog.phoenixTeeBlackWhite
];

const hoodieProducts = [
  catalog.pumpkinvilleHoodiePurple,
  catalog.pumpkinvilleHoodieOg,
  catalog.pumpkinvilleHoodieMonochrome,
  catalog.collegiatePumpkinHoodieOrangeBlack,
  catalog.collegiatePumpkinHoodieBlackOrange,
  catalog.collegiatePumpkinHoodieBlackWhite
];

// Curated rooms reuse the same real catalog entries. This keeps every clock
// door complete without inventing merchandise or duplicating wishlist IDs.
const pumpkinvilleProducts = [
  catalog.pumpkinvilleHoodiePurple,
  catalog.pumpkinvilleHoodieOg,
  catalog.pumpkinvilleHoodieMonochrome,
  catalog.pumpkinvilleTeeOg,
  catalog.pumpkinvilleTeeMonochrome
];

const collegiatePumpkinProducts = [
  catalog.collegiatePumpkinHoodieOrangeBlack,
  catalog.collegiatePumpkinHoodieBlackOrange,
  catalog.collegiatePumpkinHoodieBlackWhite,
  catalog.collegiatePumpkinTeeOrangeBlack,
  catalog.collegiatePumpkinTeeBlackOrange,
  catalog.collegiatePumpkinTeeBlackWhite
];

const baalmartProducts = [
  catalog.baalmartTee,
  catalog.baalmartHat
];

const monochromeProducts = [
  catalog.pumpkinvilleHoodieMonochrome,
  catalog.collegiatePumpkinHoodieBlackWhite,
  catalog.collegiatePumpkinTeeBlackWhite,
  catalog.pumpkinvilleTeeMonochrome,
  catalog.phoenixTeeBlackWhite,
  catalog.pirateFlagTee
];

const featuredProducts = [
  catalog.collegiateWitchTee,
  catalog.baalmartTee,
  catalog.baalmartHat,
  catalog.insertSoulsTeeOg,
  catalog.phoenixTeeOrangeBlack,
  catalog.pumpkinvilleHoodiePurple
];

const blackMarketProducts = [
  catalog.pumpkinvilleHoodieMonochrome,
  catalog.collegiatePumpkinHoodieBlackOrange,
  catalog.collegiatePumpkinHoodieBlackWhite,
  catalog.collegiatePumpkinTeeBlackOrange,
  catalog.collegiatePumpkinTeeBlackWhite,
  catalog.pirateFlagTee,
  catalog.phoenixTeeBlackWhite
];

// Clockwise collection map. Decimal positions place every door halfway
// between two hour numbers, leaving the numerals unobstructed.
const destinations = [
  {
    id: "check-in",
    position: 12.5,
    time: "12:30",
    label: "Check-In",
    type: "account",
    glyph: "◇",
    color: "#c9a45a",
    glow: "rgba(240, 217, 149, .52)"
  },
  {
    id: "hotel-halloween",
    position: 1.5,
    time: "1:30",
    label: "Hotel Halloween Drop",
    type: "store",
    room: "Room 01:30 / Seasonal",
    description: "A Hotel Halloween collection checked in for one long night.",
    glyph: "✺",
    color: "#dd7640",
    glow: "rgba(221, 118, 64, .58)",
    products: halloweenProducts
  },
  {
    id: "shirts",
    position: 2.5,
    time: "2:30",
    label: "Shirts",
    type: "store",
    room: "Room 02:30 / Shirts",
    description: "Graphic shirts from the lobby, the basement, and every floor between.",
    glyph: "T",
    color: "#ba555c",
    glow: "rgba(186, 85, 92, .55)",
    products: shirtProducts
  },
  {
    id: "pants",
    position: 3.5,
    time: "3:30",
    label: "Pumpkinville",
    type: "store",
    room: "Room 03:30 / Pumpkinville",
    description: "Every Pumpkinville colorway currently checked into the hotel.",
    glyph: "P",
    color: "#7a586c",
    glow: "rgba(122, 88, 108, .55)",
    products: pumpkinvilleProducts
  },
  {
    id: "hoodies",
    position: 4.5,
    time: "4:30",
    label: "Hoodies",
    type: "store",
    room: "Room 04:30 / Hoodies",
    description: "Heavy layers for cold hallways and rooms with no listed number.",
    glyph: "H",
    color: "#d15758",
    glow: "rgba(209, 87, 88, .58)",
    products: hoodieProducts
  },
  {
    id: "shorts",
    position: 5.5,
    time: "5:30",
    label: "Collegiate Pumpkin",
    type: "store",
    room: "Room 05:30 / Collegiate Pumpkin",
    description: "Six collegiate colorways gathered into one seasonal room.",
    glyph: "C",
    color: "#ae784d",
    glow: "rgba(174, 120, 77, .55)",
    products: collegiatePumpkinProducts
  },
  {
    id: "hats",
    position: 6.5,
    time: "6:30",
    label: "Baalmart",
    type: "store",
    room: "Room 06:30 / Baalmart",
    description: "The 33rd Degree Associate uniform, from cap to tee.",
    glyph: "B",
    color: "#847043",
    glow: "rgba(132, 112, 67, .55)",
    products: baalmartProducts
  },
  {
    id: "accessories",
    position: 7.5,
    time: "7:30",
    label: "Monochrome",
    type: "store",
    room: "Room 07:30 / Monochrome",
    description: "Black, white, and crystal pieces selected from across the hotel.",
    glyph: "M",
    color: "#8e6ca1",
    glow: "rgba(142, 108, 161, .56)",
    products: monochromeProducts
  },
  {
    id: "new-drops",
    position: 8.5,
    time: "8:30",
    label: "Featured",
    type: "store",
    room: "Room 08:30 / Featured",
    description: "A rotating selection of standout pieces from the current catalog.",
    glyph: "✦",
    color: "#d15758",
    glow: "rgba(209, 87, 88, .58)",
    products: featuredProducts
  },
  {
    id: "black-market",
    position: 9.5,
    time: "9:30",
    label: "Black Market",
    type: "store",
    room: "Room 09:30 / Unlisted",
    description: "Altered, restricted, and one-off objects from an unlisted room.",
    glyph: "⌁",
    color: "#9169a4",
    glow: "rgba(145, 105, 164, .58)",
    products: blackMarketProducts
  },
  {
    id: "misc",
    position: 10.5,
    time: "10:30",
    label: "All Products",
    type: "store",
    room: "Room 10:30 / Full Directory",
    description: "Every finished product currently available inside Hotel Clock.",
    glyph: "A",
    color: "#88998c",
    glow: "rgba(136, 153, 140, .55)",
    products: halloweenProducts
  },
  {
    id: "archive",
    position: 11.5,
    time: "11:30",
    label: "Instagram Archive",
    type: "archive",
    glyph: "◫",
    color: "#5b93a8",
    glow: "rgba(91, 147, 168, .58)"
  }
];

const clockPage = document.querySelector(".clock-page");
const clockStage = document.querySelector("#clock-stage");
const clock = document.querySelector("#clock");
const hourMarkers = document.querySelector("#hour-markers");
const hotspots = document.querySelector("#hotspots");
const clockStatus = document.querySelector("#clock-status");
const arizonaTimeValue = document.querySelector("#arizona-time-value");

const storeDialog = document.querySelector("#store-dialog");
const storefront = document.querySelector(".storefront");
const storeClose = document.querySelector("#store-close");
const storeRoom = document.querySelector("#store-room");
const storeTitle = document.querySelector("#store-title");
const storeDescription = document.querySelector("#store-description");
const productGrid = document.querySelector("#product-grid");

const archiveDialog = document.querySelector("#archive-dialog");
const archiveShell = document.querySelector(".archive-shell");
const archiveClose = document.querySelector("#archive-close");
const instagramFeed = document.querySelector("#instagram-feed");
const archiveSetup = document.querySelector("#archive-setup");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hotspotButtons = new Map();

let clockBounds = null;
let targetSelectorAngle = 0;
let currentSelectorAngle = 0;
let selectorAnimationFrame = 0;
let boundsFrame = 0;
let lastTrigger = null;
let archiveRendered = false;

function polarPosition(clockPosition, radiusPercent) {
  const radians = (clockPosition % 12) * 30 * (Math.PI / 180);
  return {
    left: 50 + Math.sin(radians) * radiusPercent,
    top: 50 - Math.cos(radians) * radiusPercent
  };
}

function setPosition(element, clockPosition, radiusPercent) {
  const position = polarPosition(clockPosition, radiusPercent);
  element.style.left = `${position.left}%`;
  element.style.top = `${position.top}%`;
}

function renderClock() {
  const markerFragment = document.createDocumentFragment();

  [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((hour) => {
    const marker = document.createElement("span");
    marker.className = "hour-marker";
    marker.textContent = String(hour);
    setPosition(marker, hour, 39.4);
    markerFragment.append(marker);
  });

  hourMarkers.replaceChildren(markerFragment);

  const hotspotFragment = document.createDocumentFragment();
  destinations.forEach((destination) => {
    const button = document.createElement("button");
    button.className = "hotspot";
    button.type = "button";
    button.dataset.destination = destination.id;
    button.setAttribute("aria-label", `${destination.time} — ${destination.label}`);
    button.style.setProperty("--hotspot-color", destination.color);
    button.style.setProperty("--hotspot-glow", destination.glow);
    setPosition(button, destination.position, 39.4);

    if (destination.type === "store") {
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "store-dialog");
      button.setAttribute("aria-expanded", "false");
    } else if (destination.type === "archive") {
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "archive-dialog");
      button.setAttribute("aria-expanded", "false");
    }

    const icon = document.createElement("span");
    icon.className = "hotspot__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = destination.glyph;

    const label = document.createElement("span");
    label.className = "hotspot__label";
    label.textContent = destination.label;

    button.append(icon, label);
    button.addEventListener("click", () => activateDestination(destination, button));
    button.addEventListener("focus", () => {
      setSelectorAngle((destination.position % 12) * 30);
      clockStatus.textContent = `${destination.label}, ${destination.time}.`;
    });

    hotspotButtons.set(destination.id, button);
    hotspotFragment.append(button);
  });

  hotspots.replaceChildren(hotspotFragment);
}

function activateDestination(destination, trigger) {
  if (destination.type === "account") {
    window.location.href = "account/index.html";
    return;
  }

  if (destination.type === "archive") {
    openArchive(trigger);
    return;
  }

  openStore(destination, trigger);
}

function readWishlist() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(WISHLIST_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function writeWishlist(items) {
  try {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

function updateWishlistButton(button, product) {
  const saved = readWishlist().some((entry) => entry.id === product.id);
  button.setAttribute("aria-pressed", String(saved));
  button.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`);
  button.textContent = saved ? "♥ Saved to wishlist" : "♡ Add to wishlist";
}

function toggleWishlist(button, product, destination) {
  const wishlist = readWishlist();
  const existingIndex = wishlist.findIndex((entry) => entry.id === product.id);

  if (existingIndex >= 0) {
    wishlist.splice(existingIndex, 1);
  } else {
    wishlist.push({
      id: product.id,
      name: product.name,
      price: product.price,
      department: destination.label,
      image: product.image
    });
  }

  writeWishlist(wishlist);
  updateWishlistButton(button, product);
}

function productCard(product, destination, index) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.classList.toggle("is-placeholder", Boolean(product.placeholder));

  const media = document.createElement("div");
  media.className = "product-media";
  media.dataset.art = String((index % 6) + 1);
  media.style.setProperty("--art-color", destination.color);

  const placeholder = document.createElement("span");
  placeholder.className = "product-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute(
    "aria-label",
    product.placeholder ? `Coming soon: ${product.name}` : `Artwork placeholder for ${product.name}`
  );
  placeholder.innerHTML = `
    <span class="product-placeholder__number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
    <span class="product-placeholder__mark" aria-hidden="true">HC</span>
    <span class="product-placeholder__slot">${product.placeholder ? "Coming soon" : "Artwork slot"}</span>
  `;
  media.append(placeholder);

  if (product.image) {
    const image = document.createElement("img");
    image.alt = product.name;
    image.loading = "lazy";
    image.addEventListener("load", () => media.classList.add("has-image"));
    image.addEventListener("error", () => image.remove());
    image.src = product.image;
    media.append(image);
  }

  const info = document.createElement("div");
  info.className = "product-info";

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = product.price;

  info.append(name, price);

  if (!product.placeholder) {
    const wishlistButton = document.createElement("button");
    wishlistButton.className = "wishlist-button";
    wishlistButton.type = "button";
    updateWishlistButton(wishlistButton, product);
    wishlistButton.addEventListener("click", () => toggleWishlist(wishlistButton, product, destination));
    info.append(wishlistButton);
  }

  card.append(media, info);
  return card;
}

function renderDepartment(destination) {
  storeRoom.textContent = destination.room;
  storeTitle.textContent = destination.label;
  storeDescription.textContent = destination.description;

  const fragment = document.createDocumentFragment();
  destination.products.forEach((product, index) => {
    fragment.append(productCard(product, destination, index));
  });
  productGrid.classList.toggle(
    "is-placeholder",
    destination.products.every((product) => product.placeholder)
  );
  productGrid.classList.toggle("is-sparse", destination.products.length <= 2);
  productGrid.replaceChildren(fragment);
  productGrid.setAttribute("aria-label", `${destination.label} products`);
  storefront.scrollTop = 0;
}

function openStore(destination, trigger) {
  lastTrigger = trigger;
  trigger.setAttribute("aria-expanded", "true");
  renderDepartment(destination);
  document.documentElement.classList.add("dialog-open");
  storeDialog.showModal();
  clockStatus.textContent = `Opened ${destination.label}.`;
}

function closeStore() {
  if (storeDialog.open) storeDialog.close();
}

function handleOverlayClose(message) {
  document.documentElement.classList.remove("dialog-open");
  hotspotButtons.forEach((button) => {
    if (button.hasAttribute("aria-expanded")) button.setAttribute("aria-expanded", "false");
  });
  clockStatus.textContent = message;
  if (lastTrigger) lastTrigger.focus();
}

function renderInstagramFeed() {
  if (archiveRendered) return;
  archiveRendered = true;

  if (!instagramPostUrls.length) {
    instagramFeed.hidden = true;
    archiveSetup.hidden = false;
    return;
  }

  instagramFeed.hidden = false;
  archiveSetup.hidden = true;

  const fragment = document.createDocumentFragment();
  instagramPostUrls.forEach((url) => {
    const wrapper = document.createElement("article");
    wrapper.className = "instagram-embed";

    const embed = document.createElement("blockquote");
    embed.className = "instagram-media";
    embed.dataset.instgrmPermalink = url;
    embed.dataset.instgrmVersion = "14";
    const fallbackLink = document.createElement("a");
    fallbackLink.href = url;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noreferrer";
    fallbackLink.textContent = "View this archive post on Instagram";
    embed.append(fallbackLink);
    wrapper.append(embed);
    fragment.append(wrapper);
  });

  instagramFeed.replaceChildren(fragment);
  loadInstagramEmbeds();
}

function loadInstagramEmbeds() {
  if (window.instgrm?.Embeds) {
    window.instgrm.Embeds.process();
    return;
  }

  if (document.querySelector("script[data-instagram-embed]")) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.instagram.com/embed.js";
  script.dataset.instagramEmbed = "true";
  script.addEventListener("load", () => window.instgrm?.Embeds?.process());
  document.body.append(script);
}

function openArchive(trigger) {
  lastTrigger = trigger;
  trigger.setAttribute("aria-expanded", "true");
  renderInstagramFeed();
  archiveShell.scrollTop = 0;
  document.documentElement.classList.add("dialog-open");
  archiveDialog.showModal();
  clockStatus.textContent = "Opened Instagram Archive.";
}

function closeArchive() {
  if (archiveDialog.open) archiveDialog.close();
}

function anyOverlayOpen() {
  return storeDialog.open || archiveDialog.open;
}

function refreshClockBounds() {
  clockBounds = clock.getBoundingClientRect();
}

function queueBoundsRefresh() {
  if (boundsFrame) return;
  boundsFrame = window.requestAnimationFrame(() => {
    refreshClockBounds();
    boundsFrame = 0;
  });
}

function shortestAngleDifference(from, to) {
  return ((to - from + 540) % 360) - 180;
}

function drawSelectorHand(angle) {
  clock.style.setProperty("--selector-angle", `${angle}deg`);
}

function animateSelectorHand() {
  const difference = shortestAngleDifference(currentSelectorAngle, targetSelectorAngle);

  if (Math.abs(difference) < .08) {
    currentSelectorAngle = targetSelectorAngle;
    drawSelectorHand(currentSelectorAngle);
    selectorAnimationFrame = 0;
    return;
  }

  currentSelectorAngle += difference * .16;
  drawSelectorHand(currentSelectorAngle);
  selectorAnimationFrame = window.requestAnimationFrame(animateSelectorHand);
}

function setSelectorAngle(angle) {
  targetSelectorAngle = (angle + 360) % 360;

  if (reducedMotion.matches) {
    currentSelectorAngle = targetSelectorAngle;
    drawSelectorHand(currentSelectorAngle);
    return;
  }

  if (!selectorAnimationFrame) {
    selectorAnimationFrame = window.requestAnimationFrame(animateSelectorHand);
  }
}

function pointSelectorAt(clientX, clientY) {
  if (!clockBounds) refreshClockBounds();

  const centerX = clockBounds.left + clockBounds.width / 2;
  const centerY = clockBounds.top + clockBounds.height / 2;
  const distance = Math.hypot(clientX - centerX, clientY - centerY);
  if (distance < Math.max(16, clockBounds.width * .035)) return;

  const angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI) + 90;
  setSelectorAngle(angle);
}

function handlePointerMove(event) {
  if (anyOverlayOpen() || event.pointerType === "touch") return;
  pointSelectorAt(event.clientX, event.clientY);
}

function handleTouchPointer(event) {
  if (anyOverlayOpen() || event.pointerType !== "touch") return;
  pointSelectorAt(event.clientX, event.clientY);
}

const arizonaPartsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23"
});

const arizonaLabelFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZoneName: "short"
});

function numericPart(parts, type) {
  return Number(parts.find((part) => part.type === type)?.value || 0);
}

function updateArizonaTime() {
  const now = new Date();
  const parts = arizonaPartsFormatter.formatToParts(now);
  const hour = numericPart(parts, "hour") % 12;
  const minute = numericPart(parts, "minute");
  const second = numericPart(parts, "second");
  const hourAngle = (hour + minute / 60 + second / 3600) * 30;

  clock.style.setProperty("--time-hour-angle", `${hourAngle}deg`);
  arizonaTimeValue.textContent = arizonaLabelFormatter.format(now);
}

renderClock();
refreshClockBounds();
updateArizonaTime();
window.setInterval(updateArizonaTime, 1000);

clockPage.addEventListener("pointermove", handlePointerMove, { passive: true });
clockStage.addEventListener("pointerdown", handleTouchPointer, { passive: true });

storeClose.addEventListener("click", closeStore);
storeDialog.addEventListener("close", () => handleOverlayClose("Store closed."));
storeDialog.addEventListener("click", (event) => {
  if (event.target === storeDialog) closeStore();
});

archiveClose.addEventListener("click", closeArchive);
archiveDialog.addEventListener("close", () => handleOverlayClose("Archive closed."));
archiveDialog.addEventListener("click", (event) => {
  if (event.target === archiveDialog) closeArchive();
});

window.addEventListener("resize", queueBoundsRefresh, { passive: true });
window.addEventListener("orientationchange", queueBoundsRefresh, { passive: true });

if ("ResizeObserver" in window) {
  const resizeObserver = new ResizeObserver(refreshClockBounds);
  resizeObserver.observe(clock);
}

reducedMotion.addEventListener?.("change", () => {
  if (reducedMotion.matches && selectorAnimationFrame) {
    window.cancelAnimationFrame(selectorAnimationFrame);
    selectorAnimationFrame = 0;
    currentSelectorAngle = targetSelectorAngle;
    drawSelectorHand(currentSelectorAngle);
  }
});

const requestedDestinationId = new URLSearchParams(window.location.search).get("department");
const requestedDestination = destinations.find((destination) => destination.id === requestedDestinationId);
if (requestedDestination) {
  window.requestAnimationFrame(() => {
    activateDestination(requestedDestination, hotspotButtons.get(requestedDestination.id));
  });
}

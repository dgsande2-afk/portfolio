"use strict";

document.documentElement.classList.add("js");

// All store content lives here. Change names, prices, colors, or products
// without touching the clock or popup logic below.
const departments = [
  {
    id: "featured",
    hour: 12,
    label: "Featured",
    room: "Room 12 / Front Desk",
    description: "Featured objects selected by the night clerk.",
    glyph: "◇",
    color: "#c9a45a",
    glow: "rgba(240, 217, 149, .52)",
    products: [
      { name: "After Hours Hoodie", price: "$49.99", art: 1, image: "assets/products/featured/after-hours-hoodie.webp" },
      { name: "Lobby Tee", price: "$29.99", art: 2, image: "assets/products/featured/lobby-tee.webp" },
      { name: "Room Key Hat", price: "$33.33", art: 3, image: "assets/products/featured/room-key-hat.webp" },
      { name: "Night Desk Bag", price: "$44.44", art: 4, image: "assets/products/featured/night-desk-bag.webp" },
      { name: "Hotel Clock Tee", price: "$34.99", art: 5, image: "assets/products/featured/hotel-clock-tee.webp" },
      { name: "Do Not Disturb Cap", price: "$33.33", art: 6, image: "assets/products/featured/do-not-disturb-cap.webp" }
    ]
  },
  {
    id: "new-drops",
    hour: 4,
    label: "New Drops",
    room: "Room 04 / Arrivals",
    description: "The newest pieces to check in. Available while the light is on.",
    glyph: "✦",
    color: "#d15758",
    glow: "rgba(209, 87, 88, .58)",
    products: [
      { name: "4:00 AM Hoodie", price: "$49.99", art: 1, image: "assets/products/new-drops/4-am-hoodie.webp" },
      { name: "No Vacancy Tee", price: "$34.99", art: 2, image: "assets/products/new-drops/no-vacancy-tee.webp" },
      { name: "Wake Up Hat", price: "$33.33", art: 3, image: "assets/products/new-drops/wake-up-hat.webp" },
      { name: "Late Checkout Tee", price: "$29.99", art: 4, image: "assets/products/new-drops/late-checkout-tee.webp" },
      { name: "Arrival Hoodie", price: "$49.99", art: 5, image: "assets/products/new-drops/arrival-hoodie.webp" },
      { name: "Night Bell Chain", price: "$39.99", art: 6, image: "assets/products/new-drops/night-bell-chain.webp" }
    ]
  },
  {
    id: "black-market",
    hour: 7,
    label: "Black Market",
    room: "Room 07 / Unlisted",
    description: "Altered, restricted, and one-off objects from an unlisted room.",
    glyph: "⌁",
    color: "#9169a4",
    glow: "rgba(145, 105, 164, .58)",
    products: [
      { name: "Unlisted Room Tee", price: "$39.99", art: 1, image: "assets/products/black-market/unlisted-room-tee.webp" },
      { name: "Master Key Chain", price: "$33.33", art: 2, image: "assets/products/black-market/master-key-chain.webp" },
      { name: "Lost Souls Hoodie", price: "$49.99", art: 3, image: "assets/products/black-market/lost-souls-hoodie.webp" },
      { name: "Do Not Disturb Bag", price: "$44.44", art: 4, image: "assets/products/black-market/do-not-disturb-bag.webp" },
      { name: "No Record Hat", price: "$33.33", art: 5, image: "assets/products/black-market/no-record-hat.webp" },
      { name: "Room 07 Long Sleeve", price: "$44.99", art: 6, image: "assets/products/black-market/room-07-long-sleeve.webp" }
    ]
  },
  {
    id: "archive",
    hour: 10,
    label: "Archive",
    room: "Room 10 / Past Guests",
    description: "Past editions, retired graphics, and objects left behind.",
    glyph: "◫",
    color: "#5b93a8",
    glow: "rgba(91, 147, 168, .58)",
    products: [
      { name: "Clockface Tee — V1", price: "$29.99", art: 1, image: "assets/products/archive/clockface-tee-v1.webp" },
      { name: "Lobby Hoodie — 2024", price: "$49.99", art: 2, image: "assets/products/archive/lobby-hoodie-2024.webp" },
      { name: "Room 07 Cap", price: "$33.33", art: 3, image: "assets/products/archive/room-07-cap.webp" },
      { name: "Checkout Tee", price: "$24.99", art: 4, image: "assets/products/archive/checkout-tee.webp" },
      { name: "Old Key Hoodie", price: "$49.99", art: 5, image: "assets/products/archive/old-key-hoodie.webp" },
      { name: "Guest Ledger Bag", price: "$44.44", art: 6, image: "assets/products/archive/guest-ledger-bag.webp" }
    ]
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
const storeTabs = document.querySelector("#store-tabs");
const storeRoom = document.querySelector("#store-room");
const storeTitle = document.querySelector("#store-title");
const storeDescription = document.querySelector("#store-description");
const productGrid = document.querySelector("#product-grid");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const activeHours = new Set(departments.map((department) => department.hour));
const hotspotButtons = new Map();

let clockBounds = null;
let targetSelectorAngle = 0;
let currentSelectorAngle = 0;
let selectorAnimationFrame = 0;
let boundsFrame = 0;
let lastTrigger = null;

function polarPosition(hour, radiusPercent) {
  const radians = (hour % 12) * 30 * (Math.PI / 180);
  return {
    left: 50 + Math.sin(radians) * radiusPercent,
    top: 50 - Math.cos(radians) * radiusPercent
  };
}

function setPosition(element, hour, radiusPercent) {
  const position = polarPosition(hour, radiusPercent);
  element.style.left = `${position.left}%`;
  element.style.top = `${position.top}%`;
}

function renderClock() {
  const markerFragment = document.createDocumentFragment();

  [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((hour) => {
    const marker = document.createElement("span");
    marker.className = `hour-marker${activeHours.has(hour) ? " is-active" : ""}`;
    marker.textContent = String(hour);
    setPosition(marker, hour, 39.4);
    markerFragment.append(marker);
  });

  hourMarkers.replaceChildren(markerFragment);

  const hotspotFragment = document.createDocumentFragment();
  departments.forEach((department) => {
    const button = document.createElement("button");
    button.className = "hotspot";
    button.type = "button";
    button.dataset.department = department.id;
    button.setAttribute("aria-label", `${department.hour} o'clock — ${department.label}`);
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "store-dialog");
    button.setAttribute("aria-expanded", "false");
    button.style.setProperty("--hotspot-color", department.color);
    button.style.setProperty("--hotspot-glow", department.glow);
    setPosition(button, department.hour, 39.4);

    const icon = document.createElement("span");
    icon.className = "hotspot__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = department.glyph;

    const label = document.createElement("span");
    label.className = "hotspot__label";
    label.textContent = department.label;

    button.append(icon, label);
    button.addEventListener("click", () => openStore(department, button));
    button.addEventListener("focus", () => {
      setSelectorAngle((department.hour % 12) * 30);
      clockStatus.textContent = `${department.label}, at ${department.hour} o'clock.`;
    });

    hotspotButtons.set(department.id, button);
    hotspotFragment.append(button);
  });

  hotspots.replaceChildren(hotspotFragment);
}

function renderStoreTabs() {
  const fragment = document.createDocumentFragment();

  departments.forEach((department) => {
    const tab = document.createElement("button");
    tab.className = "store-tab";
    tab.type = "button";
    tab.dataset.department = department.id;
    tab.setAttribute("aria-pressed", "false");
    tab.textContent = department.label;
    tab.addEventListener("click", () => renderDepartment(department));
    fragment.append(tab);
  });

  storeTabs.replaceChildren(fragment);
}

function productCard(product, department, index) {
  const card = document.createElement("article");
  card.className = "product-card";

  const media = document.createElement("div");
  media.className = "product-media";
  media.dataset.art = String(product.art || ((index % 6) + 1));
  media.style.setProperty("--art-color", department.color);

  const placeholder = document.createElement("span");
  placeholder.className = "product-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute("aria-label", `Artwork placeholder for ${product.name}`);
  placeholder.innerHTML = `
    <span class="product-placeholder__number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
    <span class="product-placeholder__mark" aria-hidden="true">HC</span>
    <span class="product-placeholder__slot">Artwork slot</span>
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
  card.append(media, info);
  return card;
}

function renderDepartment(department) {
  storeRoom.textContent = department.room;
  storeTitle.textContent = department.label;
  storeDescription.textContent = department.description;

  storeTabs.querySelectorAll(".store-tab").forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.dataset.department === department.id));
  });

  const fragment = document.createDocumentFragment();
  department.products.forEach((product, index) => {
    fragment.append(productCard(product, department, index));
  });
  productGrid.replaceChildren(fragment);
  productGrid.setAttribute("aria-label", `${department.label} products`);
  storefront.scrollTop = 0;
}

function openStore(department, trigger) {
  lastTrigger = trigger;
  trigger.setAttribute("aria-expanded", "true");
  renderDepartment(department);
  document.documentElement.classList.add("dialog-open");
  storeDialog.showModal();
  clockStatus.textContent = `Opened ${department.label}.`;
}

function closeStore() {
  if (storeDialog.open) storeDialog.close();
}

function handleStoreClose() {
  document.documentElement.classList.remove("dialog-open");
  hotspotButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
  clockStatus.textContent = "Store closed.";
  if (lastTrigger) lastTrigger.focus();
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
  if (storeDialog.open || event.pointerType === "touch") return;
  pointSelectorAt(event.clientX, event.clientY);
}

function handleTouchPointer(event) {
  if (storeDialog.open || event.pointerType !== "touch") return;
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
renderStoreTabs();
refreshClockBounds();
updateArizonaTime();
window.setInterval(updateArizonaTime, 1000);

clockPage.addEventListener("pointermove", handlePointerMove, { passive: true });
clockStage.addEventListener("pointerdown", handleTouchPointer, { passive: true });

storeClose.addEventListener("click", closeStore);
storeDialog.addEventListener("close", handleStoreClose);
storeDialog.addEventListener("click", (event) => {
  if (event.target === storeDialog) closeStore();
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

// Optional deep link, for example: hotel-clock/?department=new-drops
const requestedDepartmentId = new URLSearchParams(window.location.search).get("department");
const requestedDepartment = departments.find((department) => department.id === requestedDepartmentId);
if (requestedDepartment) {
  window.requestAnimationFrame(() => {
    openStore(requestedDepartment, hotspotButtons.get(requestedDepartment.id));
  });
}

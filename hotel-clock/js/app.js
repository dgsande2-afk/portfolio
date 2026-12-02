"use strict";

document.documentElement.classList.add("js");

// Edit this list to rename a destination, move it to another hour, or change
// the copy shown in its popup. The interaction code below does not need edits.
const destinations = [
  {
    id: "check-in",
    hour: 12,
    label: "Check-In",
    eyebrow: "Lobby / 12",
    description: "Start here. The lobby explains the directory, the house rules, and why only a few rooms answer after midnight.",
    room: "Room key: 12–C",
    glyph: "◇",
    color: "#9a7a3e",
    glow: "rgba(240, 217, 156, .5)",
    notesHref: "#concept"
  },
  {
    id: "new-drops",
    hour: 4,
    label: "New Drops",
    eyebrow: "Arrivals / 04",
    description: "The newest pieces have checked in. This room changes first whenever a new capsule, graphic, or experiment arrives.",
    room: "Room key: 04–N",
    glyph: "✦",
    color: "#c8524f",
    glow: "rgba(200, 82, 79, .58)",
    notesHref: "#interaction-map"
  },
  {
    id: "black-market",
    hour: 7,
    label: "Black Market",
    eyebrow: "Restricted / 07",
    description: "Rare, altered, and one-off objects wait behind an unlisted door. Access is temporary; the room may not look the same twice.",
    room: "Room key: 07–B",
    glyph: "⌁",
    color: "#8d6aa3",
    glow: "rgba(141, 106, 163, .58)",
    notesHref: "#interaction-map"
  },
  {
    id: "archive",
    hour: 10,
    label: "Archive",
    eyebrow: "Past Rooms / 10",
    description: "A record of earlier collections, retired graphics, and process fragments—the evidence left behind by previous guests.",
    room: "Room key: 10–A",
    glyph: "◫",
    color: "#5d91a5",
    glow: "rgba(93, 145, 165, .58)",
    notesHref: "#process"
  }
];

const clock = document.querySelector("#clock");
const clockZone = document.querySelector("#clock-zone");
const experience = document.querySelector("#experience");
const hourMarkers = document.querySelector("#hour-markers");
const hotspots = document.querySelector("#hotspots");
const status = document.querySelector("#clock-status");
const dialog = document.querySelector("#destination-dialog");
const closeButton = document.querySelector("#dialog-close");
const dialogArt = document.querySelector("#dialog-art");
const dialogHour = document.querySelector("#dialog-hour");
const dialogGlyph = document.querySelector("#dialog-glyph");
const dialogEyebrow = document.querySelector("#dialog-eyebrow");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogRoom = document.querySelector("#dialog-room");
const dialogAction = document.querySelector("#dialog-action");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const activeHours = new Set(destinations.map((destination) => destination.hour));
let clockBounds = null;
let targetAngle = 0;
let currentAngle = 0;
let animationFrame = 0;
let lastTrigger = null;
let restoreTriggerFocus = true;
let boundsFrame = 0;

function polarPosition(hour, radiusPercent) {
  const normalizedHour = hour % 12;
  const radians = normalizedHour * 30 * (Math.PI / 180);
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
  destinations.forEach((destination) => {
    const button = document.createElement("button");
    button.className = "hotspot";
    button.type = "button";
    button.dataset.destination = destination.id;
    button.setAttribute("aria-label", `${destination.hour} o'clock — ${destination.label}`);
    button.setAttribute("aria-haspopup", "dialog");
    button.style.setProperty("--hotspot-color", destination.color);
    button.style.setProperty("--hotspot-glow", destination.glow);
    setPosition(button, destination.hour, 39.4);

    const icon = document.createElement("span");
    icon.className = "hotspot__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = destination.glyph;

    const label = document.createElement("span");
    label.className = "hotspot__label";
    label.textContent = destination.label;

    button.append(icon, label);
    button.addEventListener("click", () => openDestination(destination, button));
    button.addEventListener("focus", () => {
      setTargetAngle((destination.hour % 12) * 30);
      status.textContent = `${destination.label}, at ${destination.hour} o'clock.`;
    });
    hotspotFragment.append(button);
  });

  hotspots.replaceChildren(hotspotFragment);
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

function drawHand(angle) {
  clock.style.setProperty("--hand-angle", `${angle}deg`);
}

function animateHand() {
  const difference = shortestAngleDifference(currentAngle, targetAngle);

  if (Math.abs(difference) < .08) {
    currentAngle = targetAngle;
    drawHand(currentAngle);
    animationFrame = 0;
    return;
  }

  currentAngle += difference * .16;
  drawHand(currentAngle);
  animationFrame = window.requestAnimationFrame(animateHand);
}

function setTargetAngle(angle) {
  targetAngle = (angle + 360) % 360;

  if (reducedMotion.matches) {
    currentAngle = targetAngle;
    drawHand(currentAngle);
    return;
  }

  if (!animationFrame) {
    animationFrame = window.requestAnimationFrame(animateHand);
  }
}

function pointHandAt(clientX, clientY) {
  if (!clockBounds) refreshClockBounds();

  const centerX = clockBounds.left + clockBounds.width / 2;
  const centerY = clockBounds.top + clockBounds.height / 2;
  const distance = Math.hypot(clientX - centerX, clientY - centerY);

  // Ignore the tiny unstable area directly over the pivot.
  if (distance < Math.max(16, clockBounds.width * .035)) return;

  const angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI) + 90;
  setTargetAngle(angle);
}

function handlePointerMove(event) {
  if (dialog.open || event.pointerType === "touch") return;
  pointHandAt(event.clientX, event.clientY);
}

function handleTouchPointer(event) {
  if (dialog.open || event.pointerType !== "touch") return;
  pointHandAt(event.clientX, event.clientY);
}

function openDestination(destination, trigger) {
  lastTrigger = trigger;
  restoreTriggerFocus = true;
  dialogArt.style.setProperty("--dialog-color", destination.color);
  dialogHour.textContent = String(destination.hour).padStart(2, "0");
  dialogGlyph.textContent = destination.glyph;
  dialogEyebrow.textContent = destination.eyebrow;
  dialogTitle.textContent = destination.label;
  dialogDescription.textContent = destination.description;
  dialogRoom.textContent = destination.room;
  dialogAction.href = destination.notesHref;
  document.documentElement.classList.add("dialog-open");
  dialog.showModal();
  status.textContent = `Opened ${destination.label}.`;
}

function closeDestination() {
  if (dialog.open) dialog.close();
}

function handleDialogClose() {
  document.documentElement.classList.remove("dialog-open");
  status.textContent = "Destination closed.";
  if (restoreTriggerFocus && lastTrigger) lastTrigger.focus();
}

function setupReveals() {
  const reveals = document.querySelectorAll(".reveal");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: .08 });

  reveals.forEach((element) => observer.observe(element));
}

renderClock();
refreshClockBounds();
setupReveals();

experience.addEventListener("pointermove", handlePointerMove, { passive: true });
clockZone.addEventListener("pointerdown", handleTouchPointer, { passive: true });

closeButton.addEventListener("click", closeDestination);
dialog.addEventListener("close", handleDialogClose);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDestination();
});

dialogAction.addEventListener("click", () => {
  restoreTriggerFocus = false;
  closeDestination();
});

window.addEventListener("resize", queueBoundsRefresh, { passive: true });
window.addEventListener("orientationchange", queueBoundsRefresh, { passive: true });
window.addEventListener("scroll", queueBoundsRefresh, { passive: true });

if ("ResizeObserver" in window) {
  const resizeObserver = new ResizeObserver(refreshClockBounds);
  resizeObserver.observe(clock);
}

reducedMotion.addEventListener?.("change", () => {
  if (reducedMotion.matches && animationFrame) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    currentAngle = targetAngle;
    drawHand(currentAngle);
  }
});

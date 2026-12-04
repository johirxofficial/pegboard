/* ============================================================
   Pegboard
   ============================================================ */

import { APPS, CATEGORIES, DOCK, ALIASES } from "./apps.js";

const $ = (selector, root = document) => root.querySelector(selector);
const appById = new Map(APPS.map((app) => [app.id, app]));
const iconUrl = (app) => `icons/brand/${app.icon}.svg`;

const root = document.documentElement;
const state = { cat: "all", q: "" };

/* ---------------- elements ---------------- */

const gridEl = $("#grid");
const chipsEl = $("#chips");
const dockEl = $("#dock");
const emptyEl = $("#empty");
const emptyText = $("#emptyText");
const emptyClear = $("#emptyClear");
const searchEl = $("#search");
const clearEl = $("#clearSearch");
const countEl = $("#appCount");
const titleEl = $("#wallTitle");
const allBtn = $("#allBtn");
const installBtn = $("#installBtn");
const themeBtn = $("#themeBtn");
const toastEl = $("#toast");
const helpDialog = $("#installHelp");
const helpLead = $("#helpLead");

/* ---------------- toast ---------------- */

let toastTimer = 0;

function toast(message, duration = 2600) {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.classList.add("show");
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), duration);
}

/* ---------------- tiles ---------------- */

function buildTile(app, index, { dock = false } = {}) {
  const tile = document.createElement("a");
  tile.className = dock ? "dock-app" : "app";
  tile.href = app.url;
  tile.target = "_blank";
  tile.rel = "noopener noreferrer";
  tile.dataset.id = app.id;
  tile.title = dock ? app.name : `${app.name} — opens in a new tab`;
  tile.setAttribute("aria-label", dock ? app.name : `${app.name}, opens in a new tab`);
  tile.style.setProperty("--c", app.color);
  if (!dock) tile.style.setProperty("--i", String(index));

  const icon = document.createElement("span");
  icon.className = "app-icon";

  const img = document.createElement("img");
  img.src = iconUrl(app);
  img.alt = "";
  img.width = 62;
  img.height = 62;
  img.draggable = false;
  img.decoding = "async";
  img.loading = "eager";
  icon.append(img);
  tile.append(icon);

  if (!dock) {
    const name = document.createElement("span");
    name.className = "app-name";
    name.textContent = app.name;
    tile.append(name);
  }

  tile.addEventListener("click", () => {
    try {
      navigator.vibrate?.(6);
    } catch {
      /* haptics are optional */
    }
  });

  return tile;
}

function renderGrid() {
  const fragment = document.createDocumentFragment();
  APPS.forEach((app, index) => fragment.append(buildTile(app, index)));
  gridEl.replaceChildren(fragment);
}

function renderDock() {
  const fragment = document.createDocumentFragment();
  for (const id of DOCK) {
    const app = appById.get(id);
    if (app) fragment.append(buildTile(app, 0, { dock: true }));
  }
  dockEl.replaceChildren(fragment);
}

/* ---------------- filters ---------------- */

function renderChips() {
  const fragment = document.createDocumentFragment();

  for (const category of CATEGORIES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.dataset.cat = category.id;
    chip.setAttribute("aria-pressed", String(category.id === state.cat));
    chip.textContent = category.name;
    chip.addEventListener("click", () => {
      state.cat = category.id;
      syncChips();
      applyFilters();
    });
    fragment.append(chip);
  }

  chipsEl.replaceChildren(fragment);
}

function syncChips() {
  chipsEl.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.cat === state.cat));
  });
}

function applyFilters() {
  const query = state.q.trim().toLowerCase();
  let visible = 0;

  for (const tile of gridEl.children) {
    const app = appById.get(tile.dataset.id);
    if (!app) continue;
    const inCategory = state.cat === "all" || app.cat === state.cat;
    const matches =
      !query ||
      `${app.name} ${app.id} ${app.cat} ${ALIASES[app.id] || ""}`.toLowerCase().includes(query);
    const show = inCategory && matches;
    tile.hidden = !show;
    if (show) visible += 1;
  }

  const category = CATEGORIES.find((item) => item.id === state.cat);

  titleEl.textContent = query
    ? "Search results"
    : state.cat === "all"
      ? "All apps"
      : `${category.name} apps`;

  countEl.textContent =
    visible === APPS.length ? `${APPS.length} apps` : `${visible} of ${APPS.length} apps`;

  emptyEl.hidden = visible > 0;
  emptyText.textContent = query
    ? `Nothing matches “${state.q.trim()}”`
    : `No apps in ${category.name.toLowerCase()}`;
}

/* ---------------- actions ---------------- */

function resetFilters() {
  state.cat = "all";
  state.q = "";
  searchEl.value = "";
  clearEl.hidden = true;
  syncChips();
  applyFilters();
}

function clearSearch() {
  state.q = "";
  searchEl.value = "";
  clearEl.hidden = true;
  applyFilters();
}

let searchFrame = 0;

searchEl.addEventListener("input", () => {
  clearEl.hidden = searchEl.value.length === 0;

  cancelAnimationFrame(searchFrame);
  searchFrame = requestAnimationFrame(() => {
    state.q = searchEl.value;
    if (state.q.trim() && state.cat !== "all") {
      state.cat = "all";
      syncChips();
    }
    applyFilters();
  });
});

clearEl.addEventListener("click", () => {
  clearSearch();
  searchEl.focus();
});

emptyClear.addEventListener("click", () => {
  resetFilters();
  searchEl.focus();
});

allBtn.addEventListener("click", () => {
  resetFilters();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

document.addEventListener("keydown", (event) => {
  const typing = document.activeElement?.matches?.("input, textarea, select");

  if (event.key === "/" && !helpDialog.open && !typing) {
    event.preventDefault();
    searchEl.focus();
    searchEl.select();
  }

  if (event.key === "Escape" && document.activeElement === searchEl) {
    clearSearch();
    searchEl.blur();
  }
});

/* ---------------- clock ---------------- */

const timeEl = $("#time");
const meridiemEl = $("#meridiem");
const dateEl = $("#date");

function tick() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const hours12 = hours % 12 || 12;

  timeEl.textContent = `${String(hours12).padStart(2, "0")}:${minutes}`;
  meridiemEl.textContent = hours < 12 ? "AM" : "PM";
  dateEl.textContent = now.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/* ---------------- theme ---------------- */

const THEME_COLORS = { light: "#F4F0E6", dark: "#131109" };

function setTheme(theme, persist = true) {
  root.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );
  if (persist) {
    try {
      localStorage.setItem("pegboard-theme", theme);
    } catch {
      /* private mode */
    }
  }
}

themeBtn.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

/* ---------------- install ---------------- */

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

const isIOS = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

let deferredPrompt = null;

function openInstallHelp() {
  const ios = isIOS();
  $(".help-ios").hidden = !ios;
  $(".help-generic").hidden = ios;
  helpLead.textContent = isStandalone()
    ? "Pegboard is already installed. Open it from your home screen or app list."
    : "Pegboard can open in its own window, like an app on your device.";
  helpDialog.showModal();
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (!isStandalone()) installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) {
    openInstallHelp();
    return;
  }

  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
  if (outcome === "accepted") {
    toast("Installing. Pegboard will appear on your home screen.");
  }
});

window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  installBtn.hidden = true;
  toast("Pegboard installed.");
});

$("#closeHelp").addEventListener("click", () => helpDialog.close());
$("#okHelp").addEventListener("click", () => helpDialog.close());
helpDialog.addEventListener("click", (event) => {
  if (event.target === helpDialog) helpDialog.close();
});

/* ---------------- service worker ---------------- */

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register("sw.js", { scope: "./" });
  } catch (error) {
    console.warn("Service worker registration failed:", error);
  }
}

/* ---------------- boot ---------------- */

function init() {
  let stored = null;
  try {
    stored = localStorage.getItem("pegboard-theme");
  } catch {
    /* private mode */
  }

  const theme =
    stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  setTheme(theme, false);

  renderChips();
  renderGrid();
  renderDock();
  applyFilters();
  tick();

  setInterval(tick, 15_000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) tick();
  });

  if (!isStandalone()) installBtn.hidden = false;

  registerServiceWorker();
}

init();

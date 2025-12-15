const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("[data-nav-menu]");
const header = document.querySelector("[data-elevate]");
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector("[data-theme-label]");
const themeMeta = document.querySelector('meta[name="theme-color"]');

const THEME_STORAGE_KEY = "eg-theme";

const weeklyHours = [
  { day: "Sunday", openMinutes: 12 * 60, closeMinutes: 20 * 60 },
  { day: "Monday", openMinutes: 13 * 60, closeMinutes: 20 * 60 },
  { day: "Tuesday", openMinutes: 13 * 60, closeMinutes: 22 * 60 },
  { day: "Wednesday", openMinutes: 13 * 60, closeMinutes: 22 * 60 },
  { day: "Thursday", openMinutes: 13 * 60, closeMinutes: 22 * 60 },
  { day: "Friday", openMinutes: 13 * 60, closeMinutes: 24 * 60 },
  { day: "Saturday", openMinutes: 12 * 60, closeMinutes: 24 * 60 },
];

function setHeaderElevation() {
  const isElevated = window.scrollY > 8;
  header?.setAttribute("data-elevate", String(isElevated));
}

function getSystemTheme() {
  return window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
}

function getInitialTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    saved = null;
  }
  if (saved === "light" || saved === "dark") return saved;
  return getSystemTheme();
}

function applyTheme(theme, { persist } = { persist: false }) {
  const safeTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = safeTheme;

  if (themeMeta instanceof HTMLMetaElement) {
    themeMeta.setAttribute("content", safeTheme === "light" ? "#E9E6E1" : "#040403");
  }

  const next = safeTheme === "light" ? "dark" : "light";
  if (themeToggle instanceof HTMLButtonElement) {
    themeToggle.setAttribute("aria-label", `Switch to ${next} mode`);
  }
  if (themeLabel) {
    themeLabel.textContent = next === "light" ? "Light" : "Dark";
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
    } catch {
    }
  }
}

function formatTime(minutesFromMidnight) {
  const minutes = ((minutesFromMidnight % 1440) + 1440) % 1440;
  const hours24 = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const ampm = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(mins).padStart(2, "0")} ${ampm}`;
}

function updateOpenStatus() {
  const el = document.querySelector("[data-status]");
  if (!(el instanceof HTMLElement)) return;

  const now = new Date();
  const today = weeklyHours[now.getDay()];
  if (!today) return;

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const isOpen = nowMinutes >= today.openMinutes && nowMinutes < today.closeMinutes;

  if (isOpen) {
    el.textContent = `Open now • Closes ${formatTime(today.closeMinutes >= 1440 ? 0 : today.closeMinutes)}`;
    el.setAttribute("data-state", "open");
    return;
  }

  el.textContent = `Closed now • Opens ${formatTime(today.openMinutes)}`;
  el.setAttribute("data-state", "closed");
}

function closeNav() {
  if (!navMenu || !navToggle) return;
  navMenu.setAttribute("data-open", "false");
  navToggle.setAttribute("aria-expanded", "false");
}

function toggleNav() {
  if (!navMenu || !navToggle) return;
  const isOpen = navMenu.getAttribute("data-open") === "true";
  navMenu.setAttribute("data-open", String(!isOpen));
  navToggle.setAttribute("aria-expanded", String(!isOpen));
}

navToggle?.addEventListener("click", toggleNav);
window.addEventListener("scroll", setHeaderElevation, { passive: true });
setHeaderElevation();
updateOpenStatus();
window.setInterval(updateOpenStatus, 60_000);

applyTheme(getInitialTheme());

themeToggle?.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const next = current === "light" ? "dark" : "light";
  applyTheme(next, { persist: true });
});

const prefers = window.matchMedia?.("(prefers-color-scheme: light)");
prefers?.addEventListener?.("change", () => {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    saved = null;
  }
  if (saved === "light" || saved === "dark") return;
  applyTheme(getSystemTheme());
});

document.addEventListener("click", (event) => {
  if (!navMenu || !navToggle) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  const clickedInside = navMenu.contains(target) || navToggle.contains(target);
  if (!clickedInside) closeNav();
});

navMenu?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.matches("a[href^='#']")) closeNav();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const form = document.getElementById("contact-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formEl = event.currentTarget;
  if (!(formEl instanceof HTMLFormElement)) return;

  const data = new FormData(formEl);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const topic = String(data.get("topic") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  const to =
    formEl.getAttribute("data-contact-email") ||
    "evolutiongames@gmail.com";

  const subject = encodeURIComponent(`[Website] ${topic}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
  );

  window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
});

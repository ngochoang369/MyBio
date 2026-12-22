import { L, onCleanup } from './dom';
import { profile, formatTime, safeStorageGet, safeStorageSet, nextFrame, getShareUrl } from './utils';
import { showToast } from './share';
const $ = (id: string): any => document.getElementById(id);

/* ---------- Theme ---------- */

export function initTheme() {
  const STORAGE_KEY = "ios_biolink_theme";
  const toggleBtn = $("themeToggleBtn");
  const saved = safeStorageGet(STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      m.removeAttribute("media");
      m.content = theme === "dark" ? "#0b0b0f" : "#ffffff";
    });
  }

  applyTheme(initialTheme);

  L(toggleBtn).addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-transition");
    setTimeout(() => root.classList.remove("theme-transition"), 450);
    applyTheme(next);
    safeStorageSet(STORAGE_KEY, next);
    showToast(next === "dark" ? "Đã bật Dark Mode" : "Đã bật Light Mode");
  });
}


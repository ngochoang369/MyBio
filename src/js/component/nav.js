const toggle = document.querySelector("#navToggle");
const menu = document.querySelector("#mobileMenu");
const behind = document.querySelectorAll("main, .site-footer");
const rows = menu.querySelectorAll("button.menu-row");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menu.inert = !open;
  behind.forEach((el) => (el.inert = open));
  document.documentElement.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (!open) rows.forEach((row) => row.setAttribute("aria-expanded", "false"));
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));

menu.addEventListener("click", (e) => {
  const row = e.target.closest("button.menu-row");
  if (row) {
    const open = row.getAttribute("aria-expanded") !== "true";
    rows.forEach((r) => r.setAttribute("aria-expanded", String(r === row && open)));
    return;
  }
  if (e.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

// Xoay ngang / phóng to màn hình: tự đóng menu
window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

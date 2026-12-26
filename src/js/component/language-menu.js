(() => {
  const PAGES = { en: ["English", "/"], vi: ["Tiếng Việt", "/vi/"] };
  const btn = document.querySelector(".btn-language, .language");
  if (!btn) return;

  const current = location.pathname.startsWith("/vi/") ? "vi" : "en";
  btn.querySelector(".current-language").textContent = PAGES[current][0];
  btn.setAttribute("aria-label", `Language: ${PAGES[current][0]}`);
  btn.setAttribute("aria-expanded", "false");
  btn.type = "button";

  const wrap = document.createElement("div");
  wrap.className = "lang-picker";
  btn.before(wrap);
  const menu = document.createElement("ul");
  menu.className = "lang-menu";
  menu.hidden = true;
  wrap.append(menu, btn);

  for (const [code, [name, url]] of Object.entries(PAGES)) {
    const li = document.createElement("li");
    const item = document.createElement("button");
    item.type = "button";
    item.lang = code;
    item.textContent = name;
    item.setAttribute("aria-current", String(code === current));
    item.addEventListener("click", () => location.assign(url));
    li.append(item);
    menu.append(li);
  }

  const toggle = (open) => {
    menu.hidden = !open;
    wrap.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => toggle(menu.hidden));
  document.addEventListener("click", (e) => wrap.contains(e.target) || toggle(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));
})();

/* FAB: menu liên hệ nhanh + nút lên đầu trang */
export function initFab() {
  var menu = document.getElementById("fabMenu");
  var mainBtn = document.getElementById("fabMainBtn") as HTMLElement;
  var topBtn = document.getElementById("fabTopBtn");

  // Đổi các đường dẫn này cho đúng kênh của bạn
  var ACTIONS: Record<string, string> = {
    discord: "https://discord.gg/hR6nAkBKyt",
    tiktok: "https://www.tiktok.com/@regish.dev",
    contact: "https://discord.gg/hR6nAkBKyt" // ví dụ đổi thành "mailto:ban@example.com"
  };

  if (menu && mainBtn) {
    var setOpen = function (open) {
      menu.classList.toggle("open", open);
      mainBtn.setAttribute("aria-expanded", String(open));
      mainBtn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    };
    mainBtn.setAttribute("aria-expanded", "false");

    mainBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!menu.classList.contains("open"));
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target as Node)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });

    menu.querySelectorAll<HTMLElement>("[data-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var url = ACTIONS[btn.dataset.action];
        setOpen(false);
        if (!url) return;
        if (/^https?:/i.test(url)) window.open(url, "_blank", "noopener,noreferrer");
        else window.location.href = url;
      });
    });
  }

  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

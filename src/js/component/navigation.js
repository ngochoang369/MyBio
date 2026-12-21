<<<<<<< HEAD
/* FAB: menu liên hệ nhanh + nút lên đầu trang */
(function () {
  var menu = document.getElementById("fabMenu");
  var mainBtn = document.getElementById("fabMainBtn");
  var topBtn = document.getElementById("fabTopBtn");

  // Đổi các đường dẫn này cho đúng kênh của bạn
  var ACTIONS = {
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
      if (!menu.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });

    menu.querySelectorAll("[data-action]").forEach(function (btn) {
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
})();
=======
(function() {
  const menu = document.getElementById('fabMenu');
  const mainBtn = document.getElementById('fabMainBtn');
  if (!menu || !mainBtn) return;
  const ACTIONS = {
    discord: 'https://discord.gg/hR6nAkBKyt',
    tiktok: 'https://www.tiktok.com/@regish.dev',
    contact: 'mailto:email-cua-ban@example.com'
  };
  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    mainBtn.setAttribute('aria-expanded', String(open));
  };
  mainBtn.setAttribute('aria-expanded', 'false');
  mainBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!menu.classList.contains('open'));
  });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  menu.querySelectorAll('[data-action]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const url = ACTIONS[btn.dataset.action];
      setOpen(false);
      if (!url) return;
      url.startsWith('http') ? window.open(url, '_blank', 'noopener') : (location.href = url);
    })
  );
})();
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c

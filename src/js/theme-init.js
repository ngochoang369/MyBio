/* Chạy sớm (không defer) để áp theme trước khi vẽ trang → không bị chớp sai màu */
(function () {
  try {
    var saved = localStorage.getItem("ios_biolink_theme");
    var dark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", saved || (dark ? "dark" : "light"));
  } catch (e) {}
})();

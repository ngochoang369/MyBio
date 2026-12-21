(function() {
  function detectDevTools() {
    const threshold = 160;
    const widthThreshold = window.outerWidth - window.innerWidth > threshold;
    const heightThreshold = window.outerHeight - window.innerHeight > threshold;
    if (widthThreshold || heightThreshold) {
      document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;color:var(--text-primary);background:var(--bg);"><div><h1>Cảnh báo bảo mật</h1><p>Vui lòng không mở công cụ nhà phát triển.</p><p>Trang sẽ tải lại sau 3 giây.</p></div></div>';
      setTimeout(function() {
        location.reload();
      }, 3000);
    }
  }
  document.addEventListener('keydown', function(e) {
    if (e.keyCode === 123) { e.preventDefault(); return false; }
    if (e.ctrlKey && e.shiftKey && e.keyCode === 73) { e.preventDefault(); return false; }
    if (e.ctrlKey && e.shiftKey && e.keyCode === 74) { e.preventDefault(); return false; }
    if (e.ctrlKey && e.shiftKey && e.keyCode === 67) { e.preventDefault(); return false; }
    if (e.ctrlKey && e.keyCode === 85) { e.preventDefault(); return false; }
  });
  document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
  });
  setInterval(detectDevTools, 1000);
  if (typeof ENV !== 'undefined' && ENV.APP_ENV === 'production') {
    console.log = function() {};
    console.warn = function() {};
    console.error = function() {};
  }
})();
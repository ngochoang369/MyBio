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
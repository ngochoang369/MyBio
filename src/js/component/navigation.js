(function() {
  var fabMenu = document.getElementById('fabMenu');
  var fabMainBtn = document.getElementById('fabMainBtn');

  if (fabMainBtn && fabMenu) {
    fabMainBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = fabMenu.classList.toggle('open');
      var icon = this.querySelector('svg');
      if (isOpen) {
        icon.innerHTML = '<path d="M6 6l12 12M6 18L18 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
      } else {
        icon.innerHTML = '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
      }
    });

    document.addEventListener('click', function(e) {
      if (!fabMenu.contains(e.target)) {
        fabMenu.classList.remove('open');
      }
    });

    var addBtn = fabMenu.querySelector('[data-action="add"]');
    if (addBtn) {
      addBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        fabMenu.classList.remove('open');
        if (typeof window.showAddTxOverlay === 'function') window.showAddTxOverlay();
      });
    }

    var budgetBtn = fabMenu.querySelector('[data-action="budget"]');
    if (budgetBtn) {
      budgetBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        fabMenu.classList.remove('open');
        if (typeof window.showBudgetSection === 'function') window.showBudgetSection();
      });
    }

    var contactBtn = fabMenu.querySelector('[data-action="contact"]');
    if (contactBtn) {
      contactBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        fabMenu.classList.remove('open');
        location.href = '/contact';
      });
    }
  }
})();

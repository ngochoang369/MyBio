(function() {
  var sidebarToggle = document.getElementById("sidebarToggle");
  var sidebarClose = document.getElementById("sidebarClose");
  var sidebar = document.getElementById("sidebar");
  var sidebarOverlay = document.getElementById("sidebarOverlay");
  
  function openSidebar() {
    if (sidebar) sidebar.classList.add("show");
    if (sidebarOverlay) sidebarOverlay.classList.add("show");
    document.body.classList.add("sidebar-open");
  }
  
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("show");
    if (sidebarOverlay) sidebarOverlay.classList.remove("show");
    document.body.classList.remove("sidebar-open");
  }
  
  if (sidebarToggle) sidebarToggle.addEventListener("click", openSidebar);
  if (sidebarClose) sidebarClose.addEventListener("click", closeSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebar);
  
  var sidebarItems = document.querySelectorAll('.sidebar__item');
  for (var i = 0; i < sidebarItems.length; i++) {
    sidebarItems[i].addEventListener('click', function() {
      if (window.innerWidth < 768) closeSidebar();
    });
  }
  

  
  var NAV_HTML = '<nav class="bnav" aria-label="Điều hướng chính" id="bottomNav">' +
    '<a href="/home" class="bnav__item" id="nav-home">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-6h-6v6H5a2 2 0 0 1-2-2z"/></svg>' +
    '<span>Trang chủ</span></a>' +
    
    '<a href="#transactions" class="bnav__item" id="nav-transactions" data-action="transactions">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>' +
    '<span>Giao dịch</span></a>' +
    
    '<a href="#scan" class="bnav__item" id="nav-scan" data-action="scan">' +
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9V6.5C2 4.01 4.01 2 6.5 2H9"/><path d="M15 2H17.5C19.99 2 22 4.01 22 6.5V9"/><path d="M22 16V17.5C22 19.99 19.99 22 17.5 22H16"/><path d="M9 22H6.5C4.01 22 2 19.99 2 17.5V15"/><g opacity="0.4"><path d="M17 9.5V14.5C17 16.5 16 17.5 14 17.5H10C8 17.5 7 16.5 7 14.5V9.5C7 7.5 8 6.5 10 6.5H14C16 6.5 17 7.5 17 9.5Z"/><path d="M19 12H5"/></g></svg>' +
    '<span>Quét hoá đơn</span></a>' +
    
    '<a href="/zyinh" class="bnav__item" id="nav-zyinh" data-action="zyinh">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
    '<span>Zyinh AI</span></a>' +
    
    '<a href="/profile" class="bnav__item" id="nav-profile">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0"/></svg>' +
    '<span>Cá nhân</span></a>' +
    '</nav>';
  
  function activateTab(activeId) {
    var items = document.querySelectorAll('.bnav__item');
    for (var i = 0; i < items.length; i++) {
      items[i].classList.remove('is-active');
    }
    var activeItem = document.getElementById('nav-' + activeId);
    if (activeItem) activeItem.classList.add('is-active');
  }
  
  function bindEvents() {
    var scanTab = document.querySelector('.bnav__item[data-action="scan"]');
    if (scanTab) {
        scanTab.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.showScanOverlay === 'function') {
                var overlay = document.getElementById('scanOverlay');
                if (overlay && overlay.classList.contains('show')) {
                    window.hideScanOverlay();
                } else {
                    var allTabs = document.querySelectorAll('.bnav__item');
                    for (var i = 0; i < allTabs.length; i++) allTabs[i].classList.remove('is-active');
                    this.classList.add('is-active');
                    window.showScanOverlay();
                }
            }
        });
    }

    var transactionsTab = document.querySelector('.bnav__item[data-action="transactions"]');
    if (transactionsTab) {
        transactionsTab.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.showTransactionsOverlay === 'function') {
                var overlay = document.getElementById('txovOverlay');
                if (overlay && overlay.classList.contains('show')) {
                    window.hideTransactionsOverlay();
                } else {
                    document.querySelectorAll('.bnav__item').forEach(function(t) { t.classList.remove('is-active'); });
                    this.classList.add('is-active');
                    window.showTransactionsOverlay();
                }
            }
        });
    }
    var pageTabs = document.querySelectorAll('.bnav__item:not([data-action])');
    for (var j = 0; j < pageTabs.length; j++) {
        pageTabs[j].addEventListener('click', function() {
          if (typeof window.hideScanOverlay === 'function') window.hideScanOverlay();
          if (typeof window.hideTransactionsOverlay === 'function') window.hideTransactionsOverlay();
          if (typeof window.hideBudgetSection === 'function') window.hideBudgetSection();
        });
    }
  }
  
  window.renderBottomNav = function(activeId) {
    var existing = document.querySelector('.bnav');
    if (existing) existing.remove();
    
    var temp = document.createElement('div');
    temp.innerHTML = NAV_HTML;
    var navElement = temp.firstChild;
    document.body.appendChild(navElement);
    
    activateTab(activeId);
    bindEvents();
  };
})();

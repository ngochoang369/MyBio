(function() {
    'use strict';

    function init() {
        const elements = {
            triggerBtn: document.getElementById('searchTriggerBtn'),
            overlay: document.getElementById('searchOverlay'),
            card: document.getElementById('searchOverlayCard'),
            input: document.getElementById('searchOverlayInput'),
            clearBtn: document.getElementById('clearSearchBtn'),
            closeBtn: document.getElementById('closeSearchOverlay'),
            results: document.getElementById('searchOverlayResults')
        };
        
        let initialRect = null;
        
        const missing = Object.entries(elements)
            .filter(([, el]) => !el)
            .map(([key]) => key);

        if (missing.length > 0) {
            console.error('[Search] Thiếu DOM elements:', missing.join(', '));
            return;
        }

        if (!window.apps || !Array.isArray(window.apps)) {
            console.warn('[Search] window.apps chưa có, đợi sự kiện appsReady...');
            window.addEventListener('appsReady', function handler(e) {
                window.removeEventListener('appsReady', handler);
                init();
            });
            return;
        }

        function levenshtein(a, b) {
            const aLen = a.length, bLen = b.length;
            if (aLen === 0) return bLen;
            if (bLen === 0) return aLen;
            const matrix = Array.from({ length: bLen + 1 }, (_, i) => [i]);
            for (let j = 0; j <= aLen; j++) matrix[0][j] = j;
            for (let i = 1; i <= bLen; i++) {
                for (let j = 1; j <= aLen; j++) {
                    const cost = b[i - 1] === a[j - 1] ? 0 : 1;
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j - 1] + cost
                    );
                }
            }
            return matrix[bLen][aLen];
        }

        function similarity(str1, str2) {
            const s1 = str1.toLowerCase();
            const s2 = str2.toLowerCase();
            const dist = levenshtein(s1, s2);
            const maxLen = Math.max(s1.length, s2.length);
            return maxLen === 0 ? 1 : 1 - dist / maxLen;
        }

        function fuzzySearch(query, appsArray) {
            if (!query.trim()) return appsArray;
            const q = query.toLowerCase().trim();
            const results = [];

            appsArray.forEach(app => {
                let maxSim = 0;

                const nameSim = similarity(q, app.name);
                if (nameSim > maxSim) maxSim = nameSim;

                if (app.developer) {
                    const devSim = similarity(q, app.developer);
                    if (devSim > maxSim) maxSim = devSim;
                }

                if (Array.isArray(app.hashtags)) {
                    app.hashtags.forEach(tag => {
                        const tagSim = similarity(q, tag.replace('#', ''));
                        if (tagSim > maxSim) maxSim = tagSim;
                    });
                }

                let hasAliasMatch = false;
                if (Array.isArray(app.aliases)) {
                    app.aliases.forEach(alias => {
                        const aliasSim = similarity(q, alias);
                        if (aliasSim > maxSim) maxSim = aliasSim;
                        if (alias.toLowerCase().includes(q)) hasAliasMatch = true;
                    });
                }

                if (maxSim >= 0.4 ||
                    app.name.toLowerCase().includes(q) ||
                    (app.developer && app.developer.toLowerCase().includes(q)) ||
                    hasAliasMatch) {
                    results.push({ app, similarity: maxSim });
                }
            });

            results.sort((a, b) => b.similarity - a.similarity);
            return results.map(r => r.app);
        }

        // ===== 6. Hiển thị kết quả =====
        function displayResults(filteredApps) {
            if (!elements.results) return;

            if (filteredApps.length === 0) {
                elements.results.innerHTML = `
                    <p style="text-align:center;color:var(--text-tertiary);padding:40px;">
                        <i class='bx bx-search-alt' style="font-size:24px;"></i><br>
                        Không tìm thấy kết quả!
                    </p>`;
                return;
            }

            elements.results.innerHTML = filteredApps.map(app => `
                <div class="search-result-item" data-id="${app.id}">
                    <img src="${app.icon}" alt="${app.name}"
                         onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2232%22 height=%2232%22%3E%3Crect width=%2232%22 height=%2232%22 rx=%228%22 fill=%22%23ccc%22/%3E%3C/svg%3E'">
                    <div class="search-result-info">
                        <div class="search-result-name">${app.name}</div>
                        <div class="search-result-dev">${app.developer}</div>
                    </div>
                    <i class='bx bx-chevron-right' style="color:var(--text-tertiary);"></i>
                </div>
            `).join('');
            
            elements.results.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', function() {
                    const id = parseInt(this.dataset.id);
                    const app = window.apps.find(a => a.id === id);
                    if (app) {
                        if (typeof window.openModal === 'function') {
                            window.openModal(app);
                            closeOverlay();
                        } else {
                            console.warn('openModal chưa sẵn sàng');
                        }
                    }
                });
            });
        }

        function openOverlay() {
            if (elements.triggerBtn) {
                const rect = elements.triggerBtn.getBoundingClientRect();
                initialRect = {
                    top: rect.top,
                    left: rect.left,
                    width: rect.width,
                    height: rect.height
                };
            } else {
                initialRect = {
                    top: window.innerHeight / 2 - 22,
                    left: window.innerWidth / 2 - 22,
                    width: 44,
                    height: 44
                };
            }

            elements.card.style.transition = 'none';
            elements.card.style.top = initialRect.top + 'px';
            elements.card.style.left = initialRect.left + 'px';
            elements.card.style.width = initialRect.width + 'px';
            elements.card.style.height = initialRect.height + 'px';
            elements.card.style.margin = '0';
            elements.card.style.borderRadius = '50%';
            elements.card.style.opacity = '0';
            elements.card.style.transform = 'scale(0.3)';
            elements.input.value = '';
            elements.clearBtn.style.display = 'none';
            displayResults(window.apps);
            elements.card.offsetHeight;
            elements.overlay.classList.add('active');
            elements.overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            elements.card.style.transition = '';
            requestAnimationFrame(function() {
                elements.card.style.top = '0';
                elements.card.style.left = '0';
                elements.card.style.width = '100vw';
                elements.card.style.height = '100dvh';
                elements.card.style.margin = '0';
                elements.card.style.borderRadius = '0';
                elements.card.style.opacity = '1';
                elements.card.style.transform = 'scale(1)';
                elements.card.style.overflow = 'auto';
                setTimeout(function() {
                    elements.input.focus();
                }, 300);
            });
        }

        function closeOverlay() {
            if (!initialRect) return;
            elements.card.style.top = initialRect.top + 'px';
            elements.card.style.left = initialRect.left + 'px';
            elements.card.style.width = initialRect.width + 'px';
            elements.card.style.height = initialRect.height + 'px';
            elements.card.style.margin = '0';
            elements.card.style.borderRadius = '50%';
            elements.card.style.opacity = '0';
            elements.card.style.transform = 'scale(0.3)';
            elements.card.style.overflow = 'hidden';

            function onTransitionEnd(e) {
                if (e.propertyName === 'width') {
                    elements.card.removeEventListener('transitionend', onTransitionEnd);
                    elements.overlay.classList.remove('active');
                    elements.overlay.setAttribute('aria-hidden', 'true');
                    document.body.style.overflow = '';
                }
            }

            elements.card.addEventListener('transitionend', onTransitionEnd);

            setTimeout(function() {
                elements.card.removeEventListener('transitionend', onTransitionEnd);
                elements.overlay.classList.remove('active');
                elements.overlay.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }, 600);
        }

        // ===== 9. Gán sự kiện =====
        elements.triggerBtn.addEventListener('click', openOverlay);
        elements.closeBtn.addEventListener('click', closeOverlay);
        elements.overlay.addEventListener('click', function(e) {
            if (e.target === elements.overlay) closeOverlay();
        });
        elements.input.addEventListener('input', function() {
            const query = elements.input.value;
            elements.clearBtn.style.display = query ? 'flex' : 'none';
            displayResults(fuzzySearch(query, window.apps));
        });
        elements.clearBtn.addEventListener('click', function() {
            elements.input.value = '';
            elements.clearBtn.style.display = 'none';
            elements.input.focus();
            displayResults(window.apps);
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && elements.overlay.classList.contains('active')) {
                closeOverlay();
            }
        });

        window.openSearchOverlay = openOverlay;
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
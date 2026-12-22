'use client';

import { useEffect } from 'react';
import { initTheme } from '@/lib/theme';
import { initMusicPlayer } from '@/lib/music';
import { initShareModal } from '@/lib/share';
import { initRippleEffect, initScrollReveal, initParallaxAndCursor, initLoader } from '@/lib/effects';
import { initFab } from '@/lib/fab';

export function useBioLink() {
  useEffect(() => {
    // Chặn gắn sự kiện hai lần (React Strict Mode chạy effect 2 lần khi dev)
    const root = document.querySelector<HTMLElement>('.app-shell');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';
    [initLoader, initTheme, initMusicPlayer, initShareModal, initRippleEffect, initScrollReveal, initParallaxAndCursor, initFab].forEach((init) => init());
  }, []);
}

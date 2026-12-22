'use client';

import { useEffect } from 'react';
import { disposeAll } from '@/lib/dom';
import { initTheme } from '@/lib/theme';
import { initMusicPlayer } from '@/lib/music';
import { initShareModal } from '@/lib/share';
import { initRippleEffect, initScrollReveal, initParallaxAndCursor, initLoader } from '@/lib/effects';

export function useBioLink() {
  useEffect(() => {
    [initLoader, initTheme, initMusicPlayer, initShareModal, initRippleEffect, initScrollReveal, initParallaxAndCursor].forEach((init) => init());
    return disposeAll; // gỡ listener, observer, timer, âm thanh khi rời trang / Strict Mode
  }, []);
}

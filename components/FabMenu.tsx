'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import SocialIcon from '@/components/SocialIcon';
import { SOCIAL_BY_ID } from '@/lib/socials';

// Đổi liên kết "Hỗ trợ" tại đây (ví dụ "mailto:ban@example.com")
const CONTACT_URL = SOCIAL_BY_ID.discord.url;

const ITEMS = [
  { label: 'Discord', aria: 'Discord', url: SOCIAL_BY_ID.discord.url, icon: 'discord' as const },
  { label: 'Tik Tok', aria: 'TikTok', url: SOCIAL_BY_ID.tiktok.url, icon: 'tiktok' as const },
  { label: 'Hỗ trợ', aria: 'Hỗ trợ', url: CONTACT_URL, icon: null },
];

export default function FabMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const go = (url: string) => {
    setOpen(false);
    if (/^https?:/i.test(url)) window.open(url, '_blank', 'noopener,noreferrer');
    else window.location.href = url;
  };

  return (
    <div className="fab">
      <div ref={menuRef} className={`fab-menu fab-socials${open ? ' open' : ''}`} id="fabMenu">
        <div className="fab-menu__items">
          {ITEMS.map((it) => (
            <button key={it.label} type="button" className="fab-menu__item" aria-label={it.aria} onClick={() => go(it.url)}>
              {it.icon ? (
                <SocialIcon id={it.icon} size={24} />
              ) : (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              )}
              <span>{it.label}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="fab-menu__main"
          id="fabMainBtn"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
      <div className="fab-menu fab-noho">
        <Link href="/agents" className="fab-menu__main" id="fabTopBtn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="/img/rbg-noho.webp" alt="" width="52" height="52" />
        </Link>
      </div>
    </div>
  );
}

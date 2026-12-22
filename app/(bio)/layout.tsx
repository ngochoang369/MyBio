import '@/styles/base.css';
import '@/styles/main.css';
import '@/styles/component/overlay/overlay.css';
import '@/styles/layout/header.css';
import '@/styles/utils.css';
import '@/styles/layout/fab.css';
import '@/styles/component/cursor.css';
import '@/styles/layout/loader.css';
import type { ReactNode } from 'react';

// CSS của trang BioLink nằm ở đây (không đặt ở root layout để không đè lên CSS của /noho)
export default function BioLayout({ children }: { children: ReactNode }) {
  return children;
}

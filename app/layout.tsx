import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://regish.online'),
  title: 'Ngọc Hoàng — Product Designer & Creative Developer',
  description: 'Trang BioLink cá nhân của Ngọc Hoàng — Product Designer & Creative Developer tại TP. Hồ Chí Minh.',
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', title: 'Ngọc Hoàng — Product Designer & Creative Developer', description: 'Kết nối mạng xã hội, dự án nổi bật', url: '/', images: [{ url: '/img/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/img/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/img/Logo(512x512).jpg', type: 'image/png' },
    ],
    apple: '/img/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0f' },
  ],
};

const themeInit = "/* Chạy sớm (không defer) để áp theme trước khi vẽ trang → không bị chớp sai màu */\n(function () {\n  try {\n    var saved = localStorage.getItem(\"ios_biolink_theme\");\n    var dark = window.matchMedia && matchMedia(\"(prefers-color-scheme: dark)\").matches;\n    document.documentElement.setAttribute(\"data-theme\", saved || (dark ? \"dark\" : \"light\"));\n  } catch (e) {}\n})();\n";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}

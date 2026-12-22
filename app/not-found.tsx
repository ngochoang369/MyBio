import Link from 'next/link';
export const metadata = { title: "404 — Không tìm thấy trang", robots: { index: false } };
const css = "\n    body{margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;font-family:-apple-system,BlinkMacSystemFont,\"Inter\",system-ui,sans-serif;background:#f8f9fa;color:#1d1d1f}\n    @media (prefers-color-scheme: dark){body{background:#0a0a0c;color:#f5f5f7}}\n    h1{font-size:4rem;margin:0}\n    a{display:inline-block;margin-top:16px;padding:10px 22px;border-radius:999px;background:#007aff;color:#fff;text-decoration:none;font-weight:600}\n  ";

export default function NotFound() {
  return (
    <>
<style dangerouslySetInnerHTML={{ __html: css }} />

  <main>
    <h1>404</h1>
    <p>Trang bạn tìm không tồn tại.</p>
    <Link href="/">Về trang chủ</Link>
  </main>

    </>
  );
}

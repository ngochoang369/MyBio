export const profile = {
  name: "Ngọc Hoàng",
  username: "@devregish369_",
  bio: "Thiết kế sản phẩm & Backend & Android. Đam mê tối giản và trải nghiệm người dùng mượt mà.",
  profileUrl: "https://regish.online/",
  music: {
    title: "YÊU BẰNG MẮT - ĐÌNH DŨNG | OFFICIAL MUSIC VIDEO",
    artist: "@dinhdungofficial",
    cover: "/img/yeubangmat.jpg",
    audioSrc: "/audio/audio.mp3"
  }
};

/* ---------- Tiện ích ---------- */

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeStorageSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    // Bỏ qua khi trình duyệt chặn storage
  }
}

// Chờ 2 khung hình để trình duyệt kịp tính style sau khi bỏ [hidden] → transition chạy đúng
export function nextFrame(cb) {
  requestAnimationFrame(() => requestAnimationFrame(cb));
}

// URL gọn để chia sẻ / tạo QR (bỏ query và hash)
export function getShareUrl() {
  return window.location.protocol.startsWith("http")
    ? window.location.origin + window.location.pathname
    : profile.profileUrl;
}


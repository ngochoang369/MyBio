<<<<<<< HEAD
/* ==========================================================================
   MyBio — app.js
   Nội dung (bio, liên kết, nổi bật) nằm trực tiếp trong index.html để bot
   và bản xem trước link đọc được. File này chỉ lo phần tương tác.
   ========================================================================== */

const profile = {
  name: "Ngọc Hoàng",
  username: "@devregish369_",
  bio: "Thiết kế sản phẩm & Backend & Android. Đam mê tối giản và trải nghiệm người dùng mượt mà.",
  profileUrl: "https://regish.online/",

  music: {
    title: "Ambient Chill",
    artist: "Ngọc Hoàng · Synth",
    cover: "./public/img/music.jpg",
    // Muốn phát file nhạc thật: bỏ file vào public/audio/ rồi điền đường dẫn,
    // ví dụ "./public/audio/audio.mp3" (chỉ dùng nhạc bạn có bản quyền) và đổi title/artist.
    // Để trống → trình phát dùng nhạc nền tổng hợp bằng Web Audio API.
    audioSrc: ""
  }
};

/* ---------- Tiện ích ---------- */
=======
const profile = {
  name: "Ngọc Hoàng",
  username: "@devregish369_",
  avatar: "/public/img/noho.png",
  bio: "Thiết kế sản phẩm & Backend & Android. Đam mê tối giản và trải nghiệm người dùng mượt mà.",
  location: "TP. Hồ Chí Minh, Việt Nam",
  profileUrl: "https://regish.online/",
  footerText: "Copyright NgocHoang © 2022-2026. All rights reserved.",

  stats: [
    { label: "Người theo dõi", value: "23.8K", trend: "+12%", icon: "users" },
    { label: "Lượt xem hồ sơ", value: "148.2K", trend: "+18%", icon: "eye" },
  ],

  music: {
    title: "YÊU BẰNG MẮT - ĐÌNH DŨNG | OFFICIAL MUSIC VIDEO ",
    artist: "@dinhdungofficial",
    cover: "/public/img/music.jpg",
    // Đặt đường dẫn file MP3 thực tế (ví dụ: "assets/music.mp3").
    // Nếu chưa có file MP3, trình phát tự động dùng bộ tổng hợp âm thanh Web Audio API êm dịu.
    audioSrc: "/public/audio/audio.mp3"
  },

  featured: [
    {
      title: "NohoAI",
      description: "Đang phát triển.",
      image: "/public/img/featured-glass.png",
      url: "#",
      badge: "Featured",
      cta: "Khám phá"
    }
  ],

  quickSocials: [
    // { title: "Instagram", url: "https://instagram.com/", icon: "instagram" },
    // { title: "Facebook", url: "https://facebook.com/", icon: "facebook" },
    { title: "TikTok", url: "https://tiktok.com/@regish.dev", icon: "tiktok" },
    { title: "YouTube", url: "https://youtube.com/@devregish", icon: "youtube" },
    // { title: "GitHub", url: "https://github.com/", icon: "github" }
  ],

  links: [
    {
      title: "TikTok",
      description: "",
      url: "https://www.tiktok.com/@regish.dev",
      icon: "tiktok",
      badge: "",
      color: "linear-gradient(135deg, #111111, #2E2E32)"
    },
    {
      title: "YouTube",
      description: "",
      url: "https://youtube.com/@devregish",
      icon: "youtube",
      badge: "",
      color: "linear-gradient(135deg, #FF0000, #FF4D4D)"
    },
    {
      title: "Discord",
      description: "RegisH Studio",
      url: "https://discord.gg/hR6nAkBKyt",
      icon: "discord",
      badge: "",
      color: "linear-gradient(135deg, #007aff 0%, #2D40F8 100%)"
    }
  ]
};

const ICONS = {
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.3-.04-1.31-.12-2.49-.12-2.46 0-4.15 1.5-4.15 4.26v2.34H7.38v3.2h2.77V22h3.35z"/></svg>`,
  discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.96a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.26 8.26 0 0 0 4.76 1.5V6.79a4.85 4.85 0 0 1-1-.1z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1-5.2 3.1z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 4.66a1.5 1.5 0 0 0-1.64-.26L3.36 11.4a1.5 1.5 0 0 0 .08 2.8l4.18 1.4 1.65 5.15a1.2 1.2 0 0 0 2.02.45l2.36-2.42 4.1 3.02a1.5 1.5 0 0 0 2.36-.92l2.12-14.6a1.5 1.5 0 0 0-.29-1.62zM9.4 14.95l8.33-7.33-6.64 8.53-.38 2.72-1.31-3.92z"/></svg>`,
  zalo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><polyline points="22,6 12,13 2,6"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`
};

function sanitizeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return "#";
  const trimmed = rawUrl.trim();
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) {
    return trimmed;
  }
  return "#";
}

function isExternalHttp(url) {
  return /^https?:\/\//i.test(url);
}
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch {
<<<<<<< HEAD
    // Bỏ qua khi trình duyệt chặn storage
  }
}

// Chờ 2 khung hình để trình duyệt kịp tính style sau khi bỏ [hidden] → transition chạy đúng
function nextFrame(cb) {
  requestAnimationFrame(() => requestAnimationFrame(cb));
}

// URL gọn để chia sẻ / tạo QR (bỏ query và hash)
function getShareUrl() {
  return window.location.protocol.startsWith("http")
    ? window.location.origin + window.location.pathname
    : profile.profileUrl;
}

/* ---------- Theme ---------- */

=======
    // Ignore storage restrictions
  }
}

function renderProfile() {
  document.getElementById("profileName").textContent = profile.name;
  document.getElementById("profileUsername").textContent = profile.username;
  document.getElementById("topBarTitle").textContent = profile.username;
  document.getElementById("profileBio").textContent = profile.bio;
  document.getElementById("profileLocation").textContent = profile.location;
  document.getElementById("footerText").textContent = profile.footerText;
  
  const avatarEl = document.getElementById("profileAvatar");
  avatarEl.src = profile.avatar;
  avatarEl.alt = `Ảnh đại diện của ${profile.name}`;
  
  // Quick Socials
  const quickContainer = document.getElementById("quickSocials");
  const quickFrag = document.createDocumentFragment();
  profile.quickSocials.forEach((item) => {
    const safeUrl = sanitizeUrl(item.url);
    const a = document.createElement("a");
    a.className = "quick-social-btn ripple-target";
    a.href = safeUrl;
    a.title = item.title;
    a.setAttribute("aria-label", item.title);
    if (isExternalHttp(safeUrl)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.innerHTML = ICONS[item.icon] || ICONS.globe;
    quickFrag.appendChild(a);
  });
  quickContainer.appendChild(quickFrag);
  
  // Stats
  const statsContainer = document.getElementById("statsGrid");
  const statsFrag = document.createDocumentFragment();
  profile.stats.forEach((stat) => {
    const card = document.createElement("div");
    card.className = "stat-card";
    const resolvedVal = stat.value === "auto" ? String(profile.links.length) : stat.value;
    card.innerHTML = `
      <div class="stat-top">
        <span class="stat-icon" aria-hidden="true">${ICONS[stat.icon] || ICONS.activity}</span>
        <span class="stat-value">${resolvedVal}</span>
        <span class="stat-trend">${stat.trend}</span>
      </div>
      <div class="stat-label">${stat.label}</div>
    `;
    statsFrag.appendChild(card);
  });
  statsContainer.appendChild(statsFrag);
  
  // Featured Cards
  const featuredContainer = document.getElementById("featuredGrid");
  const featFrag = document.createDocumentFragment();
  profile.featured.forEach((item) => {
    const safeUrl = sanitizeUrl(item.url);
    const card = document.createElement("a");
    card.className = "featured-card ripple-target";
    card.href = safeUrl;
    if (isExternalHttp(safeUrl)) {
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }
    card.innerHTML = `
      <div class="featured-media">
        <img src="${item.image}" alt="${item.title}" class="featured-img" loading="lazy" />
        <div class="featured-gradient" aria-hidden="true"></div>
        <span class="featured-badge">${item.badge}</span>
      </div>
      <div class="featured-body">
        <div class="featured-text">
          <h3 class="featured-title">${item.title}</h3>
          <p class="featured-desc">${item.description}</p>
        </div>
        <span class="featured-cta">${item.cta}</span>
      </div>
    `;
    featFrag.appendChild(card);
  });
  featuredContainer.appendChild(featFrag);
  
  // BioLinks (iOS Settings Style)
  const linksContainer = document.getElementById("linksList");
  const linksFrag = document.createDocumentFragment();
  document.getElementById("linksCountLabel").textContent = `${profile.links.length} kênh`;
  
  profile.links.forEach((link) => {
    const safeUrl = sanitizeUrl(link.url);
    const a = document.createElement("a");
    a.className = "link-item ripple-target";
    a.setAttribute("role", "listitem");
    a.href = safeUrl;
    if (isExternalHttp(safeUrl)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    
    let badgeHtml = "";
    if (link.badge) {
      const badgeClass = link.badge.toUpperCase() === "HOT" ? "badge-hot" : "badge-new";
      badgeHtml = `<span class="link-badge ${badgeClass}">${link.badge}</span>`;
    }
    
    a.innerHTML = `
      <span class="link-icon-box" style="background: ${link.color}" aria-hidden="true">
        ${ICONS[link.icon] || ICONS.globe}
      </span>
      <span class="link-content">
        <span class="link-title-row">
          <span class="link-title">${link.title}</span>
          ${badgeHtml}
        </span>
        <span class="link-desc">${link.description}</span>
      </span>
      <span class="link-chevron" aria-hidden="true">${ICONS.chevron}</span>
    `;
    linksFrag.appendChild(a);
  });
  linksContainer.appendChild(linksFrag);
}

>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
function initTheme() {
  const STORAGE_KEY = "ios_biolink_theme";
  const toggleBtn = document.getElementById("themeToggleBtn");
  const saved = safeStorageGet(STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");
<<<<<<< HEAD

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.removeAttribute("media");
      m.content = theme === "dark" ? "#0b0b0f" : "#ffffff";
    });
  }

  applyTheme(initialTheme);

  toggleBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-transition");
    setTimeout(() => root.classList.remove("theme-transition"), 450);
=======
  
  function applyTheme(theme) {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    setTimeout(() => root.classList.remove("theme-transition"), 450);
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
  }
  
  applyTheme(initialTheme);
  
  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    applyTheme(next);
    safeStorageSet(STORAGE_KEY, next);
    showToast(next === "dark" ? "Đã bật Dark Mode" : "Đã bật Light Mode");
  });
}

<<<<<<< HEAD
/* ---------- Trình phát nhạc ---------- */

=======
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
function initMusicPlayer() {
  const playerCard = document.getElementById("musicPlayer");
  const playBtn = document.getElementById("musicPlayBtn");
  const progressSlider = document.getElementById("musicProgress");
  const volumeSlider = document.getElementById("musicVolume");
  const muteBtn = document.getElementById("musicMuteBtn");
  const currentTimeEl = document.getElementById("musicCurrentTime");
  const durationEl = document.getElementById("musicDuration");
  const modeTag = document.getElementById("musicModeTag");
<<<<<<< HEAD

  const dynamicPill = document.getElementById("dynamicMusicPill");
  const pillPlayBtn = document.getElementById("pillPlayBtn");

  document.getElementById("musicTitle").textContent = profile.music.title;
  document.getElementById("musicArtist").textContent = profile.music.artist;
  document.getElementById("musicCover").src = profile.music.cover;

=======
  
  const dynamicPill = document.getElementById("dynamicMusicPill");
  const pillPlayBtn = document.getElementById("pillPlayBtn");
  
  document.getElementById("musicTitle").textContent = profile.music.title;
  document.getElementById("musicArtist").textContent = profile.music.artist;
  document.getElementById("musicCover").src = profile.music.cover;
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  if (dynamicPill) {
    document.getElementById("pillTitle").textContent = profile.music.title;
    document.getElementById("pillArtist").textContent = profile.music.artist;
    document.getElementById("pillCover").src = profile.music.cover;
  }
<<<<<<< HEAD

  const hasAudioFile = Boolean(profile.music.audioSrc && profile.music.audioSrc.trim());
  let audioEl = null;
  let useSynthFallback = !hasAudioFile;

=======
  
  const hasAudioFile = Boolean(profile.music.audioSrc && profile.music.audioSrc.trim());
  let audioEl = null;
  let useSynthFallback = !hasAudioFile;
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  const SYNTH_DURATION = 168; // 2:48
  let synthCtx = null;
  let synthGain = null;
  let synthTimer = null;
  let synthChordTimer = null;
<<<<<<< HEAD
  let synthRunning = false;
  let synthCurrentTime = 0;

  let isPlaying = false;
  let isMuted = false;
  let seeking = false;
  let savedVolume = Number(volumeSlider.value) / 100 || 0.75; // khớp với slider ngay từ đầu

=======
  let synthCurrentTime = 0;
  let isPlaying = false;
  let isMuted = false;
  let savedVolume = 1;
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  function syncDynamicPill(playing) {
    if (!dynamicPill) return;
    dynamicPill.classList.toggle("is-playing", playing);
    if (playing) {
      dynamicPill.hidden = false;
<<<<<<< HEAD
      nextFrame(() => dynamicPill.classList.add("is-visible"));
    } else {
      dynamicPill.classList.remove("is-visible");
      setTimeout(() => {
        if (!dynamicPill.classList.contains("is-visible")) dynamicPill.hidden = true;
      }, 360);
    }
  }

  function setPlayingUi(playing) {
    isPlaying = playing;
    playerCard.classList.toggle("is-playing", playing);
    syncDynamicPill(playing);
  }

=======
      requestAnimationFrame(() => {
        dynamicPill.classList.add("is-visible");
      });
    } else {
      dynamicPill.classList.remove("is-visible");
      setTimeout(() => {
        if (!dynamicPill.classList.contains("is-visible")) {
          dynamicPill.hidden = true;
        }
      }, 360);
    }
  }
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  if (hasAudioFile) {
    audioEl = new Audio(profile.music.audioSrc);
    audioEl.preload = "metadata";
    audioEl.volume = savedVolume;
<<<<<<< HEAD

=======
    
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    audioEl.addEventListener("loadedmetadata", () => {
      durationEl.textContent = formatTime(audioEl.duration);
      modeTag.textContent = "Hi-Fi Audio";
    });
<<<<<<< HEAD

    audioEl.addEventListener("timeupdate", () => {
      if (!audioEl.duration || seeking) return;
      progressSlider.value = (audioEl.currentTime / audioEl.duration) * 100;
      currentTimeEl.textContent = formatTime(audioEl.currentTime);
    });

    audioEl.addEventListener("ended", () => {
      setPlayingUi(false);
      progressSlider.value = 0;
      currentTimeEl.textContent = "0:00";
    });

=======
    
    audioEl.addEventListener("timeupdate", () => {
      if (!audioEl.duration) return;
      const pct = (audioEl.currentTime / audioEl.duration) * 100;
      progressSlider.value = pct;
      currentTimeEl.textContent = formatTime(audioEl.currentTime);
    });
    
    audioEl.addEventListener("ended", () => {
      isPlaying = false;
      playerCard.classList.remove("is-playing");
      syncDynamicPill(false);
      progressSlider.value = 0;
      currentTimeEl.textContent = "0:00";
    });
    
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    audioEl.addEventListener("error", () => {
      useSynthFallback = true;
      durationEl.textContent = formatTime(SYNTH_DURATION);
      modeTag.textContent = "Ambient Synth";
<<<<<<< HEAD
      if (isPlaying) startSynthAudio();
=======
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    });
  } else {
    durationEl.textContent = formatTime(SYNTH_DURATION);
    modeTag.textContent = "Ambient Synth";
  }
<<<<<<< HEAD

  function startSynthAudio() {
    if (synthRunning) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    synthRunning = true;

=======
  
  function startSynthAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    if (!synthCtx) {
      synthCtx = new AudioContextClass();
      synthGain = synthCtx.createGain();
      synthGain.gain.value = isMuted ? 0 : savedVolume * 0.16;
      synthGain.connect(synthCtx.destination);
    }
<<<<<<< HEAD
    if (synthCtx.state === "suspended") synthCtx.resume();

=======
    if (synthCtx.state === "suspended") {
      synthCtx.resume();
    }
    
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23] // G7
    ];
    let chordIndex = 0;
<<<<<<< HEAD

=======
    
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    function playWarmChord() {
      if (!synthCtx || !isPlaying) return;
      const now = synthCtx.currentTime;
      const freqs = chords[chordIndex % chords.length];
      chordIndex += 1;
<<<<<<< HEAD

=======
      
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
      freqs.forEach((freq) => {
        const osc = synthCtx.createOscillator();
        const noteGain = synthCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
<<<<<<< HEAD

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.22, now + 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

=======
        
        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.22, now + 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);
        
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
        osc.connect(noteGain);
        noteGain.connect(synthGain);
        osc.start(now);
        osc.stop(now + 2.8);
      });
    }
<<<<<<< HEAD

    playWarmChord();
    clearInterval(synthChordTimer);
    synthChordTimer = setInterval(playWarmChord, 2800);

    clearInterval(synthTimer);
    synthTimer = setInterval(() => {
      synthCurrentTime += 1;
      if (synthCurrentTime >= SYNTH_DURATION) synthCurrentTime = 0;
      if (!seeking) {
        progressSlider.value = (synthCurrentTime / SYNTH_DURATION) * 100;
        currentTimeEl.textContent = formatTime(synthCurrentTime);
      }
    }, 1000);
  }

  function stopSynthAudio() {
    synthRunning = false;
    clearInterval(synthTimer);
    clearInterval(synthChordTimer);
  }

  async function togglePlayPause() {
    if (!isPlaying) {
      setPlayingUi(true);
=======
    
    playWarmChord();
    clearInterval(synthChordTimer);
    synthChordTimer = setInterval(playWarmChord, 2800);
    
    clearInterval(synthTimer);
    synthTimer = setInterval(() => {
      synthCurrentTime += 1;
      if (synthCurrentTime >= SYNTH_DURATION) {
        synthCurrentTime = 0;
      }
      progressSlider.value = (synthCurrentTime / SYNTH_DURATION) * 100;
      currentTimeEl.textContent = formatTime(synthCurrentTime);
    }, 1000);
  }
  
  function stopSynthAudio() {
    clearInterval(synthTimer);
    clearInterval(synthChordTimer);
  }
  
  async function togglePlayPause() {
    if (!isPlaying) {
      isPlaying = true;
      playerCard.classList.add("is-playing");
      syncDynamicPill(true);
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
      if (!useSynthFallback && audioEl) {
        try {
          await audioEl.play();
        } catch {
          useSynthFallback = true;
          modeTag.textContent = "Ambient Synth";
<<<<<<< HEAD
          durationEl.textContent = formatTime(SYNTH_DURATION);
=======
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
          startSynthAudio();
        }
      } else {
        startSynthAudio();
      }
    } else {
<<<<<<< HEAD
      setPlayingUi(false);
      if (!useSynthFallback && audioEl) audioEl.pause();
      else stopSynthAudio();
    }
  }

  playBtn.addEventListener("click", togglePlayPause);

=======
      isPlaying = false;
      playerCard.classList.remove("is-playing");
      syncDynamicPill(false);
      if (!useSynthFallback && audioEl) {
        audioEl.pause();
      } else {
        stopSynthAudio();
      }
    }
  }
  
  playBtn.addEventListener("click", togglePlayPause);
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  if (pillPlayBtn) {
    pillPlayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
  }
<<<<<<< HEAD

=======
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  if (dynamicPill) {
    dynamicPill.addEventListener("click", () => {
      playerCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
<<<<<<< HEAD

  // Không để timeupdate/đồng hồ synth ghi đè khi người dùng đang kéo thanh tiến độ
  ["pointerdown", "touchstart"].forEach((ev) =>
    progressSlider.addEventListener(ev, () => (seeking = true), { passive: true })
  );
  ["pointerup", "pointercancel", "touchend", "change"].forEach((ev) =>
    progressSlider.addEventListener(ev, () => (seeking = false))
  );

=======
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  progressSlider.addEventListener("input", (e) => {
    const pct = Number(e.target.value) / 100;
    if (!useSynthFallback && audioEl && audioEl.duration) {
      audioEl.currentTime = pct * audioEl.duration;
    } else {
      synthCurrentTime = Math.floor(pct * SYNTH_DURATION);
      currentTimeEl.textContent = formatTime(synthCurrentTime);
    }
  });
<<<<<<< HEAD

=======
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  volumeSlider.addEventListener("input", (e) => {
    savedVolume = Number(e.target.value) / 100;
    isMuted = savedVolume === 0;
    muteBtn.classList.toggle("is-muted", isMuted);
    if (audioEl) audioEl.volume = savedVolume;
    if (synthGain && synthCtx) {
      synthGain.gain.setTargetAtTime(savedVolume * 0.16, synthCtx.currentTime, 0.05);
    }
  });
<<<<<<< HEAD

=======
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (!isMuted && savedVolume === 0) savedVolume = 0.75;
    const v = isMuted ? 0 : savedVolume;
    muteBtn.classList.toggle("is-muted", isMuted);
    volumeSlider.value = Math.round(v * 100);
    if (audioEl) audioEl.volume = v;
<<<<<<< HEAD
    if (synthGain && synthCtx) {
      synthGain.gain.setTargetAtTime(v * 0.16, synthCtx.currentTime, 0.05);
    }
  });
}

/* ---------- Toast, sao chép, chia sẻ ---------- */

let toastTimer = null;
let toastHideTimer = null;
=======
    if (synthGain && synthCtx) synthGain.gain.setTargetAtTime(v * 0.16, synthCtx.currentTime, 0.05);
  });
}

let toastTimer = null;
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c

function showToast(message) {
  const toast = document.getElementById("iosToast");
  const msgEl = document.getElementById("toastMessage");
  msgEl.textContent = message;
<<<<<<< HEAD

  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer); // tránh timer ẩn của toast cũ làm mất toast mới
  toast.hidden = false;
  nextFrame(() => toast.classList.add("is-visible"));

  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toastHideTimer = setTimeout(() => {
=======
  toast.hidden = false;
  requestAnimationFrame(() => {
    toast.classList.add("is-visible");
  });
  
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => {
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
      toast.hidden = true;
    }, 300);
  }, 2400);
}

async function copyProfileUrl() {
<<<<<<< HEAD
  const urlToCopy = getShareUrl();
  try {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) throw new Error("Fallback");
    await navigator.clipboard.writeText(urlToCopy);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = urlToCopy;
    temp.setAttribute("readonly", "");
    temp.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(temp);
    temp.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
=======
  const urlToCopy = window.location.href.startsWith("http") ? window.location.href : profile.profileUrl;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(urlToCopy);
    } else {
      throw new Error("Fallback");
    }
    showToast("Đã sao chép liên kết hồ sơ");
  } catch {
    const temp = document.createElement("textarea");
    temp.value = urlToCopy; temp.setAttribute("readonly", "");
    temp.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(temp); temp.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    temp.remove();
    showToast(ok ? "Đã sao chép liên kết hồ sơ" : "Không sao chép được, hãy copy thủ công");
    return;
  }
  showToast("Đã sao chép liên kết hồ sơ");
}

async function triggerNativeShare() {
<<<<<<< HEAD
  const shareUrl = getShareUrl();
=======
  const shareUrl = window.location.href.startsWith("http") ? window.location.href : profile.profileUrl;
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  if (navigator.share) {
    try {
      await navigator.share({
        title: `${profile.name} (${profile.username})`,
        text: profile.bio,
        url: shareUrl
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  await copyProfileUrl();
}

<<<<<<< HEAD
/* ---------- Mã QR (thư viện tự host, nạp khi cần) ---------- */

let qrPromise = null;

=======
let qrPromise = null;
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
function loadQr() {
  if (typeof qrcode === "function") return Promise.resolve();
  if (!qrPromise) {
    qrPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
<<<<<<< HEAD
      s.src = "./src/js/vendor/qrcode.min.js";
      s.onload = resolve;
      s.onerror = () => {
        qrPromise = null;
        reject(new Error("Không tải được thư viện QR"));
      };
=======
      s.src = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js";
      s.onload = resolve;
      s.onerror = () => { qrPromise = null; reject(new Error("QR load failed")); };
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
      document.head.appendChild(s);
    });
  }
  return qrPromise;
}
<<<<<<< HEAD

function drawStyledQrMatrix(canvas, text) {
  if (typeof qrcode !== "function") return;

  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
  const qr = qrcode(0, "M"); // tự chọn kích thước nhỏ nhất, sửa lỗi mức M (15%)
  qr.addData(text);
  qr.make();

  // Canvas nét trên màn hình retina
  const cssSize = 184;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = cssSize * dpr;
  canvas.height = cssSize * dpr;
  canvas.style.width = cssSize + "px";
  canvas.style.height = cssSize + "px";

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cells = qr.getModuleCount();
  const cellSize = Math.floor((cssSize - 24) / cells); // số nguyên → cạnh sắc, dễ quét
  const pad = Math.floor((cssSize - cellSize * cells) / 2);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, cssSize, cssSize);

  function isFinderZone(r, c) {
    return (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);
=======
function drawStyledQrMatrix(canvas, text) {
  if (typeof qrcode !== "function") {
    console.warn("Thư viện qrcode-generator chưa được tải.");
    return;
  }

  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
  const qr = qrcode(0, "M"); // Tự chọn kích thước nhỏ nhất, sửa lỗi mức M (15%)
  qr.addData(text);
  qr.make();

  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cells = qr.getModuleCount();
  const pad = 12; // Quiet zone để camera dễ bắt nét
  const cellSize = (size - pad * 2) / cells;

  // Nền trắng
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  function isFinderZone(r, c) {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= cells - 7;
    const inBottomLeft = r >= cells - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  }

  function drawFinder(startR, startC) {
    ctx.fillStyle = "#1d1d1f";
    ctx.fillRect(pad + startC * cellSize, pad + startR * cellSize, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(pad + (startC + 1) * cellSize, pad + (startR + 1) * cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = "#007aff";
    ctx.fillRect(pad + (startC + 2) * cellSize, pad + (startR + 2) * cellSize, 3 * cellSize, 3 * cellSize);
  }

<<<<<<< HEAD
=======
  // Vẽ 3 cụm định vị ở 3 góc
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  drawFinder(0, 0);
  drawFinder(0, cells - 7);
  drawFinder(cells - 7, 0);

<<<<<<< HEAD
  ctx.fillStyle = "#1d1d1f";
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isFinderZone(r, c) || !qr.isDark(r, c)) continue;
      ctx.fillRect(pad + c * cellSize, pad + r * cellSize, cellSize, cellSize);
=======
  // Vẽ các điểm dữ liệu thật từ ma trận QR
  ctx.fillStyle = "#1d1d1f";
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isFinderZone(r, c)) continue;
      if (qr.isDark(r, c)) {
        const x = pad + c * cellSize;
        const y = pad + r * cellSize;
        const s = cellSize - 0.5;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(x, y, s, s, 1.5);
        } else {
          ctx.rect(x, y, s, s);
        }
        ctx.fill();
      }
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    }
  }
}

<<<<<<< HEAD
/* ---------- Modal chia sẻ ---------- */
=======
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c

function initShareModal() {
  const modal = document.getElementById("shareModal");
  const openBtn = document.getElementById("openShareModalBtn");
  const topQrBtn = document.getElementById("topQrBtn");
  const topShareBtn = document.getElementById("topShareBtn");
  const closeBtn = document.getElementById("closeModalBtn");
  const modalCopyBtn = document.getElementById("modalCopyBtn");
  const modalNativeShareBtn = document.getElementById("modalNativeShareBtn");
  const qrCanvas = document.getElementById("qrCanvas");
  const urlPreview = document.getElementById("modalUrlPreview");
<<<<<<< HEAD

  const displayUrl = getShareUrl();
  urlPreview.textContent = displayUrl;

  let lastFocus = null;
  let qrDrawn = false;

  function openModal() {
    lastFocus = document.activeElement;
    if (!qrDrawn) {
      loadQr()
        .then(() => {
          drawStyledQrMatrix(qrCanvas, displayUrl);
          qrDrawn = true;
        })
        .catch(() => {
          urlPreview.textContent = displayUrl + " (không tải được mã QR)";
        });
    }
    modal.hidden = false;
    nextFrame(() => modal.classList.add("is-open"));
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

=======
  
  const displayUrl = window.location.href.startsWith("http") ? window.location.href : profile.profileUrl;
  urlPreview.textContent = displayUrl;
  
  function openModal() {
    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
<<<<<<< HEAD
      if (!modal.classList.contains("is-open")) modal.hidden = true;
    }, 300);
    if (lastFocus) lastFocus.focus();
  }

=======
      if (!modal.classList.contains("is-open")) {
        modal.hidden = true;
      }
    }, 300);
  }
  
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  openBtn.addEventListener("click", openModal);
  topQrBtn.addEventListener("click", openModal);
  topShareBtn.addEventListener("click", triggerNativeShare);
  closeBtn.addEventListener("click", closeModal);
  document.getElementById("copyLinkBtn").addEventListener("click", copyProfileUrl);
  modalCopyBtn.addEventListener("click", copyProfileUrl);
  modalNativeShareBtn.addEventListener("click", triggerNativeShare);
<<<<<<< HEAD

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Giữ focus trong modal khi bấm Tab
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const items = [...modal.querySelectorAll("button, [href], input")].filter((x) => !x.disabled);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
}

/* ---------- Hiệu ứng ---------- */

=======
  
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
function initRippleEffect() {
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".ripple-target");
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple-wave";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    target.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initParallaxAndCursor() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

<<<<<<< HEAD
  // Dùng thuộc tính `translate` riêng để cộng dồn với `transform` của CSS animation
=======
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  const blobs = document.querySelectorAll("[data-parallax]");
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        blobs.forEach((blob) => {
          const factor = Number(blob.dataset.parallax) || 0;
          blob.style.translate = `0 ${y * factor}px`;
        });
        ticking = false;
      });
    },
    { passive: true }
  );

  const cursor = document.getElementById("customCursor");
  if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

<<<<<<< HEAD
  let cx = 0;
  let cy = 0;
  let hovering = false;
  let cursorTicking = false;

  window.addEventListener(
    "mousemove",
    (e) => {
      cx = e.clientX;
      cy = e.clientY;
      hovering = Boolean(e.target.closest("a, button, input[type='range']"));
      if (cursorTicking) return;
      cursorTicking = true;
      requestAnimationFrame(() => {
        cursor.classList.add("is-visible");
        cursor.style.setProperty("--x", `${cx}px`);
        cursor.style.setProperty("--y", `${cy}px`);
        cursor.classList.toggle("is-hovering", hovering);
        cursorTicking = false;
      });
=======
  window.addEventListener(
    "mousemove",
    (e) => {
      cursor.classList.add("is-visible");
      cursor.style.setProperty("--x", `${e.clientX}px`);
      cursor.style.setProperty("--y", `${e.clientY}px`);
      const interactive = e.target.closest("a, button, input[type='range']");
      cursor.classList.toggle("is-hovering", Boolean(interactive));
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    cursor.classList.remove("is-visible");
  });
}

<<<<<<< HEAD
/* ---------- Màn hình tải ---------- */

(function () {
  const el = document.getElementById("loadingScreen");
  if (!el) return;
  const hide = () => el.classList.add("hidden");
  if (document.readyState === "complete") hide();
  else window.addEventListener("load", hide, { once: true });
  setTimeout(hide, 2000); // dự phòng nếu tài nguyên tải chậm
})();

/* ---------- Khởi động ---------- */

document.addEventListener("DOMContentLoaded", () => {
=======
(function () {
  const el = document.getElementById('loadingScreen');
  if (!el) return;
  const hide = () => el.classList.add('hidden');
  document.readyState === 'complete' ? hide() : window.addEventListener('load', hide, { once: true });
  setTimeout(hide, 2000); // dự phòng
})();

document.addEventListener("DOMContentLoaded", () => {
  renderProfile();
>>>>>>> fb5a367740a2934ca08fa78ad44b64a5e74e708c
  initTheme();
  initMusicPlayer();
  initShareModal();
  initRippleEffect();
  initScrollReveal();
  initParallaxAndCursor();
});

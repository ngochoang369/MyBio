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

function initTheme() {
  const STORAGE_KEY = "ios_biolink_theme";
  const toggleBtn = document.getElementById("themeToggleBtn");
  const saved = safeStorageGet(STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");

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
    applyTheme(next);
    safeStorageSet(STORAGE_KEY, next);
    showToast(next === "dark" ? "Đã bật Dark Mode" : "Đã bật Light Mode");
  });
}

/* ---------- Trình phát nhạc ---------- */

function initMusicPlayer() {
  const playerCard = document.getElementById("musicPlayer");
  const playBtn = document.getElementById("musicPlayBtn");
  const progressSlider = document.getElementById("musicProgress");
  const volumeSlider = document.getElementById("musicVolume");
  const muteBtn = document.getElementById("musicMuteBtn");
  const currentTimeEl = document.getElementById("musicCurrentTime");
  const durationEl = document.getElementById("musicDuration");
  const modeTag = document.getElementById("musicModeTag");

  const dynamicPill = document.getElementById("dynamicMusicPill");
  const pillPlayBtn = document.getElementById("pillPlayBtn");

  document.getElementById("musicTitle").textContent = profile.music.title;
  document.getElementById("musicArtist").textContent = profile.music.artist;
  document.getElementById("musicCover").src = profile.music.cover;

  if (dynamicPill) {
    document.getElementById("pillTitle").textContent = profile.music.title;
    document.getElementById("pillArtist").textContent = profile.music.artist;
    document.getElementById("pillCover").src = profile.music.cover;
  }

  const hasAudioFile = Boolean(profile.music.audioSrc && profile.music.audioSrc.trim());
  let audioEl = null;
  let useSynthFallback = !hasAudioFile;

  const SYNTH_DURATION = 168; // 2:48
  let synthCtx = null;
  let synthGain = null;
  let synthTimer = null;
  let synthChordTimer = null;
  let synthRunning = false;
  let synthCurrentTime = 0;

  let isPlaying = false;
  let isMuted = false;
  let seeking = false;
  let savedVolume = Number(volumeSlider.value) / 100 || 0.75; // khớp với slider ngay từ đầu

  function syncDynamicPill(playing) {
    if (!dynamicPill) return;
    dynamicPill.classList.toggle("is-playing", playing);
    if (playing) {
      dynamicPill.hidden = false;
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

  if (hasAudioFile) {
    audioEl = new Audio(profile.music.audioSrc);
    audioEl.preload = "metadata";
    audioEl.volume = savedVolume;

    audioEl.addEventListener("loadedmetadata", () => {
      durationEl.textContent = formatTime(audioEl.duration);
      modeTag.textContent = "Hi-Fi Audio";
    });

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

    audioEl.addEventListener("error", () => {
      useSynthFallback = true;
      durationEl.textContent = formatTime(SYNTH_DURATION);
      modeTag.textContent = "Ambient Synth";
      if (isPlaying) startSynthAudio();
    });
  } else {
    durationEl.textContent = formatTime(SYNTH_DURATION);
    modeTag.textContent = "Ambient Synth";
  }

  function startSynthAudio() {
    if (synthRunning) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    synthRunning = true;

    if (!synthCtx) {
      synthCtx = new AudioContextClass();
      synthGain = synthCtx.createGain();
      synthGain.gain.value = isMuted ? 0 : savedVolume * 0.16;
      synthGain.connect(synthCtx.destination);
    }
    if (synthCtx.state === "suspended") synthCtx.resume();

    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23] // G7
    ];
    let chordIndex = 0;

    function playWarmChord() {
      if (!synthCtx || !isPlaying) return;
      const now = synthCtx.currentTime;
      const freqs = chords[chordIndex % chords.length];
      chordIndex += 1;

      freqs.forEach((freq) => {
        const osc = synthCtx.createOscillator();
        const noteGain = synthCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.22, now + 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

        osc.connect(noteGain);
        noteGain.connect(synthGain);
        osc.start(now);
        osc.stop(now + 2.8);
      });
    }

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
      if (!useSynthFallback && audioEl) {
        try {
          await audioEl.play();
        } catch {
          useSynthFallback = true;
          modeTag.textContent = "Ambient Synth";
          durationEl.textContent = formatTime(SYNTH_DURATION);
          startSynthAudio();
        }
      } else {
        startSynthAudio();
      }
    } else {
      setPlayingUi(false);
      if (!useSynthFallback && audioEl) audioEl.pause();
      else stopSynthAudio();
    }
  }

  playBtn.addEventListener("click", togglePlayPause);

  if (pillPlayBtn) {
    pillPlayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
  }

  if (dynamicPill) {
    dynamicPill.addEventListener("click", () => {
      playerCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Không để timeupdate/đồng hồ synth ghi đè khi người dùng đang kéo thanh tiến độ
  ["pointerdown", "touchstart"].forEach((ev) =>
    progressSlider.addEventListener(ev, () => (seeking = true), { passive: true })
  );
  ["pointerup", "pointercancel", "touchend", "change"].forEach((ev) =>
    progressSlider.addEventListener(ev, () => (seeking = false))
  );

  progressSlider.addEventListener("input", (e) => {
    const pct = Number(e.target.value) / 100;
    if (!useSynthFallback && audioEl && audioEl.duration) {
      audioEl.currentTime = pct * audioEl.duration;
    } else {
      synthCurrentTime = Math.floor(pct * SYNTH_DURATION);
      currentTimeEl.textContent = formatTime(synthCurrentTime);
    }
  });

  volumeSlider.addEventListener("input", (e) => {
    savedVolume = Number(e.target.value) / 100;
    isMuted = savedVolume === 0;
    muteBtn.classList.toggle("is-muted", isMuted);
    if (audioEl) audioEl.volume = savedVolume;
    if (synthGain && synthCtx) {
      synthGain.gain.setTargetAtTime(savedVolume * 0.16, synthCtx.currentTime, 0.05);
    }
  });

  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (!isMuted && savedVolume === 0) savedVolume = 0.75;
    const v = isMuted ? 0 : savedVolume;
    muteBtn.classList.toggle("is-muted", isMuted);
    volumeSlider.value = Math.round(v * 100);
    if (audioEl) audioEl.volume = v;
    if (synthGain && synthCtx) {
      synthGain.gain.setTargetAtTime(v * 0.16, synthCtx.currentTime, 0.05);
    }
  });
}

/* ---------- Toast, sao chép, chia sẻ ---------- */

let toastTimer = null;
let toastHideTimer = null;

function showToast(message) {
  const toast = document.getElementById("iosToast");
  const msgEl = document.getElementById("toastMessage");
  msgEl.textContent = message;

  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer); // tránh timer ẩn của toast cũ làm mất toast mới
  toast.hidden = false;
  nextFrame(() => toast.classList.add("is-visible"));

  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toastHideTimer = setTimeout(() => {
      toast.hidden = true;
    }, 300);
  }, 2400);
}

async function copyProfileUrl() {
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
    temp.remove();
    showToast(ok ? "Đã sao chép liên kết hồ sơ" : "Không sao chép được, hãy copy thủ công");
    return;
  }
  showToast("Đã sao chép liên kết hồ sơ");
}

async function triggerNativeShare() {
  const shareUrl = getShareUrl();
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

/* ---------- Mã QR (thư viện tự host, nạp khi cần) ---------- */

let qrPromise = null;

function loadQr() {
  if (typeof qrcode === "function") return Promise.resolve();
  if (!qrPromise) {
    qrPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "./src/js/vendor/qrcode.min.js";
      s.onload = resolve;
      s.onerror = () => {
        qrPromise = null;
        reject(new Error("Không tải được thư viện QR"));
      };
      document.head.appendChild(s);
    });
  }
  return qrPromise;
}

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
  }

  function drawFinder(startR, startC) {
    ctx.fillStyle = "#1d1d1f";
    ctx.fillRect(pad + startC * cellSize, pad + startR * cellSize, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(pad + (startC + 1) * cellSize, pad + (startR + 1) * cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = "#007aff";
    ctx.fillRect(pad + (startC + 2) * cellSize, pad + (startR + 2) * cellSize, 3 * cellSize, 3 * cellSize);
  }

  drawFinder(0, 0);
  drawFinder(0, cells - 7);
  drawFinder(cells - 7, 0);

  ctx.fillStyle = "#1d1d1f";
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isFinderZone(r, c) || !qr.isDark(r, c)) continue;
      ctx.fillRect(pad + c * cellSize, pad + r * cellSize, cellSize, cellSize);
    }
  }
}

/* ---------- Modal chia sẻ ---------- */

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

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) modal.hidden = true;
    }, 300);
    if (lastFocus) lastFocus.focus();
  }

  openBtn.addEventListener("click", openModal);
  topQrBtn.addEventListener("click", openModal);
  topShareBtn.addEventListener("click", triggerNativeShare);
  closeBtn.addEventListener("click", closeModal);
  document.getElementById("copyLinkBtn").addEventListener("click", copyProfileUrl);
  modalCopyBtn.addEventListener("click", copyProfileUrl);
  modalNativeShareBtn.addEventListener("click", triggerNativeShare);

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

  // Dùng thuộc tính `translate` riêng để cộng dồn với `transform` của CSS animation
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
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    cursor.classList.remove("is-visible");
  });
}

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
  initTheme();
  initMusicPlayer();
  initShareModal();
  initRippleEffect();
  initScrollReveal();
  initParallaxAndCursor();
});

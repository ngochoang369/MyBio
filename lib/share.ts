import { L, onCleanup } from './dom';
import { profile, formatTime, safeStorageGet, safeStorageSet, nextFrame, getShareUrl } from './utils';
const $ = (id: string): any => document.getElementById(id);

declare const qrcode: any;

/* ---------- Toast, sao chép, chia sẻ ---------- */

let toastTimer = null;
let toastHideTimer = null;

export function showToast(message) {
  const toast = $("iosToast");
  const msgEl = $("toastMessage");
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

export async function copyProfileUrl() {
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

export async function triggerNativeShare() {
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

export function loadQr() {
  if (typeof qrcode === "function") return Promise.resolve();
  if (!qrPromise) {
    qrPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "/vendor/qrcode.min.js";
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

export function drawStyledQrMatrix(canvas, text) {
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

export function initShareModal() {
  const modal = $("shareModal");
  const openBtn = $("openShareModalBtn");
  const topQrBtn = $("topQrBtn");
  const topShareBtn = $("topShareBtn");
  const closeBtn = $("closeModalBtn");
  const modalCopyBtn = $("modalCopyBtn");
  const modalNativeShareBtn = $("modalNativeShareBtn");
  const qrCanvas = $("qrCanvas");
  const urlPreview = $("modalUrlPreview");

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

  L(openBtn).addEventListener("click", openModal);
  L(topQrBtn).addEventListener("click", openModal);
  L(topShareBtn).addEventListener("click", triggerNativeShare);
  L(closeBtn).addEventListener("click", closeModal);
  L($("copyLinkBtn")).addEventListener("click", copyProfileUrl);
  L(modalCopyBtn).addEventListener("click", copyProfileUrl);
  L(modalNativeShareBtn).addEventListener("click", triggerNativeShare);

  L(modal).addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Giữ focus trong modal khi bấm Tab
  L(modal).addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const items = [...modal.querySelectorAll("button, [href], input")].filter((x: any) => !x.disabled);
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

  L(document).addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
}


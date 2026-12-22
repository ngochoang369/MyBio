import { L, onCleanup } from './dom';
const $ = (id: string): any => document.getElementById(id);

/* ---------- Hiệu ứng ---------- */

export function initRippleEffect() {
  L(document).addEventListener("pointerdown", (e) => {
    const target = (e.target as any).closest(".ripple-target");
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
    L(ripple).addEventListener("animationend", () => ripple.remove(), { once: true });
  });
}

export function initScrollReveal() {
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
  onCleanup(() => observer.disconnect());
}

export function initParallaxAndCursor() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  // Dùng thuộc tính `translate` riêng để cộng dồn với `transform` của CSS animation
  const blobs = document.querySelectorAll<HTMLElement>("[data-parallax]");
  let ticking = false;
  L(window).addEventListener(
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

  const cursor = $("customCursor");
  if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let cx = 0;
  let cy = 0;
  let hovering = false;
  let cursorTicking = false;

  L(window).addEventListener(
    "mousemove",
    (e) => {
      cx = e.clientX;
      cy = e.clientY;
      hovering = Boolean((e.target as any).closest("a, button, input[type='range']"));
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

  L(document).addEventListener("mouseleave", () => {
    cursor.classList.remove("is-visible");
  });
}

/* ---------- Màn hình tải ---------- */

export function initLoader() {
  const el = $("loadingScreen");
  if (!el) return;
  const hide = () => el.classList.add("hidden");
  if (document.readyState === "complete") hide();
  else L(window).addEventListener("load", hide, { once: true });
  setTimeout(hide, 2000); // dự phòng nếu tài nguyên tải chậm
}


import gsap from "gsap";
import { browserTranslator } from "@/i18n/runtime";
const { t } = browserTranslator();
function initMarquee() {
  const root = document.querySelector<HTMLElement>("[data-footer-marquee]");
  const track = root?.querySelector<HTMLElement>(".marquee-track");
  const original = track?.querySelector<HTMLElement>(".marquee-copy");
  const toggle = root?.querySelector<HTMLButtonElement>(".marquee-toggle");

  if (!root || !track || !original || !toggle || root.dataset.ready) return;

  root.dataset.ready = "true";

  const abort = new AbortController();
  const options = { signal: abort.signal };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  let tween: gsap.core.Tween | undefined;
  let userPaused = false;
  let hovering = false;
  let visible = true;
  let frame = 0;

  const sync = () => {
    tween?.paused(userPaused || hovering || !visible || document.hidden);
    toggle.setAttribute("aria-pressed", String(userPaused));
    toggle.setAttribute(
      "aria-label",
      t(userPaused ? "播放跑馬燈" : "暫停跑馬燈"),
    );
    root
      .querySelector("[data-pause-icon]")
      ?.toggleAttribute("hidden", userPaused);
    root
      .querySelector("[data-play-icon]")
      ?.toggleAttribute("hidden", !userPaused);
  };

  const rebuild = () => {
    tween?.kill();

    track.querySelectorAll("[data-clone]").forEach((node) => node.remove());

    gsap.set(track, { x: 0 });

    root.toggleAttribute("data-static", reduced.matches);

    toggle.hidden = reduced.matches;

    if (reduced.matches) return;

    // 複製完整一輪並以實際寬度循環，字型載入或視窗改變後重新量測。
    const width = original.getBoundingClientRect().width;
    if (!width) return;

    const copies = Math.ceil(root.clientWidth / width) + 1;

    for (let index = 0; index < copies; index++) {
      const clone = original.cloneNode(true) as HTMLElement;
      clone.dataset.clone = "true";
      clone.setAttribute("aria-hidden", "true");
      track.append(clone);
    }
    tween = gsap.to(track, {
      x: -width,
      duration: width / 45,
      ease: "none",
      repeat: -1,
    });
    sync();
  };

  toggle.addEventListener(
    "click",
    () => {
      userPaused = !userPaused;
      sync();
    },
    options,
  );

  root.addEventListener(
    "mouseenter",
    () => {
      hovering = true;
      root.setAttribute("data-hovered", "");
      sync();
    },
    options,
  );

  root.addEventListener(
    "mouseleave",
    () => {
      hovering = false;
      root.removeAttribute("data-hovered");
      sync();
    },
    options,
  );

  document.addEventListener("visibilitychange", sync, options);
  reduced.addEventListener("change", rebuild, options);

  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(rebuild);
  });

  resize.observe(root);

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });

  intersection.observe(root);
  document.fonts.ready.then(() => {
    if (!abort.signal.aborted) rebuild();
  });

  rebuild();

  document.addEventListener(
    "astro:before-swap",
    () => {
      abort.abort();
      tween?.kill();
      resize.disconnect();
      intersection.disconnect();
      cancelAnimationFrame(frame);
    },
    { once: true },
  );
}
initMarquee();
document.addEventListener("astro:page-load", initMarquee);

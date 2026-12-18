import { gsap } from "gsap";

export function animateFloating(
  element: HTMLElement,
  open: boolean,
  done?: () => void,
) {
  const side = element.dataset.side ?? "top";
  const x = side === "left" ? 8 : side === "right" ? -8 : 0;
  const y = side === "top" ? 8 : side === "bottom" ? -8 : 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 快速反覆開關時從目前進度接續，避免跳回動畫起點。
  gsap.killTweensOf(element);
  if (open && element.dataset.motionVisible !== "true") {
    gsap.set(element, { opacity: 0, scale: 0.95, x, y });
  }
  element.dataset.motionVisible = "true";
  return gsap.to(element, {
    opacity: open ? 1 : 0,
    scale: open ? 1 : 0.95,
    x: open ? 0 : x,
    y: open ? 0 : y,
    duration: reduced ? 0 : 0.15,
    ease: open ? "power2.out" : "power2.in",
    onComplete: () => {
      if (!open) delete element.dataset.motionVisible;
      done?.();
    },
  });
}

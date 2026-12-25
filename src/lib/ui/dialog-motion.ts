import { gsap } from "gsap";

const openDuration = 0.2;
const closeDuration = 0.15;

export function animateDialog(
  dialog: HTMLDialogElement,
  open: boolean,
  onComplete?: () => void,
) {
  const content = dialog.firstElementChild;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = content ? [dialog, content] : [dialog];

  gsap.killTweensOf(targets);

  if (open) {
    gsap.set(dialog, { "--dialog-backdrop-opacity": 0 });

    if (content) {
      gsap.set(content, {
        autoAlpha: 0,
        scale: 0.95,
        y: 8,
      });
    }
  }

  const timeline = gsap.timeline({
    onComplete,
  });

  timeline.to(
    dialog,
    {
      "--dialog-backdrop-opacity": open ? 0.72 : 0,
      duration: reduced ? 0 : open ? openDuration : closeDuration,
      ease: open ? "power2.out" : "power2.in",
    },
    0,
  );

  if (content) {
    timeline.to(
      content,
      {
        autoAlpha: open ? 1 : 0,
        scale: open ? 1 : 0.95,
        y: open ? 0 : 8,
        duration: reduced ? 0 : open ? openDuration : closeDuration,
        ease: open ? "power2.out" : "power2.in",
      },
      0,
    );
  }

  return timeline;
}

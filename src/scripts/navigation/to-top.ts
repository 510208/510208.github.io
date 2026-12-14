import gsap from "gsap";

function initToTop() {
  const container = document.querySelector<HTMLElement>(".to-top-control");
  const link = document.getElementById("to-top-button");
  if (!container || !link || link.dataset.ready) return;

  link.dataset.ready = "true";
  const abort = new AbortController();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let shown = false;

  gsap.set(container, { autoAlpha: 0, y: 12 });
  container.inert = true;

  function updateVisibility() {
    const next = window.scrollY > window.innerHeight * 0.3;
    if (next === shown) return;
    shown = next;

    // 隱藏時立即移出鍵盤導覽順序，視覺淡出不影響焦點安全。
    if (!next && container!.contains(document.activeElement)) {
      document.getElementById("page-top")?.focus({ preventScroll: true });
    }
    container!.inert = !next;

    gsap.to(container, {
      autoAlpha: next ? 1 : 0,
      y: next ? 0 : 12,
      duration: reduced.matches ? 0 : 0.25,
      ease: "power2.out",
      overwrite: true,
    });
  }

  link.addEventListener(
    "click",
    (event) => {
      event.preventDefault();
      document.getElementById("page-top")?.focus({ preventScroll: true });
      window.scrollTo({
        top: 0,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    },
    { signal: abort.signal },
  );

  window.addEventListener("scroll", updateVisibility, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("resize", updateVisibility, { signal: abort.signal });
  window.addEventListener("pageshow", updateVisibility, {
    signal: abort.signal,
  });
  updateVisibility();

  document.addEventListener(
    "astro:before-swap",
    () => {
      abort.abort();
      gsap.killTweensOf(container);
    },
    { once: true },
  );
}

initToTop();
document.addEventListener("astro:page-load", initToTop);

import gsap from "gsap";

function initChromeTransitions() {
  const header = document.querySelector<HTMLElement>(".site-header");
  const footer = document.querySelector<HTMLElement>("[data-footer-content]");
  const tools = document.querySelector<HTMLElement>(".site-tools");

  if (!header || header.dataset.animated) return;
  header.dataset.animated = "true";

  const media = gsap.matchMedia();
  let observer: IntersectionObserver | undefined;

  // 不對頁首本體設定 opacity 或 filter，避免建立 backdrop root 而阻斷模糊。
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(header, {
      y: -12,
      duration: 0.45,
      ease: "power2.out",
      clearProps: "transform",
    });

    if (tools) {
      gsap.from(tools, {
        x: 12,
        opacity: 0,
        duration: 0.35,
        clearProps: "opacity,transform",
      });
    }

    if (footer) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;

        gsap.fromTo(
          footer,
          { y: 18 },
          {
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform",
          },
        );
        observer?.disconnect();
      });
      observer.observe(footer);
    }

    return () => {
      observer?.disconnect();
      if (footer) gsap.killTweensOf(footer);
    };
  });

  document.addEventListener(
    "astro:before-swap",
    () => {
      observer?.disconnect();
      media.revert();
    },
    { once: true },
  );
}

initChromeTransitions();
document.addEventListener("astro:page-load", initChromeTransitions);

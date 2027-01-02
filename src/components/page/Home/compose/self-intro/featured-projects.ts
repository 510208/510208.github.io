import gsap from "gsap";

export function setupProjects(intro: HTMLElement) {
  const logos = intro.querySelector<HTMLElement>("[data-logos]");
  const toggle = intro.querySelector<HTMLButtonElement>(
    "[data-featured] [data-motion-toggle]",
  );
  if (!logos || !toggle) return;

  const projects = Array.from(logos.querySelectorAll("a"));
  const initial = projects.slice(0, 2);
  let visible = initial;
  let highlighted = false;
  let onScreen = false;
  let paused = toggle.getAttribute("aria-pressed") === "true";
  let timer: number | undefined;
  const events = new AbortController();
  const options = { signal: events.signal };

  const replace = (pair: HTMLAnchorElement[]) => {
    visible = pair;
    const hidden = projects.filter((link) => !pair.includes(link));
    for (const link of projects) link.hidden = !pair.includes(link);
    // 直接移動完整連結，確保圖示、目的地與讀屏名稱永遠一致。
    logos.replaceChildren(...pair, ...hidden);
  };

  const rotate = () => {
    const remaining = gsap.utils.shuffle(
      projects.filter((link) => !visible.includes(link)),
    );
    if (remaining.length === 1) remaining.push(visible[0]);
    replace(remaining.slice(0, 2));
    visible.forEach((link, index) => {
      link.animate(
        [
          { opacity: 0, clipPath: "inset(0 100% 0 0)", scale: 0.92 },
          { opacity: 1, clipPath: "inset(0)", scale: 1 },
        ],
        {
          duration: 400,
          delay: index * 80,
          fill: "backwards",
          easing: "ease-out",
        },
      );
    });
  };

  const sync = () => {
    clearInterval(timer);
    if (logos.matches(":hover, :focus-within")) return;
    if (!highlighted && visible !== initial) replace(initial);
    if (highlighted && onScreen && !paused && !document.hidden) {
      timer = window.setInterval(rotate, 2000);
    }
  };
  toggle.addEventListener(
    "click",
    () => {
      paused = !paused;
      toggle.setAttribute("aria-pressed", String(paused));
      sync();
    },
    options,
  );
  logos.addEventListener("mouseenter", sync, options);
  logos.addEventListener("mouseleave", sync, options);
  logos.addEventListener("focusin", sync, options);
  logos.addEventListener("focusout", () => queueMicrotask(sync), options);
  document.addEventListener("visibilitychange", sync, options);
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  observer.observe(logos);

  return {
    setHighlighted(active: boolean) {
      if (highlighted === active) return;
      highlighted = active;
      sync();
    },
    destroy() {
      events.abort();
      observer.disconnect();
      clearInterval(timer);
      if (!logos.matches(":focus-within")) replace(initial);
    },
  };
}

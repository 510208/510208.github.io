import gsap from "gsap";
import { browserTranslator } from "@/i18n/runtime";
const { t } = browserTranslator();

function initNavigation() {
  const details =
    document.querySelector<HTMLDetailsElement>("#mobile-navigation");
  const summary = details?.querySelector("summary");
  const panel = details?.querySelector<HTMLElement>("nav");

  if (!details || !summary || !panel || details.dataset.ready) return;
  details.dataset.ready = "true";

  const abort = new AbortController();
  const options = { signal: abort.signal };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(min-width: 1280px)");
  const links = panel.querySelectorAll("a");

  let expanded = details.open;
  let transition: gsap.core.Timeline | undefined;

  // 收合動畫結束前保留 details 的版面，但立即停用隱藏中的連結。
  const setExpanded = (next: boolean, restoreFocus = false) => {
    if (restoreFocus) summary!.focus();
    if (expanded === next) return;

    expanded = next;
    transition?.kill();
    panel!.inert = !next;
    summary!.setAttribute("aria-expanded", String(next));
    summary!.setAttribute(
      "aria-label",
      t(next ? "收合網站導覽" : "展開網站導覽"),
    );

    if (reduced.matches) {
      details!.open = next;
      gsap.set([panel, ...links], { clearProps: "opacity,transform" });
      return;
    }

    transition = gsap.timeline();

    if (next) {
      details!.open = true;
      transition
        .fromTo(
          panel,
          { opacity: 0, y: 12, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.24,
            ease: "power2.out",
          },
        )
        .fromTo(
          links,
          { opacity: 0, x: 8 },
          {
            opacity: 1,
            x: 0,
            duration: 0.18,
            stagger: 0.025,
            clearProps: "opacity,transform",
          },
          0.06,
        );
    } else {
      transition.to(panel, {
        opacity: 0,
        y: 12,
        scale: 0.96,
        duration: 0.18,
        ease: "power2.in",
        onComplete: () => {
          details!.open = false;
          gsap.set([panel, ...links], { clearProps: "opacity,transform" });
        },
      });
    }
  };

  // summary 仍保有原生 Enter／Space 與無 JavaScript 時的展開行為。
  summary.setAttribute("aria-expanded", String(expanded));
  summary.addEventListener(
    "click",
    (event) => {
      event.preventDefault();
      setExpanded(!expanded);
    },
    options,
  );

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && expanded) {
        event.preventDefault();
        setExpanded(false, true);
      }
    },
    options,
  );

  document.addEventListener(
    "click",
    (event) => {
      if (!details.contains(event.target as Node)) setExpanded(false);
    },
    options,
  );

  details.addEventListener(
    "focusout",
    () => {
      requestAnimationFrame(() => {
        if (!details.contains(document.activeElement)) setExpanded(false);
      });
    },
    options,
  );

  desktop.addEventListener(
    "change",
    () => {
      if (!desktop.matches) return;

      if (details.contains(document.activeElement)) {
        document.querySelector<HTMLAnchorElement>(".brand")?.focus();
      }
      setExpanded(false);
    },
    options,
  );

  reduced.addEventListener(
    "change",
    () => {
      transition?.kill();
      details.open = expanded;
      gsap.set([panel, ...links], { clearProps: "opacity,transform" });
    },
    options,
  );

  document.addEventListener(
    "astro:before-swap",
    () => {
      abort.abort();
      transition?.kill();
    },
    { once: true },
  );
}

initNavigation();
document.addEventListener("astro:page-load", initNavigation);

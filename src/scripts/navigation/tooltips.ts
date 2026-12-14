function initTooltips() {
  const root = document.querySelector<HTMLElement>(".site-tools");
  if (!root || root.dataset.tooltipsReady) return;
  root.dataset.tooltipsReady = "true";

  // Tooltip 放在 body，避免被導覽列的捲動容器裁切。
  const tooltip = document.createElement("div");
  tooltip.id = "navigation-tooltip";
  tooltip.role = "tooltip";
  tooltip.hidden = true;
  tooltip.className =
    "fixed z-[100] max-w-60 rounded-md bg-stone-50 px-3 py-1.5 text-xs text-stone-950 shadow-md";
  document.body.append(tooltip);

  const abort = new AbortController();
  const options = { signal: abort.signal };
  let active: HTMLElement | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const hide = () => {
    clearTimeout(timer);
    active?.removeAttribute("aria-describedby");
    active = null;
    tooltip.hidden = true;
  };

  const scheduleHide = () => {
    clearTimeout(timer);
    timer = setTimeout(hide, 120);
  };

  const show = (trigger: HTMLElement) => {
    hide();
    active = trigger;
    tooltip.textContent = trigger.dataset.tooltip ?? "";
    tooltip.hidden = false;
    trigger.setAttribute("aria-describedby", tooltip.id);

    const rect = trigger.getBoundingClientRect();
    tooltip.style.left = `${Math.max(8, rect.left - tooltip.offsetWidth - 12)}px`;
    tooltip.style.top = `${Math.max(8, Math.min(innerHeight - tooltip.offsetHeight - 8, rect.top + (rect.height - tooltip.offsetHeight) / 2))}px`;
  };

  // 事件委派涵蓋 Astro 稍後插入的元件，不依賴初始化時的子節點清單。
  root.addEventListener(
    "mouseover",
    (event) => {
      const trigger = (event.target as Element).closest<HTMLElement>(
        "[data-tooltip]",
      );
      if (trigger && trigger !== active) show(trigger);
    },
    options,
  );

  root.addEventListener(
    "focusin",
    (event) => {
      const trigger = (event.target as Element).closest<HTMLElement>(
        "[data-tooltip]",
      );
      if (trigger) show(trigger);
    },
    options,
  );

  root.addEventListener(
    "mouseout",
    (event) => {
      if (active && !active.contains(event.relatedTarget as Node))
        scheduleHide();
    },
    options,
  );
  root.addEventListener("focusout", hide, options);
  root.addEventListener("click", hide, options);

  tooltip.addEventListener("mouseenter", () => clearTimeout(timer), options);
  tooltip.addEventListener("mouseleave", scheduleHide, options);

  // 提示本身可 hover，也能以 Escape 關閉，不強迫使用者移動游標。
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && active) {
        event.preventDefault();
        event.stopImmediatePropagation();
        hide();
      }
    },
    { ...options, capture: true },
  );

  window.addEventListener("scroll", hide, { ...options, capture: true });
  window.addEventListener("resize", hide, options);
  document.addEventListener(
    "astro:before-swap",
    () => {
      hide();
      abort.abort();
      tooltip.remove();
    },
    { once: true },
  );
}

initTooltips();
document.addEventListener("astro:page-load", initTooltips);

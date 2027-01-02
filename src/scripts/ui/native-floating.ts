import { gsap } from "gsap";
import { animateFloating } from "@/lib/ui/floating-motion";

type Side = "top" | "right" | "bottom" | "left";

class NativeFloating extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    if (this.cleanup) return;
    // 外部觸發元素保留原生結構，例如 details 的 summary。
    const trigger = this.dataset.triggerId
      ? document.getElementById(this.dataset.triggerId)
      : this.querySelector<HTMLElement>("[data-floating-trigger] > *");
    const panel = this.querySelector<HTMLElement>("[data-floating-content]");
    if (!trigger || !panel) return;

    const abort = new AbortController();
    const options = { signal: abort.signal };
    let timer: ReturnType<typeof setTimeout> | undefined;
    let open = false;
    let hovering = false;
    let dismissed = false;
    const tooltip = this.dataset.kind === "tooltip";
    const originalDescription = trigger.getAttribute("aria-describedby");
    const originalControls = trigger.getAttribute("aria-controls");
    const originalExpanded = trigger.getAttribute("aria-expanded");
    const restore = (name: string, value: string | null) => {
      if (value === null) trigger.removeAttribute(name);
      else trigger.setAttribute(name, value);
    };

    // 移至 body，避免父層的 overflow 或 transform 裁切浮層。
    document.body.append(panel);
    panel.style.maxWidth = "calc(100vw - 1rem)";
    panel.style.maxHeight = "calc(100dvh - 1rem)";

    if (!tooltip) {
      trigger.setAttribute("aria-controls", panel.id);
      trigger.setAttribute("aria-expanded", "false");
    }

    const position = () => {
      const rect = trigger.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      panel.style.overflowY =
        panel.scrollHeight > innerHeight - 16 ? "auto" : "visible";
      const offset = Number(this.dataset.offset);
      let side = (this.dataset.side ?? "top") as Side;
      const space = {
        top: rect.top,
        bottom: innerHeight - rect.bottom,
        left: rect.left,
        right: viewportWidth - rect.right,
      };
      const opposite: Record<Side, Side> = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left",
      };
      const needed =
        (side === "top" || side === "bottom" ? height : width) + offset + 8;
      if (space[side] < needed && space[opposite[side]] > space[side])
        side = opposite[side];
      const vertical = side === "top" || side === "bottom";
      const align = this.dataset.align;
      let left = vertical
        ? rect.left + (rect.width - width) / 2
        : side === "left"
          ? rect.left - width - offset
          : rect.right + offset;
      let top = vertical
        ? side === "top"
          ? rect.top - height - offset
          : rect.bottom + offset
        : rect.top + (rect.height - height) / 2;
      if (vertical && align === "start") left = rect.left;
      if (vertical && align === "end") left = rect.right - width;
      if (!vertical && align === "start") top = rect.top;
      if (!vertical && align === "end") top = rect.bottom - height;
      left = Math.max(8, Math.min(left, viewportWidth - width - 8));
      top = Math.max(8, Math.min(top, innerHeight - height - 8));
      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
      panel.dataset.side = side;
      panel.style.transformOrigin = vertical
        ? `center ${side === "top" ? "bottom" : "top"}`
        : `${side === "left" ? "right" : "left"} center`;
      const arrow = panel.querySelector<HTMLElement>("[data-floating-arrow]");
      if (arrow) {
        arrow.style.left = vertical
          ? `${Math.max(12, Math.min(width - 12, rect.left + rect.width / 2 - left)) - 3}px`
          : side === "left"
            ? "calc(100% - 3px)"
            : "-3px";
        arrow.style.top = vertical
          ? side === "top"
            ? "calc(100% - 3px)"
            : "-3px"
          : `${Math.max(12, Math.min(height - 12, rect.top + rect.height / 2 - top)) - 3}px`;
      }
    };

    const hide = () => {
      clearTimeout(timer);
      if (!open) return;
      open = false;
      restore("aria-describedby", originalDescription);
      if (!tooltip) trigger.setAttribute("aria-expanded", "false");
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      animateFloating(panel, false, () => {
        panel.hidden = true;
      });
    };
    document.addEventListener(
      "native-tooltip:open",
      (event) => {
        if (tooltip && (event as CustomEvent<string>).detail !== panel.id)
          hide();
      },
      options,
    );
    const show = () => {
      clearTimeout(timer);
      if (dismissed || open) return;
      if (tooltip) {
        // 巢狀卡片與圖示共用提示時，只顯示目前的那一個。
        document.dispatchEvent(
          new CustomEvent("native-tooltip:open", { detail: panel.id }),
        );
      }
      open = true;
      panel.hidden = false;
      panel.inert = false;
      panel.removeAttribute("aria-hidden");
      if (tooltip)
        trigger.setAttribute(
          "aria-describedby",
          [originalDescription, panel.id].filter(Boolean).join(" "),
        );
      else trigger.setAttribute("aria-expanded", "true");
      position();
      animateFloating(panel, true);
    };
    const scheduleClose = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (
          !hovering &&
          !trigger.contains(document.activeElement) &&
          !panel.contains(document.activeElement)
        )
          hide();
      }, Number(this.dataset.closeDelay));
    };
    for (const element of [trigger, panel]) {
      element.addEventListener(
        "pointerenter",
        (event) => {
          if (event.pointerType === "touch") return;
          hovering = true;
          clearTimeout(timer);
          timer = setTimeout(
            show,
            element === panel ? 0 : Number(this.dataset.openDelay),
          );
        },
        options,
      );
      element.addEventListener(
        "pointerleave",
        () => {
          hovering = false;
          dismissed = false;
          scheduleClose();
        },
        options,
      );
      element.addEventListener(
        "focusin",
        (event) => {
          if (element === panel || event.target === trigger) show();
        },
        options,
      );
      element.addEventListener(
        "focusout",
        () => {
          dismissed = false;
          scheduleClose();
        },
        options,
      );
    }
    trigger.addEventListener(
      "click",
      () => {
        if (this.hasAttribute("data-open-on-click")) {
          dismissed = false;
          show();
        } else if (tooltip) {
          dismissed = true;
          hide();
        }
      },
      options,
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape" && open) {
          dismissed = true;
          hide();
        }
      },
      options,
    );
    document.addEventListener(
      "pointerdown",
      (event) => {
        if (
          !trigger.contains(event.target as Node) &&
          !panel.contains(event.target as Node)
        )
          hide();
      },
      options,
    );
    window.addEventListener(
      "scroll",
      () => {
        if (open) position();
      },
      { ...options, capture: true },
    );
    window.addEventListener(
      "resize",
      () => {
        if (open) position();
      },
      options,
    );
    const observer = new ResizeObserver(() => {
      if (open) position();
    });
    observer.observe(panel);
    observer.observe(trigger);

    this.cleanup = () => {
      clearTimeout(timer);
      abort.abort();
      observer.disconnect();
      gsap.killTweensOf(panel);
      restore("aria-describedby", originalDescription);
      restore("aria-controls", originalControls);
      restore("aria-expanded", originalExpanded);
      panel.hidden = true;
      this.append(panel);
      this.cleanup = undefined;
    };
    document.addEventListener(
      "astro:before-swap",
      () => this.cleanup?.(),
      options,
    );
  }

  disconnectedCallback() {
    this.cleanup?.();
  }
}

if (!customElements.get("native-floating"))
  customElements.define("native-floating", NativeFloating);

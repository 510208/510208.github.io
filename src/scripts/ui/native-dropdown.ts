import { gsap } from "gsap";
import { animateFloating } from "@/lib/ui/floating-motion";
import { dropdownTabTarget } from "@/lib/ui/dropdown-focus";

type Side = "top" | "bottom" | "left" | "right";

export interface DropdownSelectDetail {
  item: HTMLElement;
  value: string | undefined;
  originalEvent: MouseEvent;
}

class NativeDropdown extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    // 自訂元素可能在子節點解析完成前掛載，延後初始化以支援重新插入頁面。
    queueMicrotask(() => {
      if (this.isConnected && !this.cleanup) this.initialize();
    });
  }

  private initialize() {
    const trigger = this.querySelector<HTMLElement>(
      "[data-dropdown-trigger], [data-dropdown-trigger-wrapper] > button",
    );
    const panel = this.querySelector<HTMLElement>("[data-dropdown-content]");
    if (!trigger || !panel) return;

    const abort = new AbortController();
    const options = { signal: abort.signal };
    const marker = document.createComment("dropdown-content");
    panel.before(marker);
    document.body.append(panel);
    const original = new Map(
      ["id", "aria-controls", "aria-haspopup", "aria-expanded"].map((name) => [
        name,
        trigger.getAttribute(name),
      ]),
    );
    trigger.id ||= `${panel.id}-trigger`;
    trigger.setAttribute("aria-controls", panel.id);
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    if (
      !panel.hasAttribute("aria-label") &&
      !panel.hasAttribute("aria-labelledby")
    )
      panel.setAttribute("aria-labelledby", trigger.id);

    let open = false;
    let search = "";
    let searchTimer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;
    const allItems = () =>
      Array.from(panel.querySelectorAll<HTMLElement>("[data-dropdown-item]"));
    const items = () =>
      allItems().filter(
        (item) =>
          !item.hasAttribute("data-disabled") &&
          !item.hidden &&
          item.getClientRects().length > 0,
      );
    const focusItem = (item?: HTMLElement) => {
      (item ?? panel).focus({ preventScroll: true });
      if (!item) return;
      const bounds = panel.getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      if (rect.top < bounds.top) panel.scrollTop -= bounds.top - rect.top;
      if (rect.bottom > bounds.bottom)
        panel.scrollTop += rect.bottom - bounds.bottom;
    };

    for (const group of panel.querySelectorAll<HTMLElement>(
      "[data-dropdown-radio-group]",
    )) {
      for (const item of group.querySelectorAll<HTMLElement>(
        '[role="menuitemradio"]',
      )) {
        item.setAttribute(
          "aria-checked",
          String(item.dataset.value === group.dataset.value),
        );
      }
    }

    const position = () => {
      const rect = trigger.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      const offset = Number(panel.dataset.offset) || 0;
      const opposite: Record<Side, Side> = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left",
      };
      const space = {
        top: rect.top,
        bottom: viewportHeight - rect.bottom,
        left: rect.left,
        right: viewportWidth - rect.right,
      };
      let side = panel.dataset.preferredSide as Side;
      const needed =
        side === "top" || side === "bottom"
          ? panel.scrollHeight + 2
          : panel.offsetWidth;
      if (
        space[side] < needed + offset + 8 &&
        space[opposite[side]] > space[side]
      )
        side = opposite[side];
      const vertical = side === "top" || side === "bottom";
      // 不在重新定位時先放大高度，否則瀏覽器會把已捲動的位置夾回較小值。
      panel.style.maxHeight = `${Math.max(0, vertical ? space[side] - offset - 8 : viewportHeight - 16)}px`;
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      const align = panel.dataset.align;
      const rtl = getComputedStyle(trigger).direction === "rtl";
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
      if (vertical && align !== "center")
        left = (align === "start") !== rtl ? rect.left : rect.right - width;
      if (!vertical && align === "start") top = rect.top;
      if (!vertical && align === "end") top = rect.bottom - height;
      panel.style.left = `${Math.max(8, Math.min(left, viewportWidth - width - 8))}px`;
      panel.style.top = `${Math.max(8, Math.min(top, viewportHeight - height - 8))}px`;
      panel.style.direction = rtl ? "rtl" : "ltr";
      panel.dataset.side = side;
      panel.style.transformOrigin = vertical
        ? `center ${side === "top" ? "bottom" : "top"}`
        : `${side === "left" ? "right" : "left"} center`;
    };

    const close = (restoreFocus = false) => {
      if (!open) return;
      open = false;
      clearTimeout(searchTimer);
      search = "";
      trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) trigger.focus({ preventScroll: true });
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      panel.dataset.state = "closed";
      animateFloating(panel, false, () => {
        panel.hidden = true;
      });
      this.dispatchEvent(
        new CustomEvent("dropdown:open-change", {
          bubbles: true,
          detail: { open: false },
        }),
      );
    };

    const show = (last = false) => {
      if (
        trigger.matches(":disabled") ||
        trigger.getAttribute("aria-disabled") === "true"
      )
        return;
      document.dispatchEvent(
        new CustomEvent("dropdown:opening", { detail: panel }),
      );
      open = true;
      panel.hidden = false;
      panel.inert = false;
      panel.removeAttribute("aria-hidden");
      panel.dataset.state = "open";
      trigger.setAttribute("aria-expanded", "true");
      position();
      animateFloating(panel, true);
      focusItem(last ? items().at(-1) : items()[0]);
      this.dispatchEvent(
        new CustomEvent("dropdown:open-change", {
          bubbles: true,
          detail: { open: true },
        }),
      );
    };

    trigger.addEventListener(
      "click",
      () => (open ? close(true) : show()),
      options,
    );
    trigger.addEventListener(
      "keydown",
      (event) => {
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        show(event.key === "ArrowUp");
      },
      options,
    );

    panel.addEventListener(
      "keydown",
      (event) => {
        const enabled = items();
        const index = enabled.indexOf(document.activeElement as HTMLElement);
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          close(true);
        } else if (event.key === "Tab") {
          // 浮層位於 body 尾端，依觸發器原本位置決定前後焦點。
          event.preventDefault();
          const target = dropdownTabTarget(trigger, panel, event.shiftKey);
          close();
          target.focus();
        } else if (
          ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
        ) {
          event.preventDefault();
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? enabled.length - 1
                : (index +
                    (event.key === "ArrowDown" ? 1 : -1) +
                    enabled.length) %
                  enabled.length;
          focusItem(enabled[next]);
        } else if (event.key === " " || event.key === "Enter") {
          if (!search || event.key === "Enter") {
            event.preventDefault();
            enabled[index]?.click();
            return;
          }
        }
        if (
          event.key.length !== 1 ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        search += event.key.toLocaleLowerCase();
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          search = "";
        }, 700);
        const query = [...search].every((letter) => letter === search[0])
          ? search[0]
          : search;
        const ordered = [
          ...enabled.slice(index + 1),
          ...enabled.slice(0, index + 1),
        ];
        const match = ordered.find((item) =>
          (item.dataset.textValue ?? item.textContent ?? "")
            .trim()
            .toLocaleLowerCase()
            .startsWith(query),
        );
        if (match) focusItem(match);
      },
      options,
    );

    panel.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        const item = (event.target as Element).closest<HTMLElement>(
          "[data-dropdown-item]",
        );
        if (item && !item.hasAttribute("data-disabled")) focusItem(item);
      },
      options,
    );

    panel.addEventListener(
      "click",
      (event) => {
        const item = (event.target as Element).closest<HTMLElement>(
          "[data-dropdown-item]",
        );
        if (!item || !panel.contains(item)) return;
        if (item.hasAttribute("data-disabled")) {
          event.preventDefault();
          return;
        }
        if (event.defaultPrevented) return;
        // Portal 使項目離開 root；統一由 root 發送事件，呼叫端不依賴 DOM 搬移細節。
        const accepted = this.dispatchEvent(
          new CustomEvent<DropdownSelectDetail>("dropdown:select", {
            bubbles: true,
            cancelable: true,
            detail: { item, value: item.dataset.value, originalEvent: event },
          }),
        );
        if (!accepted) {
          event.preventDefault();
          return;
        }
        const role = item.getAttribute("role");
        if (role === "menuitemcheckbox") {
          const checked = item.getAttribute("aria-checked") !== "true";
          item.setAttribute("aria-checked", String(checked));
          this.dispatchEvent(
            new CustomEvent("dropdown:checked-change", {
              bubbles: true,
              detail: { item, value: item.dataset.value, checked },
            }),
          );
        }
        if (role === "menuitemradio") {
          const group = item.closest<HTMLElement>(
            "[data-dropdown-radio-group]",
          );
          if (group && group.dataset.value !== item.dataset.value) {
            group.dataset.value = item.dataset.value;
            for (const radio of group.querySelectorAll<HTMLElement>(
              '[role="menuitemradio"]',
            ))
              radio.setAttribute("aria-checked", String(radio === item));
            this.dispatchEvent(
              new CustomEvent("dropdown:value-change", {
                bubbles: true,
                detail: { group, value: item.dataset.value },
              }),
            );
          }
        }
        if (item.dataset.closeOnSelect !== "false") close(true);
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
          close();
      },
      options,
    );
    document.addEventListener(
      "focusin",
      (event) => {
        if (
          !trigger.contains(event.target as Node) &&
          !panel.contains(event.target as Node)
        )
          close();
      },
      options,
    );
    document.addEventListener(
      "dropdown:opening",
      (event) => {
        if ((event as CustomEvent).detail !== panel) close();
      },
      options,
    );
    const reposition = () => {
      if (!open || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (open) position();
      });
    };
    window.addEventListener("scroll", reposition, {
      ...options,
      capture: true,
    });
    window.addEventListener("resize", reposition, options);
    const observer = new ResizeObserver(reposition);
    observer.observe(trigger);
    observer.observe(panel);

    this.cleanup = () => {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(searchTimer);
      gsap.killTweensOf(panel);
      panel.hidden = true;
      panel.inert = true;
      panel.dataset.state = "closed";
      marker.replaceWith(panel);
      for (const [name, value] of original) {
        if (value === null) trigger.removeAttribute(name);
        else trigger.setAttribute(name, value);
      }
      this.cleanup = undefined;
    };
    document.addEventListener(
      "astro:before-swap",
      () => this.cleanup?.(),
      options,
    );
    if (this.dataset.defaultOpen === "true") show();
  }

  disconnectedCallback() {
    this.cleanup?.();
  }
}

if (!customElements.get("native-dropdown"))
  customElements.define("native-dropdown", NativeDropdown);

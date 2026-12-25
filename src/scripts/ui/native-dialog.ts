import { animateDialog } from "@/lib/ui/dialog-motion";

class NativeDialog extends HTMLElement {
  private dialog: HTMLDialogElement | null = null;
  private trigger: HTMLElement | null = null;
  private controller: AbortController | null = null;

  connectedCallback() {
    if (this.controller) return;

    this.dialog = this.querySelector<HTMLDialogElement>(
      '[data-slot="dialog-content"]',
    );
    this.trigger = this.querySelector<HTMLElement>("[data-dialog-trigger]");

    if (!this.dialog || !this.trigger) return;

    this.controller = new AbortController();
    const { signal } = this.controller;

    this.trigger.setAttribute("aria-controls", this.dialog.id);
    this.trigger.setAttribute("aria-expanded", "false");
    this.trigger.addEventListener("click", this.open, { signal });
    this.dialog.addEventListener("cancel", this.cancel, { signal });
    this.dialog.addEventListener("click", this.clickBackdrop, { signal });
    this.dialog.addEventListener("close", this.syncClosedState, { signal });

    this.querySelectorAll<HTMLElement>("[data-dialog-close]").forEach((close) =>
      close.addEventListener("click", this.close, { signal }),
    );

    if (this.dataset.defaultOpen === "true") this.open();
  }

  disconnectedCallback() {
    this.controller?.abort();
    this.controller = null;

    if (this.dialog?.open) this.dialog.close();
  }

  private open = () => {
    if (!this.dialog || !this.trigger || this.dialog.open) return;

    this.dialog.showModal();
    this.dialog.dataset.state = "open";
    this.trigger.setAttribute("aria-expanded", "true");
    animateDialog(this.dialog, true);
    this.dispatchEvent(new CustomEvent("dialog:open"));
  };

  private close = () => {
    if (!this.dialog?.open || this.dialog.dataset.state === "closing") return;

    this.dialog.dataset.state = "closing";
    animateDialog(this.dialog, false, () => {
      this.dialog?.close();
      this.trigger?.focus({ preventScroll: true });
    });
  };

  private cancel = (event: Event) => {
    event.preventDefault();
    this.close();
  };

  private clickBackdrop = (event: MouseEvent) => {
    if (event.target === this.dialog) this.close();
  };

  private syncClosedState = () => {
    if (!this.dialog || !this.trigger) return;

    this.dialog.dataset.state = "closed";
    this.trigger.setAttribute("aria-expanded", "false");
    this.dispatchEvent(new CustomEvent("dialog:close"));
  };
}

if (!customElements.get("native-dialog")) {
  customElements.define("native-dialog", NativeDialog);
}

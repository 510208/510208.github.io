import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type Ref,
} from "react";
import { useGSAP } from "@gsap/react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { animateDialog } from "@/lib/ui/dialog-motion";
import "./dialog.css";

type DialogState = {
  contentId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  trigger: { current: HTMLElement | null };
};

const DialogContext = createContext<DialogState | null>(null);

type DialogProps = ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Dialog({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  className,
  ...props
}: DialogProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const trigger = useRef<HTMLElement | null>(null);
  const contentId = useId();
  const open = controlledOpen ?? internalOpen;
  const setOpen = (value: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };

  return (
    <DialogContext.Provider value={{ contentId, open, setOpen, trigger }}>
      <div
        data-slot="dialog"
        className={cn("contents", className)}
        {...props}
      >
        {children}
      </div>
    </DialogContext.Provider>
  );
}

type DialogTriggerProps = ComponentProps<"button"> & {
  asChild?: boolean;
};

function DialogTrigger({
  asChild = false,
  onClick,
  ref,
  ...props
}: DialogTriggerProps) {
  const context = useContext(DialogContext);
  if (!context) throw new Error("DialogTrigger 必須放在 Dialog 內");

  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      {...props}
      ref={mergeRefs(ref, context.trigger)}
      type={asChild ? undefined : "button"}
      data-slot="dialog-trigger"
      aria-haspopup="dialog"
      aria-controls={context.contentId}
      aria-expanded={context.open}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) context.setOpen(true);
      }}
    />
  );
}

function DialogContent({
  className,
  onCancel,
  onClick,
  onClose,
  ref,
  ...props
}: ComponentProps<"dialog">) {
  const context = useContext(DialogContext);
  const localRef = useRef<HTMLDialogElement | null>(null);

  if (!context) throw new Error("DialogContent 必須放在 Dialog 內");

  useGSAP(
    () => {
      const dialog = localRef.current;
      if (!dialog) return;

      if (context.open) {
        if (!dialog.open) dialog.showModal();
        animateDialog(dialog, true);
        return;
      }

      if (!dialog.open) return;

      animateDialog(dialog, false, () => {
        if (dialog.open) dialog.close();
        context.trigger.current?.focus({ preventScroll: true });
      });
    },
    {
      dependencies: [context.open],
      scope: localRef,
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    const dialog = localRef.current;

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      {...props}
      id={context.contentId}
      ref={mergeRefs(ref, localRef)}
      data-slot="dialog-content"
      data-state={context.open ? "open" : "closed"}
      className={cn(className)}
      onCancel={(event) => {
        onCancel?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        context.setOpen(false);
      }}
      onClose={(event) => {
        onClose?.(event);
        if (!event.defaultPrevented && context.open) context.setOpen(false);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && event.target === event.currentTarget) {
          context.setOpen(false);
        }
      }}
    />
  );
}

type DialogCloseProps = ComponentProps<"button"> & {
  asChild?: boolean;
};

function DialogClose({ asChild = false, onClick, ...props }: DialogCloseProps) {
  const context = useContext(DialogContext);
  if (!context) throw new Error("DialogClose 必須放在 Dialog 內");

  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      {...props}
      type={asChild ? undefined : "button"}
      data-slot="dialog-close"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) context.setOpen(false);
      }}
    />
  );
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (value: T | null) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref === "function") return ref(value);
      if (ref) ref.current = value;
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup?.());
      refs.forEach((ref) => {
        if (ref && typeof ref !== "function") ref.current = null;
      });
    };
  };
}

export { Dialog, DialogTrigger, DialogContent, DialogClose };


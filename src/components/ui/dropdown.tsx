import {
  createContext,
  useContext,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import { DropdownMenu as Primitive } from "radix-ui";
import { Check, Circle, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./variants";
import { dropdownStyles } from "./dropdown-styles";
import "./dropdown.css";
import { dropdownTabTarget } from "@/lib/ui/dropdown-focus";

type DropdownState = {
  change: (open: boolean) => void;
  trigger: { current: HTMLButtonElement | null };
  tabTarget: { current: HTMLElement | null };
};
const DropdownContext = createContext<DropdownState | null>(null);

function Dropdown({
  modal = false,
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: ComponentProps<typeof Primitive.Root>) {
  const [internal, setInternal] = useState(defaultOpen);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const tabTarget = useRef<HTMLElement | null>(null);
  const change = (value: boolean) => {
    if (controlled === undefined) setInternal(value);
    onOpenChange?.(value);
  };
  return (
    <DropdownContext.Provider value={{ change, trigger, tabTarget }}>
      <Primitive.Root
        modal={modal}
        open={controlled ?? internal}
        onOpenChange={change}
        {...props}
      >
        {children}
      </Primitive.Root>
    </DropdownContext.Provider>
  );
}

type DropdownTriggerProps = ComponentProps<typeof Primitive.Trigger> & {
  variant?: "outline" | "ghost";
};

function DropdownTrigger({
  className,
  asChild,
  variant = "outline",
  ref: forwardedRef,
  ...props
}: DropdownTriggerProps) {
  const context = useContext(DropdownContext);
  return (
    <Primitive.Trigger
      data-slot="dropdown-trigger"
      asChild={asChild}
      ref={(element) => {
        if (context) context.trigger.current = element;
        if (typeof forwardedRef === "function") return forwardedRef(element);
        if (forwardedRef) forwardedRef.current = element;
      }}
      className={cn(
        !asChild && buttonVariants({ variant, shape: "rounded" }),
        className,
      )}
      {...props}
    />
  );
}

function DropdownContent({
  className,
  sideOffset = 8,
  collisionPadding = 8,
  align = "start",
  onKeyDown,
  onCloseAutoFocus,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  const context = useContext(DropdownContext);
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="dropdown-content"
        data-dropdown-react
        className={cn("dropdown-content", dropdownStyles.content, className)}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        align={align}
        loop
        {...props}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            event.defaultPrevented ||
            event.key !== "Tab" ||
            !context?.trigger.current
          )
            return;
          event.preventDefault();
          context.tabTarget.current = dropdownTabTarget(
            context.trigger.current,
            event.currentTarget,
            event.shiftKey,
          );
          context.change(false);
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event);
          const target = context?.tabTarget.current;
          if (context) context.tabTarget.current = null;
          if (!event.defaultPrevented && target) {
            event.preventDefault();
            target.focus();
          }
        }}
      />
    </Primitive.Portal>
  );
}

type ItemProps = ComponentProps<typeof Primitive.Item> & {
  variant?: "default" | "destructive";
  inset?: boolean;
};
function DropdownItem({
  className,
  variant = "default",
  inset,
  ...props
}: ItemProps) {
  return (
    <Primitive.Item
      data-slot="dropdown-item"
      data-variant={variant}
      className={cn(dropdownStyles.item, inset && "pl-8", className)}
      {...props}
    />
  );
}

function DropdownCheckboxItem({
  className,
  children,
  checked,
  ...props
}: ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem
      data-slot="dropdown-checkbox-item"
      checked={checked}
      className={cn(dropdownStyles.item, "pl-8", className)}
      {...props}
    >
      <span className={dropdownStyles.indicator}>
        <Primitive.ItemIndicator>
          {checked === "indeterminate" ? (
            <Minus aria-hidden="true" />
          ) : (
            <Check aria-hidden="true" />
          )}
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.CheckboxItem>
  );
}

function DropdownRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem
      data-slot="dropdown-radio-item"
      className={cn(dropdownStyles.item, "pl-8", className)}
      {...props}
    >
      <span className={dropdownStyles.indicator}>
        <Primitive.ItemIndicator>
          <Circle className="size-2 fill-current" aria-hidden="true" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.RadioItem>
  );
}

function DropdownLabel({
  className,
  ...props
}: ComponentProps<typeof Primitive.Label>) {
  return (
    <Primitive.Label
      data-slot="dropdown-label"
      className={cn(dropdownStyles.label, className)}
      {...props}
    />
  );
}

function DropdownSeparator({
  className,
  ...props
}: ComponentProps<typeof Primitive.Separator>) {
  return (
    <Primitive.Separator
      data-slot="dropdown-separator"
      className={cn(dropdownStyles.separator, className)}
      {...props}
    />
  );
}

function DropdownShortcut({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-shortcut"
      className={cn(dropdownStyles.shortcut, className)}
      {...props}
    />
  );
}

const DropdownGroup = Primitive.Group;
const DropdownRadioGroup = Primitive.RadioGroup;

export {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownCheckboxItem,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownGroup,
  DropdownLabel,
  DropdownSeparator,
  DropdownShortcut,
};

import * as React from "react";
import { Tooltip as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { tooltipStyles, floatingArrowStyles } from "./floating-styles";
import { useFloatingPresence } from "./use-floating-presence";

const OpenContext = React.createContext(false);
const ProviderContext = React.createContext(false);

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof Primitive.Provider>) {
  return (
    <ProviderContext.Provider value={true}>
      <Primitive.Provider delayDuration={delayDuration} {...props} />
    </ProviderContext.Provider>
  );
}

function Tooltip({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof Primitive.Root>) {
  const hasProvider = React.useContext(ProviderContext);
  const [internal, setInternal] = React.useState(defaultOpen);
  const open = controlled ?? internal;
  const change = (value: boolean) => {
    if (controlled === undefined) setInternal(value);
    onOpenChange?.(value);
  };
  const root = (
    <Primitive.Root {...props} open={open} onOpenChange={change}>
      {children}
    </Primitive.Root>
  );
  return (
    <OpenContext.Provider value={open}>
      {hasProvider ? root : <TooltipProvider>{root}</TooltipProvider>}
    </OpenContext.Provider>
  );
}

function TooltipTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

type ContentProps = Omit<
  React.ComponentProps<typeof Primitive.Content>,
  "forceMount"
> & {
  arrow?: boolean;
};

function TooltipContent({
  className,
  children,
  arrow = false,
  sideOffset = 8,
  ref: forwardedRef,
  style,
  ...props
}: ContentProps) {
  const open = React.useContext(OpenContext);
  const { ref, visible } = useFloatingPresence(open, forwardedRef);
  if (!visible) return null;

  return (
    <Primitive.Portal forceMount>
      <Primitive.Content
        {...props}
        forceMount
        ref={ref}
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        aria-hidden={open ? undefined : true}
        inert={!open ? true : undefined}
        className={cn(tooltipStyles, className)}
        style={{
          ...style,
          pointerEvents: open ? style?.pointerEvents : "none",
          maxWidth: "calc(100vw - 1rem)",
          transformOrigin: "var(--radix-tooltip-content-transform-origin)",
        }}
      >
        {children}
        {arrow && (
          <Primitive.Arrow
            width={8}
            height={4}
            className={floatingArrowStyles}
          />
        )}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };

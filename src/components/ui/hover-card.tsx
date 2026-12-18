import * as React from "react";
import { HoverCard as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { hoverCardStyles, floatingArrowStyles } from "./floating-styles";
import { useFloatingPresence } from "./use-floating-presence";

const OpenContext = React.createContext(false);

function HoverCard({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof Primitive.Root>) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const open = controlled ?? internal;
  const change = (value: boolean) => {
    if (controlled === undefined) setInternal(value);
    onOpenChange?.(value);
  };
  return (
    <OpenContext.Provider value={open}>
      <Primitive.Root {...props} open={open} onOpenChange={change}>
        {children}
      </Primitive.Root>
    </OpenContext.Provider>
  );
}

function HoverCardTrigger(
  props: React.ComponentProps<typeof Primitive.Trigger>,
) {
  return <Primitive.Trigger data-slot="hover-card-trigger" {...props} />;
}

type ContentProps = Omit<
  React.ComponentProps<typeof Primitive.Content>,
  "forceMount"
> & {
  arrow?: boolean;
  media?: React.ReactNode;
};

function HoverCardContent({
  className,
  children,
  arrow = false,
  sideOffset = 8,
  ref: forwardedRef,
  style,
  media,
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
        data-slot="hover-card-content"
        sideOffset={sideOffset}
        aria-hidden={open ? undefined : true}
        inert={!open ? true : undefined}
        className={cn(hoverCardStyles, media && "p-0", className)}
        style={{
          ...style,
          pointerEvents: open ? style?.pointerEvents : "none",
          maxWidth: "calc(100vw - 1rem)",
          transformOrigin: "var(--radix-hover-card-content-transform-origin)",
        }}
      >
        {media ? (
          <>
            <div className="overflow-hidden rounded-t-2xl [&>img]:block [&>img]:w-full [&>img]:object-cover">
              {media}
            </div>
            <div className="px-5 pt-3 pb-4">{children}</div>
          </>
        ) : (
          children
        )}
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

export { HoverCard, HoverCardTrigger, HoverCardContent };

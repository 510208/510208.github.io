import { useCallback, useLayoutEffect, useState, type Ref } from "react";
import { animateFloating } from "@/lib/ui/floating-motion";

export function useFloatingPresence(
  open: boolean,
  forwardedRef?: Ref<HTMLDivElement>,
) {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [present, setPresent] = useState(open);
  const visible = open || present;
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      setElement(node);
      if (typeof forwardedRef === "function") return forwardedRef(node);
      if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  useLayoutEffect(() => {
    if (!element) return;
    if (open) setPresent(true);
    // Portal 可能晚於父層掛載，取得實際節點後才播放，退場結束再卸載。
    const tween = animateFloating(element, open, () => {
      if (!open) setPresent(false);
    });
    return () => {
      tween.kill();
    };
  }, [open, element]);

  return { ref, visible };
}

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

type Point = { x: number; y: number };
const origin: Point = { x: 0, y: 0 };

export function useGalleryZoom() {
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState<Point>(origin);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{
    pointerId: number;
    start: Point;
    offset: Point;
  } | null>(null);

  const reset = () => {
    setScale(1);
    setOffset(origin);
    setDragging(false);
    drag.current = null;
  };

  useEffect(() => {
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  const change = (amount: number) => {
    setScale((current) => Math.min(4, Math.max(1, current + amount)));
    setOffset(origin);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || scale <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      pointerId: event.pointerId,
      start: { x: event.clientX, y: event.clientY },
      offset,
    };
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = drag.current;
    const element = viewport.current;
    if (!gesture || gesture.pointerId !== event.pointerId || !element) return;
    // 依 object-contain 後的實際圖片大小限制拖曳，避免把圖片完全拖出視窗。
    const image = element.querySelector("img");
    const ratio =
      image?.naturalWidth && image.naturalHeight
        ? Math.min(
            element.clientWidth / image.naturalWidth,
            element.clientHeight / image.naturalHeight,
          )
        : 1;
    const imageWidth = image?.naturalWidth
      ? image.naturalWidth * ratio
      : element.clientWidth;
    const imageHeight = image?.naturalHeight
      ? image.naturalHeight * ratio
      : element.clientHeight;
    const limitX = Math.max(0, (imageWidth * scale - element.clientWidth) / 2);
    const limitY = Math.max(
      0,
      (imageHeight * scale - element.clientHeight) / 2,
    );
    setOffset({
      x: Math.max(
        -limitX,
        Math.min(limitX, gesture.offset.x + event.clientX - gesture.start.x),
      ),
      y: Math.max(
        -limitY,
        Math.min(limitY, gesture.offset.y + event.clientY - gesture.start.y),
      ),
    });
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    drag.current = null;
    setDragging(false);
  };

  return {
    viewport,
    scale,
    offset,
    dragging,
    change,
    reset,
    toggle: () => (scale === 1 ? change(1) : reset()),
    onPointerDown,
    onPointerMove,
    onPointerUp,
  };
}

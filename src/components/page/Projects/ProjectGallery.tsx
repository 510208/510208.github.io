import { useSiteI18n, withLocale } from "@/i18n/react";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { Expand, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import "./project-gallery.css";

import type { GalleryImage } from "@/lib/projects/images";
import { useGalleryZoom } from "./useGalleryZoom";

const galleryText = (t: ReturnType<typeof useSiteI18n>["t"]) => ({
  zh: {
    unavailable: t("圖片暫時無法載入"),
    openOriginal: t("開啟原圖（另開新視窗）"),
    prev: t("上一張圖片"),
    next: t("下一張圖片"),
    gallery: (title: string) => t("{0} 圖片展示", { 0: title }),
    carousel: t("圖片輪播"),
    image: t("圖片"),
    slide: (n: number, total: number) =>
      t("第 {0} 張，共 {1} 張", { 0: n, 1: total }),
    enlarge: (alt: string) => t("放大圖片：{0}", { 0: alt }),
    expand: t("放大檢視圖片"),
    choose: t("選擇專案圖片"),
    thumb: (n: number, alt: string) => t("第 {0} 張：{1}", { 0: n, 1: alt }),
    viewer: (title: string) => t("{0} 圖片檢視器", { 0: title }),
    closeViewer: t("關閉圖片檢視器"),
  },
});

function GalleryArrow({ next = false }: { next?: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={next ? "m9 5 7 7-7 7" : "m15 5-7 7 7 7"} />
    </svg>
  );
}

function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: GalleryImage[];
}) {
  const { t: translate, text } = useSiteI18n();
  const t = galleryText(translate).zh;
  const id = useId();
  const [index, setIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Set<string>>(new Set());
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const zoom = useGalleryZoom();
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const image = images[index];
  const previousImage = previousIndex == null ? null : images[previousIndex];
  const multiple = images.length > 1;
  const imageState = !previousImage
    ? "idle"
    : loaded.has(`${expanded ? "full" : "preview"}:${image?.src}`) ||
        failed.has(image?.src)
      ? "running"
      : "loading";

  useEffect(() => {
    if (imageState !== "running") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => setPreviousIndex(null),
      reduced ? 0 : 360,
    );
    return () => window.clearTimeout(timer);
  }, [imageState, index]);

  useEffect(() => {
    const strip = thumbs.current[index]?.parentElement;
    const thumb = thumbs.current[index];
    if (!strip || !thumb) return;
    // 僅移動控制列，避免切換圖片時捲動整個頁面。
    strip.scrollTo({
      left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.offsetWidth / 2,
    });
  }, [index]);

  useEffect(() => {
    if (!expanded) return;
    const element = dialog.current;
    if (!element) return;
    opener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      if (opener.current?.isConnected)
        opener.current.focus({ preventScroll: true });
    };
  }, [expanded]);

  useEffect(() => {
    const close = () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      setExpanded(false);
      setClosing(false);
    };
    window.addEventListener("pagehide", close);
    document.addEventListener("astro:before-swap", close);
    return () => {
      window.removeEventListener("pagehide", close);
      document.removeEventListener("astro:before-swap", close);
    };
  }, []);

  const openViewer = () => {
    zoom.reset();
    setClosing(false);
    setExpanded(true);
  };
  const closeViewer = () => {
    if (closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setExpanded(false);
      return;
    }
    // 關閉動畫結束後才移除模態狀態，過程中仍維持焦點與捲動鎖定。
    setClosing(true);
    closeTimer.current = setTimeout(() => {
      setExpanded(false);
      setClosing(false);
    }, 200);
  };

  const select = (next: number) => {
    if (images.length === 0) return;
    const target = (next + images.length) % images.length;
    if (target === index || closing) return;
    zoom.reset();
    setDirection(next < index ? "prev" : "next");
    // 下一張載入前保留目前圖片，連續點擊也不會閃成空白。
    if (imageState !== "loading") setPreviousIndex(index);
    setIndex(target);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || closing) return;
    if (expanded && ["+", "=", "-", "0"].includes(event.key)) {
      event.preventDefault();
      if (event.key === "0") zoom.reset();
      else zoom.change(event.key === "-" ? -0.5 : 0.5);
      return;
    }
    if (!multiple) return;
    const next =
      event.key === "ArrowLeft"
        ? index - 1
        : event.key === "ArrowRight"
          ? index + 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? images.length - 1
              : null;
    if (next == null) return;
    event.preventDefault();
    select(next);
    if ((event.target as HTMLElement).closest(".project-gallery-thumb"))
      thumbs.current[(next + images.length) % images.length]?.focus({
        preventScroll: true,
      });
  };
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    swiped.current = false;
    if (event.pointerType !== "touch") return;
    gesture.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    if (!gesture.current) return;
    const dx = event.clientX - gesture.current.x;
    const dy = event.clientY - gesture.current.y;
    gesture.current = null;
    // 觸控滑動後瀏覽器可能不發出 click，輕點時直接開啟燈箱。
    if (
      Math.abs(dx) < 10 &&
      Math.abs(dy) < 10 &&
      (event.target as HTMLElement).closest(".project-gallery-open")
    ) {
      openViewer();
      return;
    }
    if (!multiple || Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2)
      return;
    swiped.current = true;
    select(index + (dx < 0 ? 1 : -1));
  };
  const renderImage = (large = false) =>
    failed.has(image.src) ? (
      <div className="project-gallery-unavailable" role="status">
        <p>{t.unavailable}</p>
        <a
          href={image.originalSrc ?? image.src}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.openOriginal}
        </a>
      </div>
    ) : (
      <img
        key={`${index}-${image.src}`}
        className={
          large ? "project-gallery-full-image" : "project-gallery-image"
        }
        src={image.src}
        srcSet={large ? undefined : image.srcSet}
        sizes={
          large
            ? undefined
            : "(min-width: 1920px) 1824px, (min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
        }
        width={image.width}
        height={image.height}
        alt={text(image.alt)}
        decoding="async"
        fetchPriority={large ? undefined : "high"}
        draggable={false}
        onLoad={() =>
          setLoaded((previous) =>
            new Set(previous).add(`${large ? "full" : "preview"}:${image.src}`),
          )
        }
        onDoubleClick={large ? zoom.toggle : undefined}
        onError={() =>
          setFailed((previous) => new Set(previous).add(image.src))
        }
      />
    );
  const renderPreviousImage = (large = false) =>
    previousImage &&
    !failed.has(previousImage.src) && (
      <img
        key={`previous-${index}-${previousImage.src}`}
        className={`${large ? "project-gallery-full-image" : "project-gallery-image"} project-gallery-outgoing`}
        src={previousImage.src}
        srcSet={large ? undefined : previousImage.srcSet}
        sizes={large ? undefined : "100vw"}
        width={previousImage.width}
        height={previousImage.height}
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
      />
    );
  const controls = () =>
    multiple && (
      <>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="project-gallery-arrow project-gallery-prev"
          aria-label={t.prev}
          onClick={() => select(index - 1)}
        >
          <GalleryArrow />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="project-gallery-arrow project-gallery-next"
          aria-label={t.next}
          onClick={() => select(index + 1)}
        >
          <GalleryArrow next />
        </Button>
      </>
    );

  if (!image) return null;
  return (
    <section
      className="project-gallery"
      aria-label={t.gallery(title)}
      aria-roledescription={t.carousel}
      data-image-state={imageState}
      data-direction={direction}
      onKeyDown={onKeyDown}
    >
      <div className="project-gallery-stage" id={`${id}-preview`}>
        <div
          className="project-gallery-slide"
          role="group"
          aria-roledescription={t.image}
          aria-label={t.slide(index + 1, images.length)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            gesture.current = null;
          }}
        >
          {failed.has(image.src) ? (
            <div className="project-gallery-open">{renderImage()}</div>
          ) : (
            <Button
              className="project-gallery-open"
              type="button"
              aria-label={t.enlarge(text(image.alt))}
              aria-haspopup="dialog"
              onClick={() => {
                if (!swiped.current) openViewer();
              }}
            >
              {renderImage()}
              {renderPreviousImage()}
            </Button>
          )}
        </div>
        <div className="project-gallery-controls">
          {controls()}
          {multiple && (
            <div className="project-gallery-dots" aria-label={t.choose}>
              {images.map((item, i) => (
                <button
                  key={`${item.src}-${i}`}
                  ref={(element) => {
                    thumbs.current[i] = element;
                  }}
                  type="button"
                  className="project-gallery-thumb"
                  aria-label={t.thumb(i + 1, text(item.alt))}
                  aria-pressed={i === index}
                  onClick={() => select(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          )}
        </div>
        <Button
          variant="outline"
          size="icon"
          className="project-gallery-expand"
          type="button"
          onClick={openViewer}
          onPointerUp={(event) => {
            if (event.pointerType === "touch") openViewer();
          }}
          aria-label={t.expand}
          aria-haspopup="dialog"
        >
          <Expand aria-hidden="true" />
        </Button>
        {multiple && (
          <span className="project-gallery-count" aria-hidden="true">
            {index + 1} / {images.length}
          </span>
        )}
      </div>
      <div
        className="project-gallery-description sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="sr-only">
          {index + 1} / {images.length}：
        </span>
        {text(image.caption || image.alt)}
      </div>
      <dialog
        ref={dialog}
        className="project-gallery-lightbox"
        aria-label={t.viewer(title)}
        data-closing={closing}
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onClose={() => {
          setExpanded(false);
          setClosing(false);
        }}
        onKeyDown={(event) => {
          event.stopPropagation();
          onKeyDown(event);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}
        data-lenis-prevent
      >
        <div className="project-gallery-lightbox-toolbar">
          <span>
            {index + 1} / {images.length}
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label={translate("縮小圖片")}
              disabled={zoom.scale <= 1 || closing}
              onClick={() => zoom.change(-0.5)}
            >
              <ZoomOut aria-hidden="true" />
            </Button>
            <span
              className="min-w-12 text-center text-sm tabular-nums"
              role="status"
              aria-label={translate("縮放比例")}
            >
              {Math.round(zoom.scale * 100)}%
            </span>
            <Button
              variant="outline"
              size="icon"
              aria-label={translate("放大圖片")}
              disabled={zoom.scale >= 4 || closing}
              onClick={() => zoom.change(0.5)}
            >
              <ZoomIn aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={translate("重設圖片縮放")}
              disabled={zoom.scale === 1 || closing}
              onClick={zoom.reset}
            >
              <RotateCcw aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="project-gallery-close"
              aria-label={t.closeViewer}
              onClick={closeViewer}
              onPointerUp={(event) => {
                if (event.pointerType === "touch") closeViewer();
              }}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="project-gallery-lightbox-stage">
          <div
            ref={zoom.viewport}
            className="project-gallery-viewport"
            data-zoomed={zoom.scale > 1}
            data-dragging={zoom.dragging}
            onPointerDown={(event) => {
              if (zoom.scale > 1) zoom.onPointerDown(event);
              else onPointerDown(event);
            }}
            onPointerMove={zoom.onPointerMove}
            onPointerUp={(event) => {
              if (zoom.scale > 1) zoom.onPointerUp(event);
              else onPointerUp(event);
            }}
            onPointerCancel={(event) => {
              gesture.current = null;
              zoom.onPointerUp(event);
            }}
            onWheel={(event) => {
              if (event.ctrlKey || event.metaKey) return;
              zoom.change(event.deltaY < 0 ? 0.25 : -0.25);
            }}
          >
            <div
              className="project-gallery-zoom"
              style={{
                transform: `translate(${zoom.offset.x}px, ${zoom.offset.y}px) scale(${zoom.scale})`,
              }}
            >
              {expanded && renderImage(true)}
              {expanded && renderPreviousImage(true)}
            </div>
          </div>
          {controls()}
        </div>
        <p
          className="project-gallery-lightbox-caption"
          role="status"
          aria-live="polite"
        >
          {text(image.caption || image.alt)}
        </p>
      </dialog>
    </section>
  );
}

export default withLocale(ProjectGallery);

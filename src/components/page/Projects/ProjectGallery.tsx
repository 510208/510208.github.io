import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { Expand, X } from "lucide-react";
import "./project-gallery.css";

interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

const TEXT = {
  zh: {
    unavailable: "圖片暫時無法載入",
    openOriginal: "開啟原圖（另開新視窗）",
    prev: "上一張圖片",
    next: "下一張圖片",
    gallery: (title: string) => `${title} 圖片展示`,
    carousel: "圖片輪播",
    image: "圖片",
    slide: (n: number, total: number) => `第 ${n} 張，共 ${total} 張`,
    enlarge: (alt: string) => `放大圖片：${alt}`,
    expand: "放大檢視圖片",
    choose: "選擇專案圖片",
    thumb: (n: number, alt: string) => `第 ${n} 張：${alt}`,
    viewer: (title: string) => `${title} 圖片檢視器`,
    closeViewer: "關閉圖片檢視器",
  },
};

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

export default function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: ProjectScreenshot[];
}) {
  const t = TEXT.zh;
  const id = useId();
  const [index, setIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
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
    : loadedSrc === image?.src || failed.has(image?.src)
      ? "running"
      : "loading";

  useEffect(() => {
    if (imageState !== "running") return;
    const timer = window.setTimeout(() => setPreviousIndex(null), 360);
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
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      if (opener.current?.isConnected)
        opener.current.focus({ preventScroll: true });
    };
  }, [expanded]);

  useEffect(() => {
    const close = () => setExpanded(false);
    window.addEventListener("pagehide", close);
    document.addEventListener("astro:before-swap", close);
    return () => {
      window.removeEventListener("pagehide", close);
      document.removeEventListener("astro:before-swap", close);
    };
  }, []);

  const select = (next: number) => {
    if (images.length === 0) return;
    const target = (next + images.length) % images.length;
    if (target === index) return;
    // 下一張載入前保留目前圖片，連續點擊也不會閃成空白。
    if (imageState !== "loading") setPreviousIndex(index);
    setIndex(target);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!multiple || event.altKey || event.ctrlKey || event.metaKey) return;
    const next =
      event.key === "ArrowLeft"
        ? (index - 1 + images.length) % images.length
        : event.key === "ArrowRight"
          ? (index + 1) % images.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? images.length - 1
              : null;
    if (next == null) return;
    event.preventDefault();
    select(next);
    if ((event.target as HTMLElement).closest(".project-gallery-thumb"))
      thumbs.current[next]?.focus({ preventScroll: true });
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
      setExpanded(true);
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
        <a href={image.src} target="_blank" rel="noopener noreferrer">
          {t.openOriginal}
        </a>
      </div>
    ) : (
      <img
        key={image.src}
        className={
          large ? "project-gallery-full-image" : "project-gallery-image"
        }
        src={image.src}
        alt={image.alt}
        decoding="async"
        fetchPriority={large ? undefined : "high"}
        draggable={false}
        onLoad={() => setLoadedSrc(image.src)}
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
              aria-label={t.enlarge(image.alt)}
              aria-haspopup="dialog"
              onClick={() => {
                if (!swiped.current) setExpanded(true);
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
                  aria-label={t.thumb(i + 1, item.alt)}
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
          onClick={() => setExpanded(true)}
          onPointerUp={(event) => {
            if (event.pointerType === "touch") setExpanded(true);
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
        {image.caption || image.alt}
      </div>
      <dialog
        ref={dialog}
        className="project-gallery-lightbox"
        aria-label={t.viewer(title)}
        onClose={() => setExpanded(false)}
        onKeyDown={(event) => {
          event.stopPropagation();
          onKeyDown(event);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setExpanded(false);
        }}
        data-lenis-prevent
      >
        <div className="project-gallery-lightbox-toolbar">
          <span>
            {index + 1} / {images.length}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="project-gallery-close"
            aria-label={t.closeViewer}
            onClick={() => setExpanded(false)}
            onPointerUp={(event) => {
              if (event.pointerType === "touch") setExpanded(false);
            }}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
        <div
          className="project-gallery-lightbox-stage"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            gesture.current = null;
          }}
        >
          {renderImage(true)}
          {renderPreviousImage(true)}
          {controls()}
        </div>
        <p
          className="project-gallery-lightbox-caption"
          role="status"
          aria-live="polite"
        >
          {image.caption || image.alt}
        </p>
      </dialog>
    </section>
  );
}

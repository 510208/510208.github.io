import { getImage } from "astro:assets";
import type { ProjectImage } from "@/types/shsite.projects";

export interface GalleryImage {
  src: string;
  srcSet?: string;
  width?: number;
  height?: number;
  originalSrc: string;
  alt: string;
  caption?: string;
}

export async function optimizeProjectImages(
  images: ProjectImage[],
): Promise<GalleryImage[]> {
  return Promise.all(
    images.map(async (image) => {
      if (typeof image.src === "string") {
        return { ...image, src: image.src, originalSrc: image.src };
      }

      const source = image.src;
      // 本地匯入保留尺寸資訊，交由 Astro 產生不同寬度的 WebP；不放大原圖。
      const widths = [
        ...new Set(
          [480, 960, 1440, source.width].filter(
            (width) => width <= source.width,
          ),
        ),
      ];
      const variants = await Promise.all(
        widths.map((width) =>
          getImage({ src: source, width, format: "webp", quality: 85 }),
        ),
      );
      const full = variants[variants.length - 1];
      return {
        src: full.src,
        srcSet: variants
          .map((variant, index) => `${variant.src} ${widths[index]}w`)
          .join(", "),
        width: source.width,
        height: source.height,
        originalSrc: source.src,
        alt: image.alt,
        caption: image.caption,
      };
    }),
  );
}

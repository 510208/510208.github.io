import type { ImageMetadata } from "astro";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/components/ui/variants";

export interface LanguageProps {
  name: string;
  icon: AstroComponentFactory | ImageMetadata | string;
}

interface ProjectBase {
  slug: string;
  opengraphImageUrl: ImageMetadata | string;
  name: string;
  description: string | null;
  html_url: string;
  logo?: AstroComponentFactory | string | null;
  language: LanguageProps[];
  topics?: string[];
  license?: string | null;
  status?: "on-going" | "completed" | "paused" | "eol" | "archived";
}

export interface ProjectImage {
  src: string | ImageMetadata;
  alt: string;
  caption?: string;
}

export interface ProjectAction {
  label: string;
  href: string;
  variant: NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
  target?: "_blank" | "_self";
}

export interface ExternalProject extends ProjectBase {
  type: "url";
}

export interface InternalProject extends ProjectBase {
  type: "internal";
  images: ProjectImage[];
  content: string;
  createdAt: string | null;
  actions: ProjectAction[];
}

export type Project = ExternalProject | InternalProject;

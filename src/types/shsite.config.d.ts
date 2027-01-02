import type { ImageMetadata } from "astro";
import type { Github } from "simple-icons-astro";

type SimpleIcon = typeof Github;
export type SkillCategory = "frontend" | "backend" | "desktop" | "mobile";

export interface Skill {
  name: string;
  icon: SimpleIcon;
  color: string;
  categories: SkillCategory[];
}

interface ShsiteConfig {
  home: {
    skillColumns: Skill[][];
    excerpts: {
      quote: string;
      title: string;
      href: string;
      action: string;
    }[];
  };

  navBar: {
    links: {
      title: string;
      alt?: string;
      href: string;
      icon: LucideIcon;
      description?: string;
    }[];
  };

  rewards: {
    logo: ImageMetadata;
    title: string;
    aka?: string;
    result: string;
    year: { acquirement: Date; expiration?: Date | undefined };
    organization: string;
    link?: string;
    type: "competition" | "certification" | "other";
  }[];

  socialLinks: { title: string; href: string; icon: SimpleIcon }[];

  game: {
    name: string;
    platform: string[];
    description?: string;
    link?: string;
    image: ImageMetadata;
    username?: string;
  }[];

  equipments: {
    name: string;
    description: string;
    thumbnail: string | ImageMetadata;
    type?: "peripheral" | "software" | "other" | null;
  }[];
}

export type { ShsiteConfig };

import type { ImageMetadata } from "astro";

export interface FavoriteBook {
  slug: string;
  title: string;
  creators: string;
  cover: ImageMetadata;
  tags: string[];
  featuredTag?: string;
  rating: number;
  quote?: string;
  thoughts: string;
  spineColor?: string;
  pageColor?: string;
}

export interface FavoriteAudio {
  title: string;
  artist: string;
  album?: string;
  category?: string;
  cover: ImageMetadata;
  href: string;
}

export interface FavoritesConfig {
  page: {
    title: string;
    subtitle: string;
    description: string;
  };
  sections: Array<{
    title: string;
    englishTitle: string;
    books: FavoriteBook[];
  }>;
  audioSections: Array<{
    title: string;
    englishTitle: string;
    items: FavoriteAudio[];
  }>;
}

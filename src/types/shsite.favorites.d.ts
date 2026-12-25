import type { ImageMetadata } from "astro";

export interface FavoriteBook {
  slug: string;
  title: string;
  creators: string;
  cover: ImageMetadata;
  tags: string[];
  featuredTag?: string;
  rating: number;
  thoughts: string;
  spineColor?: string;
  pageColor?: string;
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
}

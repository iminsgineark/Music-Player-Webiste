export type Lang = 'en' | 'hi' | 'es';

export interface Song {
  id: string;
  slug: string;
  title: string;
  artist: string;
  artistSlug: string;
  lang: Lang;
  category: string;
  cover: string | null;
  src: string;
  trending: boolean;
  isNew: boolean;
  plays: number;
  albumSlug: string | null;
}

export interface Artist {
  slug: string;
  name: string;
  bio: string;
  image: string | null;
  lang: Lang;
  genres: string[];
  songSlugs: string[];
}

export interface Album {
  slug: string;
  title: string;
  description: string;
  year: number;
  cover: string | null;
  songSlugs: string[];
  artist: string;
}

export interface Playlist {
  slug: string;
  title: string;
  description: string;
  cover: string | null;
  songSlugs: string[];
  curator: string;
}

export interface Category {
  slug: string;
  name: string;
  blurb: string;
  accent: string;
}

export interface Video {
  id: string;
  slug: string;
  title: string;
  artist: string;
  type: string;
  poster: string | null;
  audioSlug: string;
  src: string | null;
  duration: number;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string | null;
}

import songsData from '@/data/songs.json';
import artistsData from '@/data/artists.json';
import albumsData from '@/data/albums.json';
import playlistsData from '@/data/playlists.json';
import categoriesData from '@/data/categories.json';
import videosData from '@/data/videos.json';
import testimonialsData from '@/data/testimonials.json';
import type {
  Song,
  Artist,
  Album,
  Playlist,
  Category,
  Video,
  Testimonial,
} from '@/types';

export const songs = songsData as Song[];
export const artists = artistsData as Artist[];
export const albums = albumsData as Album[];
export const playlists = playlistsData as Playlist[];
export const categories = categoriesData as Category[];
export const videos = videosData as Video[];
export const testimonials = testimonialsData as Testimonial[];

// ---- Lookups ----
export const songBySlug = (slug: string) => songs.find((s) => s.slug === slug);
export const artistBySlug = (slug: string) => artists.find((a) => a.slug === slug);
export const albumBySlug = (slug: string) => albums.find((a) => a.slug === slug);
export const playlistBySlug = (slug: string) => playlists.find((p) => p.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export const songsBySlugs = (slugs: string[]): Song[] =>
  slugs.map((s) => songBySlug(s)).filter((s): s is Song => Boolean(s));

// ---- Curated selections ----
export const trendingSongs = (n = 12) => songs.filter((s) => s.trending).slice(0, n);
export const newReleases = (n = 12) => songs.filter((s) => s.isNew).slice(0, n);
export const songsByCategory = (slug: string) => {
  if (slug === 'trending') return songs.filter((s) => s.trending);
  if (slug === 'new-releases') return songs.filter((s) => s.isNew);
  return songs.filter((s) => s.category === slug);
};

export const featuredArtists = (n = 4) =>
  artists
    .filter((a) => a.songSlugs.length >= 1 && a.name !== 'Aurelia Sessions')
    .sort((x, y) => y.songSlugs.length - x.songSlugs.length)
    .slice(0, n);

export const artistSongs = (slug: string): Song[] =>
  songs.filter((s) => s.artistSlug === slug);

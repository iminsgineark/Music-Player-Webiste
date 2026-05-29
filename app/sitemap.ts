import type { MetadataRoute } from 'next';
import { songs, artists, albums, playlists } from '@/lib/data';

const SITE = 'https://aurelia-music.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '',
    '/music',
    '/artists',
    '/albums',
    '/playlists',
    '/videos',
    '/search',
  ].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const songRoutes = songs.map((s) => ({
    url: `${SITE}/music/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const artistRoutes = artists
    .filter((a) => a.name !== 'Aurelia Sessions')
    .map((a) => ({
      url: `${SITE}/artists/${a.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  const albumRoutes = albums.map((a) => ({
    url: `${SITE}/albums/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  const playlistRoutes = playlists.map((p) => ({
    url: `${SITE}/playlists/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...songRoutes,
    ...artistRoutes,
    ...albumRoutes,
    ...playlistRoutes,
  ];
}

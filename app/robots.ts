import type { MetadataRoute } from 'next';

const SITE = 'https://aurelia-music.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin-secret-panel',
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}

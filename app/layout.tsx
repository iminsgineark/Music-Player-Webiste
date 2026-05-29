import type { Metadata, Viewport } from 'next';
// Self-hosted fonts (no runtime Google Fonts dependency — fully offline & deploy-safe)
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/manrope/300.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import './globals.css';
import { PlayerProvider } from '@/components/player/player-provider';
import { PlayerBar } from '@/components/player/player-bar';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const SITE = 'https://aurelia-music.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Aurelia — A Curated Listening House',
    template: '%s · Aurelia',
  },
  description:
    'Aurelia is a premium music platform — slowed, soulful, and cinematic. A curated library of songs, artists, albums and performances for the hours after midnight.',
  keywords: [
    'music',
    'streaming',
    'slowed and reverb',
    'playlists',
    'albums',
    'artists',
    'luxury music platform',
  ],
  authors: [{ name: 'Aurelia' }],
  openGraph: {
    type: 'website',
    siteName: 'Aurelia',
    title: 'Aurelia — A Curated Listening House',
    description:
      'A premium, cinematic music platform. Songs presented like art.',
    url: SITE,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurelia — A Curated Listening House',
    description:
      'A premium, cinematic music platform. Songs presented like art.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#080605',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="grain font-sans antialiased">
        <PlayerProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <PlayerBar />
        </PlayerProvider>
      </body>
    </html>
  );
}

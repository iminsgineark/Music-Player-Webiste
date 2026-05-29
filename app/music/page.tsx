import type { Metadata } from 'next';
import { songs, categories } from '@/lib/data';
import { MusicBrowser } from '@/components/music-browser';

export const metadata: Metadata = {
  title: 'Music',
  description:
    'Browse the full Aurelia catalogue — trending tracks, new releases, and curated moods across languages and genres.',
};

export default async function MusicPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const valid = categories.some((c) => c.slug === category);
  const initial = valid ? category! : 'all';

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-12">
        <p className="eyebrow mb-4">The Library</p>
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-6xl">
          Every track, one room
        </h1>
        <p className="mt-4 max-w-xl text-mute leading-relaxed">
          {songs.length} songs across the house — filter by mood or search for
          something specific.
        </p>
      </header>

      <MusicBrowser songs={songs} categories={categories} initialCategory={initial} />
    </div>
  );
}

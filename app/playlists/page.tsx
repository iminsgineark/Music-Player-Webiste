import type { Metadata } from 'next';
import { playlists } from '@/lib/data';
import { PlaylistCard } from '@/components/playlist-rail';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Playlists',
  description:
    'Editorial playlists from Aurelia — moods, hours and feelings, sequenced by hand.',
};

export default function PlaylistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-14">
        <p className="eyebrow mb-4">Editorial</p>
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-6xl">
          Playlists for the hours
        </h1>
        <p className="mt-4 max-w-xl text-mute leading-relaxed">
          Hand-sequenced sets for late drives, slow mornings and everything
          after midnight.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {playlists.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 0.05}>
            <PlaylistCard playlist={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

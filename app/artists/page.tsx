import type { Metadata } from 'next';
import { artists } from '@/lib/data';
import { ArtistCard } from '@/components/artist-card';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Artists',
  description:
    'The voices of Aurelia — explore every artist in the house, from chart names to late-night discoveries.',
};

export default function ArtistsPage() {
  const roster = artists
    .filter((a) => a.songSlugs.length >= 1 && a.name !== 'Aurelia Sessions')
    .sort((a, b) => b.songSlugs.length - a.songSlugs.length);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-14">
        <p className="eyebrow mb-4">The Roster</p>
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-6xl">
          Artists in the house
        </h1>
        <p className="mt-4 max-w-xl text-mute leading-relaxed">
          {roster.length} artists, each with a corner of the catalogue. Tap a
          portrait to step into their world.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {roster.map((a, i) => (
          <Reveal key={a.slug} delay={(i % 5) * 0.05}>
            <ArtistCard artist={a} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { albums } from '@/lib/data';
import { Cover } from '@/components/cover';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Albums',
  description:
    'Curated album collections on Aurelia — bodies of work meant to be heard end to end.',
};

export default function AlbumsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-14">
        <p className="eyebrow mb-4">The Collections</p>
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-6xl">
          Albums &amp; editions
        </h1>
        <p className="mt-4 max-w-xl text-mute leading-relaxed">
          Bodies of work, sequenced with intent. Press play and let a whole
          record carry the room.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map((a, i) => (
          <Reveal key={a.slug} delay={(i % 3) * 0.06}>
            <Link href={`/albums/${a.slug}`} className="group block">
              <div className="relative overflow-hidden rounded-3xl">
                <Cover
                  src={a.cover}
                  alt={a.title}
                  seed={a.title}
                  rounded="rounded-3xl"
                  className="aspect-square w-full shadow-lift transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] uppercase tracking-widest text-gold">
                    {a.year} · {a.songSlugs.length} tracks
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl text-ivory">
                    {a.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-mute">
                    {a.description}
                  </p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

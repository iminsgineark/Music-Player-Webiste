import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  songs,
  songBySlug,
  albumBySlug,
  artistSongs,
  songsByCategory,
  categoryBySlug,
} from '@/lib/data';
import { TrackDetail } from '@/components/track-detail';
import { TrackList } from '@/components/track-list';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';

export function generateStaticParams() {
  return songs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const song = songBySlug(slug);
  if (!song) return { title: 'Track not found' };
  return {
    title: `${song.title} — ${song.artist}`,
    description: `Listen to ${song.title} by ${song.artist} on Aurelia.`,
    openGraph: {
      title: `${song.title} — ${song.artist}`,
      description: `Listen to ${song.title} by ${song.artist} on Aurelia.`,
      ...(song.cover ? { images: [{ url: '/' + song.cover.replace(/^\//, '') }] } : {}),
    },
  };
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const song = songBySlug(slug);
  if (!song) notFound();

  const album = song.albumSlug ? albumBySlug(song.albumSlug) : undefined;
  const category = categoryBySlug(song.category);

  const moreFromArtist = artistSongs(song.artistSlug).filter(
    (s) => s.slug !== song.slug
  );
  const similar = songsByCategory(song.category)
    .filter((s) => s.slug !== song.slug && s.artistSlug !== song.artistSlug)
    .slice(0, 8);

  return (
    <>
      <TrackDetail
        song={song}
        queue={[song, ...moreFromArtist, ...similar]}
        albumTitle={album?.title}
        albumSlug={song.albumSlug}
        categoryName={category?.name}
      />

      {moreFromArtist.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 py-12 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="The Artist"
              title={`More from ${song.artist}`}
              href={`/artists/${song.artistSlug}`}
            />
          </Reveal>
          <TrackList songs={moreFromArtist.slice(0, 6)} />
        </section>
      )}

      {similar.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pb-24 pt-4 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="In the Same Mood"
              title={category ? `More ${category.name}` : 'You may also like'}
              href={`/music?category=${song.category}`}
            />
          </Reveal>
          <TrackList songs={similar} />
        </section>
      )}
    </>
  );
}

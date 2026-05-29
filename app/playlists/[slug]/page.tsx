import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { playlists, playlistBySlug, songsBySlugs } from '@/lib/data';
import { CollectionHero } from '@/components/collection-hero';
import { TrackList } from '@/components/track-list';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';

export function generateStaticParams() {
  return playlists.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const playlist = playlistBySlug(slug);
  if (!playlist) return { title: 'Playlist not found' };
  return {
    title: playlist.title,
    description: playlist.description,
    openGraph: {
      title: playlist.title,
      description: playlist.description,
      ...(playlist.cover
        ? { images: [{ url: '/' + playlist.cover.replace(/^\//, '') }] }
        : {}),
    },
  };
}

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const playlist = playlistBySlug(slug);
  if (!playlist) notFound();

  const tracks = songsBySlugs(playlist.songSlugs);

  return (
    <>
      <CollectionHero
        eyebrow={`Playlist · ${playlist.curator}`}
        title={playlist.title}
        description={playlist.description}
        cover={playlist.cover}
        seed={playlist.title}
        songs={tracks}
      />

      <section className="mx-auto max-w-5xl px-5 pb-24 pt-8 md:px-8">
        <Reveal>
          <SectionHeading eyebrow="Tracklist" title="The set" />
        </Reveal>
        <TrackList songs={tracks} />
      </section>
    </>
  );
}

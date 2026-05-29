import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  artists,
  artistBySlug,
  artistSongs,
  videos,
  playlists,
} from '@/lib/data';
import { CollectionHero } from '@/components/collection-hero';
import { TrackList } from '@/components/track-list';
import { PlaylistCard } from '@/components/playlist-rail';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { VideoRail } from '@/components/video-rail';

export function generateStaticParams() {
  return artists
    .filter((a) => a.name !== 'Aurelia Sessions')
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = artistBySlug(slug);
  if (!artist) return { title: 'Artist not found' };
  return {
    title: artist.name,
    description: artist.bio.slice(0, 155),
    openGraph: {
      title: artist.name,
      description: artist.bio.slice(0, 155),
      ...(artist.image
        ? { images: [{ url: '/' + artist.image.replace(/^\//, '') }] }
        : {}),
    },
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = artistBySlug(slug);
  if (!artist) notFound();

  const tracks = artistSongs(artist.slug);
  const songSlugSet = new Set(tracks.map((t) => t.slug));
  const artistVideos = videos.filter((v) => songSlugSet.has(v.audioSlug));
  const relatedPlaylists = playlists.filter((p) =>
    p.songSlugs.some((s) => songSlugSet.has(s))
  );

  return (
    <>
      <CollectionHero
        eyebrow="Artist"
        title={artist.name}
        description={artist.bio}
        cover={artist.image}
        seed={artist.name}
        songs={tracks}
        round
        meta={`${tracks.length} track${tracks.length === 1 ? '' : 's'} · ${artist.genres.join(' · ')}`}
      />

      <section className="mx-auto max-w-5xl px-5 py-10 md:px-8">
        <Reveal>
          <SectionHeading eyebrow="Discography" title="Top tracks" />
        </Reveal>
        <TrackList songs={tracks} />
      </section>

      {artistVideos.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="On Screen"
              title="Featured performances"
              href="/videos"
            />
          </Reveal>
          <VideoRail videos={artistVideos} />
        </section>
      )}

      {relatedPlaylists.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Appears On"
              title="Playlists"
              href="/playlists"
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPlaylists.map((p) => (
              <PlaylistCard key={p.slug} playlist={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

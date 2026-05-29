import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { albums, albumBySlug, songsBySlugs } from '@/lib/data';
import { CollectionHero } from '@/components/collection-hero';
import { TrackList } from '@/components/track-list';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const album = albumBySlug(slug);
  if (!album) return { title: 'Album not found' };
  return {
    title: album.title,
    description: album.description,
    openGraph: {
      title: album.title,
      description: album.description,
      ...(album.cover
        ? { images: [{ url: '/' + album.cover.replace(/^\//, '') }] }
        : {}),
    },
  };
}

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const album = albumBySlug(slug);
  if (!album) notFound();

  const tracks = songsBySlugs(album.songSlugs);

  return (
    <>
      <CollectionHero
        eyebrow={`Album · ${album.year}`}
        title={album.title}
        description={album.description}
        cover={album.cover}
        seed={album.title}
        songs={tracks}
      />

      <section className="mx-auto max-w-5xl px-5 pb-24 pt-8 md:px-8">
        <Reveal>
          <SectionHeading eyebrow="Tracklist" title="In sequence" />
        </Reveal>
        <TrackList songs={tracks} />
      </section>
    </>
  );
}

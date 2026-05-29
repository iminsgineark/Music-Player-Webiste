import {
  trendingSongs,
  newReleases,
  songsBySlugs,
  featuredArtists,
  artistSongs,
  categories,
  songsByCategory,
  playlists,
  testimonials,
} from '@/lib/data';
import { Hero } from '@/components/home/hero';
import { TrackRail } from '@/components/home/track-rail';
import { ArtistSpotlight } from '@/components/home/artist-spotlight';
import { CategoryGrid } from '@/components/home/category-grid';
import { Testimonials } from '@/components/home/testimonials';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { PlaylistRail } from '@/components/playlist-rail';

export default function HomePage() {
  const trending = trendingSongs(10);
  const fresh = newReleases(10);

  // pick a spotlight artist that has cover artwork for visual impact
  const spotlight =
    featuredArtists(8).find((a) => a.image) ?? featuredArtists(1)[0];
  const spotlightSongs = artistSongs(spotlight.slug);

  const counts: Record<string, number> = Object.fromEntries(
    categories.map((c) => [c.slug, songsByCategory(c.slug).length])
  );

  return (
    <>
      <Hero starter={trending} />

      <Section id="discover">
        <Reveal>
          <SectionHeading
            eyebrow="Music Discovery"
            title="Trending right now"
            href="/music"
          />
        </Reveal>
        <TrackRail songs={trending} />
      </Section>

      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Just Added"
            title="Latest releases"
            href="/music"
          />
        </Reveal>
        <TrackRail songs={fresh} />
      </Section>

      <Section>
        <Reveal>
          <ArtistSpotlight artist={spotlight} songs={spotlightSongs} />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Curated Collections"
            title="Find your mood"
          />
        </Reveal>
        <CategoryGrid categories={categories} counts={counts} />
      </Section>

      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Editorial Playlists"
            title="Made for the moment"
            href="/playlists"
          />
        </Reveal>
        <PlaylistRail playlists={playlists} />
      </Section>

      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="In Their Words"
            title="Loved by listeners"
          />
        </Reveal>
        <Testimonials items={testimonials} />
      </Section>
    </>
  );
}

function Section({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      {children}
    </section>
  );
}

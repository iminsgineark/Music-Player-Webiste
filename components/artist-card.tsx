import Link from 'next/link';
import type { Artist } from '@/types';
import { Cover } from '@/components/cover';

export function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link href={`/artists/${artist.slug}`} className="group block text-center">
      <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full ring-1 ring-gold/15 transition-all duration-500 group-hover:ring-gold/50">
        <Cover
          src={artist.image}
          alt={artist.name}
          seed={artist.name}
          rounded="rounded-full"
          className="h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 truncate font-medium text-ivory transition-colors group-hover:text-gold">
        {artist.name}
      </h3>
      <p className="mt-0.5 text-xs uppercase tracking-widest text-faint">
        {artist.songSlugs.length} track{artist.songSlugs.length > 1 ? 's' : ''}
      </p>
    </Link>
  );
}

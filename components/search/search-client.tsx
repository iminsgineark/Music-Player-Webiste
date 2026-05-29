'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search as SearchIcon, X } from 'lucide-react';
import { songs, artists, albums, playlists } from '@/lib/data';
import { TrackCard } from '@/components/track-card';
import { ArtistCard } from '@/components/artist-card';
import { PlaylistCard } from '@/components/playlist-rail';
import { Cover } from '@/components/cover';

export function SearchClient() {
  const [raw, setRaw] = useState('');
  const [q, setQ] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setQ(raw.trim().toLowerCase()), 180);
    return () => clearTimeout(t);
  }, [raw]);

  const res = useMemo(() => {
    if (!q) return null;
    const m = (s: string) => s.toLowerCase().includes(q);
    return {
      songs: songs.filter((s) => m(s.title) || m(s.artist)),
      artists: artists.filter((a) => m(a.name) && a.name !== 'Aurelia Sessions'),
      albums: albums.filter((a) => m(a.title) || m(a.description)),
      playlists: playlists.filter((p) => m(p.title) || m(p.description)),
    };
  }, [q]);

  const empty =
    res &&
    !res.songs.length &&
    !res.artists.length &&
    !res.albums.length &&
    !res.playlists.length;

  return (
    <div>
      <div className="relative mb-12 max-w-2xl">
        <SearchIcon className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" />
        <input
          autoFocus
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder="Search songs, artists, albums, playlists…"
          className="h-14 w-full rounded-full border border-ivory/10 bg-ivory/[0.03] pl-14 pr-12 text-lg text-ivory placeholder:text-faint focus:border-gold/40 focus:outline-none"
        />
        {raw && (
          <button
            onClick={() => setRaw('')}
            aria-label="Clear"
            className="absolute right-5 top-1/2 -translate-y-1/2 text-faint hover:text-ivory"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {!res && (
        <p className="text-mute">Start typing to explore the full library.</p>
      )}
      {empty && (
        <p className="text-mute">
          Nothing found for &ldquo;{raw}&rdquo;. Try a different name.
        </p>
      )}

      {res && res.songs.length > 0 && (
        <Block label="Songs">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {res.songs.slice(0, 15).map((s) => (
              <TrackCard key={s.slug} song={s} queue={res.songs} />
            ))}
          </div>
        </Block>
      )}

      {res && res.artists.length > 0 && (
        <Block label="Artists">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
            {res.artists.slice(0, 12).map((a) => (
              <ArtistCard key={a.slug} artist={a} />
            ))}
          </div>
        </Block>
      )}

      {res && res.albums.length > 0 && (
        <Block label="Albums">
          <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {res.albums.map((a) => (
              <Link
                key={a.slug}
                href={`/albums/${a.slug}`}
                className="group block"
              >
                <Cover
                  src={a.cover}
                  alt={a.title}
                  seed={a.title}
                  className="aspect-square w-full shadow-lift"
                />
                <h3 className="mt-3 truncate font-medium text-ivory group-hover:text-gold">
                  {a.title}
                </h3>
                <p className="text-sm text-mute">{a.year}</p>
              </Link>
            ))}
          </div>
        </Block>
      )}

      {res && res.playlists.length > 0 && (
        <Block label="Playlists">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {res.playlists.map((p) => (
              <PlaylistCard key={p.slug} playlist={p} />
            ))}
          </div>
        </Block>
      )}
    </div>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-14">
      <p className="eyebrow mb-6">{label}</p>
      {children}
    </section>
  );
}

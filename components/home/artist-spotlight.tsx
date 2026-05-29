'use client';

import Link from 'next/link';
import { Play, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Artist, Song } from '@/types';
import { usePlayer } from '@/components/player/player-provider';
import { Cover } from '@/components/cover';

export function ArtistSpotlight({
  artist,
  songs,
}: {
  artist: Artist;
  songs: Song[];
}) {
  const { playQueue, playSong, isCurrent, isPlaying } = usePlayer();

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <Cover
          src={artist.image}
          alt={artist.name}
          seed={artist.name}
          className="aspect-[4/5] w-full shadow-cinema"
          rounded="rounded-3xl"
        />
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-ink/60 to-transparent" />
        <button
          onClick={() => playQueue(songs, 0)}
          className="absolute bottom-6 left-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-gold-soft to-gold-deep px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-ink shadow-gold transition-transform hover:scale-105"
        >
          <Play className="h-4 w-4" fill="currentColor" />
          Play Artist
        </button>
      </motion.div>

      <div>
        <p className="eyebrow mb-4">Artist Spotlight</p>
        <h3 className="font-display text-4xl font-medium md:text-6xl">
          {artist.name}
        </h3>
        <p className="mt-5 max-w-md leading-relaxed text-mute">{artist.bio}</p>

        <div className="mt-8 space-y-1">
          {songs.slice(0, 4).map((s, i) => {
            const active = isCurrent(s.slug);
            return (
              <button
                key={s.slug}
                onClick={() => playSong(s, songs)}
                className="group flex w-full items-center gap-4 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-ivory/5"
              >
                <span className="w-5 text-sm tabular-nums text-faint">
                  {i + 1}
                </span>
                <span className="flex-1 truncate font-medium text-ivory group-hover:text-gold-soft">
                  {s.title}
                </span>
                {active && isPlaying ? (
                  <span className="text-xs uppercase tracking-widest text-gold">
                    Playing
                  </span>
                ) : (
                  <Play className="h-4 w-4 text-faint opacity-0 group-hover:opacity-100" />
                )}
              </button>
            );
          })}
        </div>

        <Link
          href={`/artists/${artist.slug}`}
          className="group mt-8 inline-flex items-center gap-1.5 text-sm text-mute transition-colors hover:text-gold"
        >
          View full profile
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}

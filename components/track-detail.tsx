'use client';

import Link from 'next/link';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song } from '@/types';
import { Cover } from '@/components/cover';
import { Equalizer } from '@/components/equalizer';
import { usePlayer } from '@/components/player/player-provider';
import { formatPlays, cn } from '@/lib/utils';

export function TrackDetail({
  song,
  queue,
  albumTitle,
  albumSlug,
  categoryName,
}: {
  song: Song;
  queue: Song[];
  albumTitle?: string;
  albumSlug?: string | null;
  categoryName?: string;
}) {
  const { playSong, toggle, isCurrent, isPlaying } = usePlayer();
  const active = isCurrent(song.slug);
  const playingThis = active && isPlaying;

  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 scale-110 opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(55% 55% at 25% 0%, rgba(201,162,39,0.22), transparent 70%)',
          }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 pb-12 pt-28 md:flex-row md:items-end md:gap-12 md:px-8 md:pb-16 md:pt-36">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-56 shrink-0 md:w-72"
        >
          <Cover
            src={song.cover}
            alt={song.title}
            seed={song.title}
            className="aspect-square w-full shadow-cinema"
            sizes="288px"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 text-center md:text-left"
        >
          <p className="eyebrow mb-4">
            {categoryName ?? 'Single'} {song.isNew && '· New'}
          </p>
          <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            {song.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-mute md:justify-start">
            <Link
              href={`/artists/${song.artistSlug}`}
              className="font-medium text-ivory transition-colors hover:text-gold"
            >
              {song.artist}
            </Link>
            {albumTitle && albumSlug && (
              <>
                <span className="text-faint">·</span>
                <Link
                  href={`/albums/${albumSlug}`}
                  className="transition-colors hover:text-gold"
                >
                  {albumTitle}
                </Link>
              </>
            )}
            <span className="text-faint">·</span>
            <span className="tabular-nums">{formatPlays(song.plays)} plays</span>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
            <button
              onClick={() => (active ? toggle() : playSong(song, queue))}
              className="inline-flex h-14 items-center gap-3 rounded-full bg-gradient-to-b from-gold-soft to-gold-deep px-8 text-sm font-semibold uppercase tracking-[0.12em] text-ink shadow-gold transition-all duration-300 hover:from-gold active:scale-[0.97]"
            >
              {playingThis ? (
                <>
                  <Pause className="h-5 w-5" fill="currentColor" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
                  {active ? 'Resume' : 'Play'}
                </>
              )}
            </button>
            {playingThis && (
              <span className="flex items-center gap-2 text-sm text-gold">
                <Equalizer /> Now playing
              </span>
            )}
            <span
              className={cn(
                'text-xs uppercase tracking-widest text-faint',
                playingThis && 'hidden'
              )}
            >
              {song.lang}
            </span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

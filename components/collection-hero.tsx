'use client';

import { Play, Shuffle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song } from '@/types';
import { Cover } from '@/components/cover';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/components/player/player-provider';
import { formatPlays } from '@/lib/utils';

export function CollectionHero({
  eyebrow,
  title,
  description,
  cover,
  seed,
  songs,
  round = false,
  meta,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cover: string | null;
  seed: string;
  songs: Song[];
  round?: boolean;
  meta?: string;
}) {
  const { playQueue, toggleShuffle, shuffle } = usePlayer();

  const totalPlays = songs.reduce((sum, s) => sum + s.plays, 0);
  const metaLine =
    meta ??
    `${songs.length} track${songs.length === 1 ? '' : 's'}${
      totalPlays ? ` · ${formatPlays(totalPlays)} plays` : ''
    }`;

  const playAll = () => songs.length && playQueue(songs, 0);
  const shuffleAll = () => {
    if (!songs.length) return;
    if (!shuffle) toggleShuffle();
    playQueue(songs, Math.floor(Math.random() * songs.length));
  };

  return (
    <header className="relative overflow-hidden">
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 scale-110 opacity-30 blur-3xl"
          style={{
            background:
              'radial-gradient(60% 60% at 30% 0%, rgba(201,162,39,0.22), transparent 70%)',
          }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 pb-10 pt-28 md:flex-row md:items-end md:gap-12 md:px-8 md:pb-14 md:pt-36">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-48 shrink-0 md:w-64"
        >
          <Cover
            src={cover}
            alt={title}
            seed={seed}
            rounded={round ? 'rounded-full' : 'rounded-3xl'}
            className="aspect-square w-full shadow-cinema"
            sizes="256px"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 text-center md:text-left"
        >
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-5 max-w-xl text-mute leading-relaxed md:mx-0">
              {description}
            </p>
          )}
          <p className="mt-4 text-sm uppercase tracking-widest text-faint">
            {metaLine}
          </p>

          {songs.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Button onClick={playAll} variant="gold" size="lg">
                <Play className="h-4 w-4" fill="currentColor" />
                Play all
              </Button>
              <Button onClick={shuffleAll} variant="outline" size="lg">
                <Shuffle className="h-4 w-4" />
                Shuffle
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </header>
  );
}

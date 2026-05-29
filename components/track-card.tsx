'use client';

import Link from 'next/link';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song } from '@/types';
import { usePlayer } from '@/components/player/player-provider';
import { Cover } from '@/components/cover';
import { Equalizer } from '@/components/equalizer';
import { cn } from '@/lib/utils';

export function TrackCard({
  song,
  queue,
  priority,
}: {
  song: Song;
  queue?: Song[];
  priority?: boolean;
}) {
  const { playSong, toggle, isCurrent, isPlaying } = usePlayer();
  const active = isCurrent(song.slug);
  const playingThis = active && isPlaying;

  const onPlay = (e: React.MouseEvent) => {
    e.preventDefault();
    if (active) toggle();
    else playSong(song, queue);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative"
    >
      <Link href={`/music/${song.slug}`} className="block">
        <div className="relative">
          <Cover
            src={song.cover}
            alt={song.title}
            seed={song.title}
            priority={priority}
            className="aspect-square w-full shadow-lift"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <button
            onClick={onPlay}
            aria-label={playingThis ? 'Pause' : 'Play'}
            className={cn(
              'absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-b from-gold-soft to-gold-deep text-ink shadow-gold transition-all duration-300',
              'translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100',
              active && 'translate-y-0 opacity-100'
            )}
          >
            {playingThis ? (
              <Pause className="h-5 w-5" fill="currentColor" />
            ) : (
              <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
            )}
          </button>
        </div>
        <div className="mt-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3
              className={cn(
                'truncate font-medium leading-snug transition-colors',
                active ? 'text-gold' : 'text-ivory group-hover:text-gold-soft'
              )}
            >
              {song.title}
            </h3>
            <p className="truncate text-sm text-mute">{song.artist}</p>
          </div>
          {playingThis && <Equalizer className="mt-1 shrink-0" />}
        </div>
      </Link>
    </motion.div>
  );
}

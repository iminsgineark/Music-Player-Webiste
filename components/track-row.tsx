'use client';

import Link from 'next/link';
import { Play, Pause } from 'lucide-react';
import type { Song } from '@/types';
import { usePlayer } from '@/components/player/player-provider';
import { Cover } from '@/components/cover';
import { Equalizer } from '@/components/equalizer';
import { cn, formatPlays } from '@/lib/utils';

export function TrackRow({
  song,
  index,
  queue,
}: {
  song: Song;
  index: number;
  queue: Song[];
}) {
  const { playSong, toggle, isCurrent, isPlaying } = usePlayer();
  const active = isCurrent(song.slug);
  const playingThis = active && isPlaying;

  return (
    <div
      className={cn(
        'group grid grid-cols-[2rem_1fr_auto] md:grid-cols-[2rem_1fr_8rem_4rem] items-center gap-4 rounded-xl px-3 py-2.5 transition-colors',
        active ? 'bg-gold/8' : 'hover:bg-ivory/5'
      )}
    >
      <button
        onClick={() => (active ? toggle() : playSong(song, queue))}
        className="grid h-8 w-8 place-items-center text-mute"
        aria-label={playingThis ? 'Pause' : 'Play'}
      >
        {playingThis ? (
          <Pause className="h-4 w-4 text-gold" fill="currentColor" />
        ) : (
          <>
            <span className="group-hover:hidden tabular-nums text-sm">
              {active ? <Equalizer /> : index + 1}
            </span>
            <Play
              className="hidden h-4 w-4 translate-x-0.5 text-ivory group-hover:block"
              fill="currentColor"
            />
          </>
        )}
      </button>

      <Link
        href={`/music/${song.slug}`}
        className="flex min-w-0 items-center gap-3"
      >
        <Cover
          src={song.cover}
          alt={song.title}
          seed={song.title}
          rounded="rounded-lg"
          className="h-11 w-11 shrink-0"
          sizes="44px"
        />
        <span className="min-w-0">
          <span
            className={cn(
              'block truncate font-medium',
              active ? 'text-gold' : 'text-ivory'
            )}
          >
            {song.title}
          </span>
          <span className="block truncate text-sm text-mute">
            {song.artist}
          </span>
        </span>
      </Link>

      <span className="hidden md:block text-sm text-faint tabular-nums">
        {formatPlays(song.plays)} plays
      </span>
      <span className="hidden md:block text-right text-xs uppercase tracking-widest text-faint">
        {song.lang}
      </span>
    </div>
  );
}

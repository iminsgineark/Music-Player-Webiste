'use client';

import Link from 'next/link';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePlayer } from '@/components/player/player-provider';
import { Cover } from '@/components/cover';
import { cn, formatTime } from '@/lib/utils';

export function PlayerBar() {
  const p = usePlayer();
  const has = Boolean(p.current);

  return (
    <AnimatePresence>
      {has && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-50 px-2 pb-2 sm:px-4 sm:pb-4"
        >
          <div className="glass mx-auto flex max-w-7xl flex-col gap-2 rounded-2xl px-3 py-3 shadow-cinema sm:px-5">
            {/* progress (mobile: top) */}
            <div className="flex items-center gap-3 sm:hidden">
              <ProgressBar p={p} compact />
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              {/* track meta */}
              <Link
                href={`/music/${p.current!.slug}`}
                className="flex min-w-0 flex-1 items-center gap-3 sm:flex-none sm:w-64"
              >
                <div
                  className={cn(
                    'shrink-0 overflow-hidden rounded-full ring-1 ring-gold/20',
                    p.isPlaying && 'animate-spin-slow'
                  )}
                >
                  <Cover
                    src={p.current!.cover}
                    alt={p.current!.title}
                    seed={p.current!.title}
                    rounded="rounded-full"
                    className="h-12 w-12 sm:h-14 sm:w-14"
                    sizes="56px"
                  />
                </div>
                <span className="min-w-0">
                  <span className="block truncate font-medium text-ivory">
                    {p.current!.title}
                  </span>
                  <span className="block truncate text-xs text-mute">
                    {p.current!.artist}
                  </span>
                </span>
              </Link>

              {/* center controls */}
              <div className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex items-center gap-1 sm:gap-3">
                  <ControlBtn
                    onClick={p.toggleShuffle}
                    active={p.shuffle}
                    label="Shuffle"
                    className="hidden sm:grid"
                  >
                    <Shuffle className="h-4 w-4" />
                  </ControlBtn>
                  <ControlBtn onClick={p.prev} label="Previous">
                    <SkipBack className="h-5 w-5" fill="currentColor" />
                  </ControlBtn>
                  <button
                    onClick={p.toggle}
                    aria-label={p.isPlaying ? 'Pause' : 'Play'}
                    className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-b from-gold-soft to-gold-deep text-ink shadow-gold transition-transform hover:scale-105 active:scale-95"
                  >
                    {p.isPlaying ? (
                      <Pause className="h-5 w-5" fill="currentColor" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
                    )}
                  </button>
                  <ControlBtn onClick={p.next} label="Next">
                    <SkipForward className="h-5 w-5" fill="currentColor" />
                  </ControlBtn>
                  <ControlBtn
                    onClick={p.cycleRepeat}
                    active={p.repeat !== 'off'}
                    label="Repeat"
                    className="hidden sm:grid"
                  >
                    {p.repeat === 'one' ? (
                      <Repeat1 className="h-4 w-4" />
                    ) : (
                      <Repeat className="h-4 w-4" />
                    )}
                  </ControlBtn>
                </div>
                {/* progress (desktop) */}
                <div className="hidden w-full items-center gap-2 sm:flex">
                  <ProgressBar p={p} />
                </div>
              </div>

              {/* volume */}
              <div className="hidden w-40 items-center gap-2 sm:flex">
                <button
                  onClick={p.toggleMute}
                  aria-label="Mute"
                  className="text-mute hover:text-ivory transition-colors"
                >
                  {p.muted || p.volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  className="lux-range flex-1"
                  min={0}
                  max={1}
                  step={0.01}
                  value={p.muted ? 0 : p.volume}
                  onChange={(e) => p.setVolume(parseFloat(e.target.value))}
                  style={fillStyle((p.muted ? 0 : p.volume) * 100)}
                  aria-label="Volume"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProgressBar({
  p,
  compact,
}: {
  p: ReturnType<typeof usePlayer>;
  compact?: boolean;
}) {
  const pct = p.duration ? (p.currentTime / p.duration) * 100 : 0;
  return (
    <>
      {!compact && (
        <span className="w-10 text-right text-[11px] tabular-nums text-faint">
          {formatTime(p.currentTime)}
        </span>
      )}
      <input
        type="range"
        className="lux-range flex-1"
        min={0}
        max={p.duration || 0}
        step={0.1}
        value={p.currentTime}
        onChange={(e) => p.seek(parseFloat(e.target.value))}
        style={fillStyle(pct)}
        aria-label="Seek"
      />
      {!compact && (
        <span className="w-10 text-[11px] tabular-nums text-faint">
          {formatTime(p.duration)}
        </span>
      )}
    </>
  );
}

function ControlBtn({
  children,
  onClick,
  active,
  label,
  className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  label: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-full transition-colors',
        active ? 'text-gold' : 'text-mute hover:text-ivory',
        className
      )}
    >
      {children}
    </button>
  );
}

function fillStyle(pct: number): React.CSSProperties {
  return {
    background: `linear-gradient(to right, #C9A227 ${pct}%, rgba(244,239,230,0.16) ${pct}%)`,
  };
}

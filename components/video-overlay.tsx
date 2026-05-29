'use client';

import { useEffect } from 'react';
import { X, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Video } from '@/types';
import { Cover } from '@/components/cover';
import { songBySlug } from '@/lib/data';
import { usePlayer } from '@/components/player/player-provider';

export function VideoOverlay({
  video,
  onClose,
}: {
  video: Video | null;
  onClose: () => void;
}) {
  const { isPlaying, current } = usePlayer();
  const song = video ? songBySlug(video.audioSlug) : null;
  const visualActive =
    video && song && current?.slug === song.slug && isPlaying;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (video) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-5 backdrop-blur-xl"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-ivory/5 text-ivory ring-1 ring-ivory/10 transition-colors hover:bg-ivory/10"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.div
            initial={{ scale: 0.92, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 24 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-ivory/10 bg-coal shadow-cinema"
          >
            <div className="relative aspect-video w-full">
              <Cover
                src={video.poster}
                alt={video.title}
                seed={video.title}
                rounded="rounded-none"
                className="h-full w-full"
                sizes="768px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal via-ink/30 to-transparent" />

              {/* rotating disc visualiser */}
              <div className="absolute inset-0 grid place-items-center">
                <div
                  className="grid h-28 w-28 place-items-center rounded-full bg-ink/50 backdrop-blur-md ring-1 ring-gold/30"
                  style={{
                    animation: visualActive
                      ? 'spin-slow 8s linear infinite'
                      : 'none',
                  }}
                >
                  <Music2 className="h-8 w-8 text-gold" />
                </div>
              </div>

              {/* waveform bars */}
              {visualActive && (
                <div className="absolute inset-x-0 bottom-0 flex h-16 items-end justify-center gap-1 px-6 pb-4">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-gold/70"
                      style={{
                        height: `${15 + Math.abs(Math.sin(i * 0.7)) * 75}%`,
                        animation: `pulse-bar 1.1s ease-in-out ${
                          (i % 8) * 0.09
                        }s infinite`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 md:p-8">
              <span className="text-[11px] uppercase tracking-widest text-gold">
                {video.type}
              </span>
              <h2 className="mt-2 font-display text-2xl text-ivory md:text-3xl">
                {video.title}
              </h2>
              <p className="mt-1 text-mute">{video.artist}</p>
              <VisualiserNote hasSong={Boolean(song)} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function VisualiserNote({ hasSong }: { hasSong: boolean }) {
  return (
    <p className="mt-4 border-t border-ivory/5 pt-4 text-xs leading-relaxed text-faint">
      {hasSong
        ? 'Playing as an audio visualiser through the Aurelia player. Drop a matching .mp4 into /public/videos and wire its src to enable true video playback.'
        : 'Preview only — add a source file in /public/videos to enable playback.'}
    </p>
  );
}

'use client';

import { Play, Film } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Video } from '@/types';
import { Cover } from '@/components/cover';
import { formatTime } from '@/lib/utils';

export function VideoCard({
  video,
  onOpen,
}: {
  video: Video;
  onOpen: (video: Video) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(video)}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group block w-full text-left"
    >
      <div className="relative overflow-hidden rounded-2xl shadow-lift">
        <Cover
          src={video.poster}
          alt={video.title}
          seed={video.title}
          rounded="rounded-2xl"
          className="aspect-video w-full"
          sizes="(max-width: 768px) 90vw, 420px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />

        {/* play */}
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-ink/40 backdrop-blur-md ring-1 ring-ivory/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink">
            <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
          </span>
        </div>

        <span className="absolute right-3 top-3 rounded-full bg-ink/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-ivory/80 backdrop-blur-md">
          {formatTime(video.duration)}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-4">
          <span className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gold">
            <Film className="h-3 w-3" /> {video.type}
          </span>
          <h3 className="font-display text-lg leading-tight text-ivory line-clamp-2">
            {video.title}
          </h3>
          <p className="mt-0.5 truncate text-sm text-mute">{video.artist}</p>
        </div>
      </div>
    </motion.button>
  );
}

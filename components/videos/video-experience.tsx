'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Video } from '@/types';
import { VideoCard } from '@/components/video-card';
import { VideoOverlay } from '@/components/video-overlay';
import { songBySlug } from '@/lib/data';
import { usePlayer } from '@/components/player/player-provider';
import { cn } from '@/lib/utils';

export function VideoExperience({ videos }: { videos: Video[] }) {
  const { playSong } = usePlayer();
  const [active, setActive] = useState<Video | null>(null);
  const [type, setType] = useState('All');

  const types = useMemo(
    () => ['All', ...Array.from(new Set(videos.map((v) => v.type)))],
    [videos]
  );

  const filtered = useMemo(
    () => (type === 'All' ? videos : videos.filter((v) => v.type === type)),
    [videos, type]
  );

  const open = (video: Video) => {
    const song = songBySlug(video.audioSlug);
    if (song) playSong(song);
    setActive(video);
  };

  return (
    <>
      <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={cn(
              'whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-all duration-300',
              type === t
                ? 'border-gold/60 bg-gold/10 text-gold'
                : 'border-ivory/10 text-mute hover:border-ivory/30 hover:text-ivory'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((v) => (
          <VideoCard key={v.id} video={v} onOpen={open} />
        ))}
      </motion.div>

      <VideoOverlay video={active} onClose={() => setActive(null)} />
    </>
  );
}

'use client';

import { useState } from 'react';
import type { Video } from '@/types';
import { VideoCard } from '@/components/video-card';
import { VideoOverlay } from '@/components/video-overlay';
import { songBySlug } from '@/lib/data';
import { usePlayer } from '@/components/player/player-provider';

export function VideoRail({ videos }: { videos: Video[] }) {
  const { playSong } = usePlayer();
  const [active, setActive] = useState<Video | null>(null);

  const open = (video: Video) => {
    const song = songBySlug(video.audioSlug);
    if (song) playSong(song);
    setActive(video);
  };

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
        {videos.map((v) => (
          <div key={v.id} className="w-[80vw] shrink-0 sm:w-80 md:w-96">
            <VideoCard video={v} onOpen={open} />
          </div>
        ))}
      </div>
      <VideoOverlay video={active} onClose={() => setActive(null)} />
    </>
  );
}

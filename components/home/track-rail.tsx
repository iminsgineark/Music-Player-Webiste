'use client';

import type { Song } from '@/types';
import { TrackCard } from '@/components/track-card';

export function TrackRail({ songs }: { songs: Song[] }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
      {songs.map((s, i) => (
        <div
          key={s.slug}
          className="w-[42vw] shrink-0 sm:w-56 md:w-60"
        >
          <TrackCard song={s} queue={songs} priority={i < 4} />
        </div>
      ))}
    </div>
  );
}

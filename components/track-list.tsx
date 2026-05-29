import type { Song } from '@/types';
import { TrackRow } from '@/components/track-row';

export function TrackList({ songs }: { songs: Song[] }) {
  return (
    <div className="space-y-0.5">
      {songs.map((s, i) => (
        <TrackRow key={s.slug} song={s} index={i} queue={songs} />
      ))}
    </div>
  );
}

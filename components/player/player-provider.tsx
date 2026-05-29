'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Song } from '@/types';

type Repeat = 'off' | 'all' | 'one';

interface PlayerState {
  queue: Song[];
  current: Song | null;
  index: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  shuffle: boolean;
  repeat: Repeat;
}

interface PlayerContextValue extends PlayerState {
  playSong: (song: Song, queue?: Song[]) => void;
  playQueue: (queue: Song[], startIndex?: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (time: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  isCurrent: (slug: string) => boolean;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<Song[]>([]);
  const [index, setIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVol] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<Repeat>('off');

  const current = index >= 0 && index < queue.length ? queue[index] : null;

  // load + play a track when index/queue changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    audio.src = '/' + current.src.replace(/^\//, '');
    audio.load();
    const p = audio.play();
    if (p) p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, queue]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const advance = useCallback(
    (dir: 1 | -1) => {
      setQueue((q) => {
        if (q.length === 0) return q;
        setIndex((i) => {
          if (shuffle && dir === 1) {
            if (q.length === 1) return i;
            let r = i;
            while (r === i) r = Math.floor(Math.random() * q.length);
            return r;
          }
          let nx = i + dir;
          if (nx >= q.length) nx = repeat === 'all' ? 0 : q.length - 1;
          if (nx < 0) nx = 0;
          return nx;
        });
        return q;
      });
    },
    [shuffle, repeat]
  );

  const handleEnded = useCallback(() => {
    const audio = audioRef.current;
    if (repeat === 'one' && audio) {
      audio.currentTime = 0;
      audio.play();
      return;
    }
    setIndex((i) => {
      const atEnd = i >= queue.length - 1;
      if (atEnd && repeat === 'off' && !shuffle) {
        setIsPlaying(false);
        return i;
      }
      if (shuffle) {
        if (queue.length === 1) {
          audio?.play();
          return i;
        }
        let r = i;
        while (r === i) r = Math.floor(Math.random() * queue.length);
        return r;
      }
      return atEnd ? 0 : i + 1;
    });
  }, [queue.length, repeat, shuffle]);

  const playQueue = useCallback((q: Song[], startIndex = 0) => {
    if (!q.length) return;
    setQueue(q);
    setIndex(startIndex);
  }, []);

  const playSong = useCallback((song: Song, q?: Song[]) => {
    const list = q && q.length ? q : [song];
    const start = Math.max(0, list.findIndex((s) => s.slug === song.slug));
    setQueue(list);
    setIndex(start === -1 ? 0 : start);
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [current]);

  const seek = useCallback((t: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = t;
      setCurrentTime(t);
    }
  }, []);

  const value = useMemo<PlayerContextValue>(
    () => ({
      queue,
      current,
      index,
      isPlaying,
      currentTime,
      duration,
      volume,
      muted,
      shuffle,
      repeat,
      playSong,
      playQueue,
      toggle,
      next: () => advance(1),
      prev: () => {
        const audio = audioRef.current;
        if (audio && audio.currentTime > 3) {
          audio.currentTime = 0;
          return;
        }
        advance(-1);
      },
      seek,
      setVolume: (v: number) => {
        setVol(v);
        if (v > 0) setMuted(false);
      },
      toggleMute: () => setMuted((m) => !m),
      toggleShuffle: () => setShuffle((s) => !s),
      cycleRepeat: () =>
        setRepeat((r) => (r === 'off' ? 'all' : r === 'all' ? 'one' : 'off')),
      isCurrent: (slug: string) => current?.slug === slug,
    }),
    [
      queue,
      current,
      index,
      isPlaying,
      currentTime,
      duration,
      volume,
      muted,
      shuffle,
      repeat,
      playSong,
      playQueue,
      toggle,
      advance,
      seek,
    ]
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}

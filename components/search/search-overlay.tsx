'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { songs, artists, albums, playlists } from '@/lib/data';
import { usePlayer } from '@/components/player/player-provider';
import { Cover } from '@/components/cover';

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [raw, setRaw] = useState('');
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { playSong } = usePlayer();

  // debounce
  useEffect(() => {
    const t = setTimeout(() => setQ(raw.trim().toLowerCase()), 180);
    return () => clearTimeout(t);
  }, [raw]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setRaw('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!q) return null;
    const m = (s: string) => s.toLowerCase().includes(q);
    return {
      songs: songs.filter((s) => m(s.title) || m(s.artist)).slice(0, 6),
      artists: artists.filter((a) => m(a.name)).slice(0, 4),
      albums: albums.filter((a) => m(a.title)).slice(0, 3),
      playlists: playlists.filter((pl) => m(pl.title)).slice(0, 3),
    };
  }, [q]);

  const empty =
    results &&
    !results.songs.length &&
    !results.artists.length &&
    !results.albums.length &&
    !results.playlists.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/80 px-4 pt-[12vh] backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.35 }}
            className="glass w-full max-w-2xl overflow-hidden rounded-2xl shadow-cinema"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-gold/10 px-5">
              <Search className="h-5 w-5 text-gold" />
              <input
                ref={inputRef}
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                placeholder="Search artists, songs, albums…"
                className="w-full bg-transparent py-5 text-lg text-ivory placeholder:text-faint focus:outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="text-mute hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-3">
              {!results && (
                <p className="px-3 py-8 text-center text-sm text-faint">
                  Start typing to explore the library.
                </p>
              )}
              {empty && (
                <p className="px-3 py-8 text-center text-sm text-faint">
                  Nothing found for “{raw}”.
                </p>
              )}
              {results && results.songs.length > 0 && (
                <Group label="Songs">
                  {results.songs.map((s) => (
                    <button
                      key={s.slug}
                      onClick={() => {
                        playSong(s, results.songs);
                        onClose();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-ivory/5"
                    >
                      <Cover
                        src={s.cover}
                        alt={s.title}
                        seed={s.title}
                        rounded="rounded-md"
                        className="h-10 w-10"
                        sizes="40px"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-ivory">
                          {s.title}
                        </span>
                        <span className="block truncate text-xs text-mute">
                          {s.artist}
                        </span>
                      </span>
                      <Play className="h-4 w-4 text-gold" fill="currentColor" />
                    </button>
                  ))}
                </Group>
              )}
              {results && results.artists.length > 0 && (
                <Group label="Artists">
                  {results.artists.map((a) => (
                    <ResultLink
                      key={a.slug}
                      href={`/artists/${a.slug}`}
                      title={a.name}
                      sub="Artist"
                      onClose={onClose}
                    />
                  ))}
                </Group>
              )}
              {results && results.albums.length > 0 && (
                <Group label="Albums">
                  {results.albums.map((a) => (
                    <ResultLink
                      key={a.slug}
                      href={`/albums/${a.slug}`}
                      title={a.title}
                      sub="Album"
                      onClose={onClose}
                    />
                  ))}
                </Group>
              )}
              {results && results.playlists.length > 0 && (
                <Group label="Playlists">
                  {results.playlists.map((pl) => (
                    <ResultLink
                      key={pl.slug}
                      href={`/playlists/${pl.slug}`}
                      title={pl.title}
                      sub="Playlist"
                      onClose={onClose}
                    />
                  ))}
                </Group>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Group({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-2">
      <p className="px-3 py-1.5 text-[0.65rem] uppercase tracking-luxe text-faint">
        {label}
      </p>
      {children}
    </div>
  );
}

function ResultLink({
  href,
  title,
  sub,
  onClose,
}: {
  href: string;
  title: string;
  sub: string;
  onClose: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-ivory/5"
    >
      <span className="truncate text-ivory">{title}</span>
      <span className="text-xs uppercase tracking-widest text-faint">
        {sub}
      </span>
    </Link>
  );
}

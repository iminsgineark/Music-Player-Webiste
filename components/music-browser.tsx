'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song, Category } from '@/types';
import { TrackCard } from '@/components/track-card';
import { cn } from '@/lib/utils';

export function MusicBrowser({
  songs,
  categories,
  initialCategory = 'all',
}: {
  songs: Song[];
  categories: Category[];
  initialCategory?: string;
}) {
  const [active, setActive] = useState(initialCategory);
  const [query, setQuery] = useState('');

  const pills = useMemo(
    () => [{ slug: 'all', name: 'All' }, ...categories.map((c) => ({ slug: c.slug, name: c.name }))],
    [categories]
  );

  const filtered = useMemo(() => {
    let list = songs;
    if (active === 'trending') list = list.filter((s) => s.trending);
    else if (active === 'new-releases') list = list.filter((s) => s.isNew);
    else if (active !== 'all') list = list.filter((s) => s.category === active);

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q)
      );
    }
    return list;
  }, [songs, active, query]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {pills.map((p) => (
            <button
              key={p.slug}
              onClick={() => setActive(p.slug)}
              className={cn(
                'whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-all duration-300',
                active === p.slug
                  ? 'border-gold/60 bg-gold/10 text-gold'
                  : 'border-ivory/10 text-mute hover:border-ivory/30 hover:text-ivory'
              )}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="relative md:w-72 md:shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter songs & artists"
            className="h-11 w-full rounded-full border border-ivory/10 bg-ivory/[0.03] pl-10 pr-9 text-sm text-ivory placeholder:text-faint focus:border-gold/40 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <p className="mt-6 text-sm text-faint">
        {filtered.length} track{filtered.length === 1 ? '' : 's'}
      </p>

      {filtered.length > 0 ? (
        <motion.div
          layout
          className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {filtered.map((s, i) => (
            <TrackCard key={s.slug} song={s} queue={filtered} priority={i < 5} />
          ))}
        </motion.div>
      ) : (
        <div className="mt-20 text-center">
          <p className="font-display text-2xl text-ivory">Nothing here yet</p>
          <p className="mt-2 text-mute">
            Try another category or clear your search.
          </p>
        </div>
      )}
    </div>
  );
}

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ListMusic } from 'lucide-react';
import type { Playlist } from '@/types';
import { Cover } from '@/components/cover';

export function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
      <Link href={`/playlists/${playlist.slug}`} className="group block">
        <div className="relative">
          <Cover
            src={playlist.cover}
            alt={playlist.title}
            seed={playlist.title}
            className="aspect-square w-full shadow-lift"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <ListMusic className="mb-2 h-5 w-5 text-gold" />
            <h3 className="font-display text-xl leading-tight text-ivory">
              {playlist.title}
            </h3>
            <p className="mt-1 text-xs text-mute">
              {playlist.songSlugs.length} tracks · {playlist.curator}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function PlaylistRail({ playlists }: { playlists: Playlist[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {playlists.map((p) => (
        <PlaylistCard key={p.slug} playlist={p} />
      ))}
    </div>
  );
}

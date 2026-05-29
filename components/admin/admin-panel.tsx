'use client';

import { useMemo, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Music2,
  UploadCloud,
  Users,
  Film,
  TrendingUp,
  Search,
  Trash2,
  Sparkles,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  songs as seedSongs,
  artists,
  videos,
  albums,
  playlists,
} from '@/lib/data';
import type { Song } from '@/types';
import { cn, formatPlays } from '@/lib/utils';

type Tab = 'overview' | 'tracks' | 'upload';

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pb-24 pt-28 md:flex-row md:px-8 md:pt-32">
      {/* Sidebar */}
      <aside className="md:w-60 md:shrink-0">
        <div className="mb-6">
          <p className="eyebrow mb-2">Aurelia Studio</p>
          <h1 className="font-display text-2xl text-ivory">Control Room</h1>
        </div>
        <nav className="flex gap-2 md:flex-col">
          <NavItem icon={LayoutDashboard} label="Overview" active={tab === 'overview'} onClick={() => setTab('overview')} />
          <NavItem icon={Music2} label="Tracks" active={tab === 'tracks'} onClick={() => setTab('tracks')} />
          <NavItem icon={UploadCloud} label="Upload" active={tab === 'upload'} onClick={() => setTab('upload')} />
        </nav>

        <div className="mt-6 rounded-2xl border border-gold/15 bg-gold/[0.04] p-4">
          <p className="text-xs leading-relaxed text-mute">
            <Sparkles className="mb-1 inline h-3.5 w-3.5 text-gold" /> Demo mode.
            Every change lives in memory only — refresh to reset. Wire to a real
            API later without touching the UI.
          </p>
        </div>
      </aside>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {tab === 'overview' && <Overview />}
            {tab === 'tracks' && <Tracks />}
            {tab === 'upload' && <Upload />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof Music2;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-1 items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm transition-colors md:flex-none',
        active
          ? 'bg-gold/10 text-gold'
          : 'text-mute hover:bg-ivory/5 hover:text-ivory'
      )}
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}

/* ---------------- Overview ---------------- */
function Overview() {
  const totalPlays = seedSongs.reduce((s, x) => s + x.plays, 0);
  const stats = [
    { icon: Music2, label: 'Tracks', value: seedSongs.length },
    { icon: Users, label: 'Artists', value: artists.filter((a) => a.name !== 'Aurelia Sessions').length },
    { icon: Film, label: 'Videos', value: videos.length },
    { icon: TrendingUp, label: 'Total plays', value: formatPlays(totalPlays) },
  ];

  const top = [...seedSongs].sort((a, b) => b.plays - a.plays).slice(0, 6);
  const max = top[0]?.plays || 1;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-ivory/8 bg-ivory/[0.02] p-5"
          >
            <s.icon className="mb-3 h-5 w-5 text-gold" />
            <p className="font-display text-3xl text-ivory">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-faint">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-ivory/8 bg-ivory/[0.02] p-6">
        <h2 className="mb-5 font-display text-xl text-ivory">
          Most played
        </h2>
        <div className="space-y-4">
          {top.map((s) => (
            <div key={s.slug} className="flex items-center gap-4">
              <span className="w-40 shrink-0 truncate text-sm text-ivory">
                {s.title}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-ivory/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-deep to-gold"
                  style={{ width: `${(s.plays / max) * 100}%` }}
                />
              </div>
              <span className="w-14 shrink-0 text-right text-sm tabular-nums text-mute">
                {formatPlays(s.plays)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MiniCard label="Albums" value={albums.length} note="curated editions" />
        <MiniCard label="Playlists" value={playlists.length} note="editorial sets" />
      </div>
    </div>
  );
}

function MiniCard({
  label,
  value,
  note,
}: {
  label: string;
  value: number;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-ivory/8 bg-ivory/[0.02] p-5">
      <p className="font-display text-2xl text-ivory">{value}</p>
      <p className="text-xs uppercase tracking-widest text-faint">{label}</p>
      <p className="mt-1 text-sm text-mute">{note}</p>
    </div>
  );
}

/* ---------------- Tracks ---------------- */
function Tracks() {
  const [list, setList] = useState<Song[]>(() => seedSongs.slice(0, 40));
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return list;
    return list.filter(
      (x) => x.title.toLowerCase().includes(s) || x.artist.toLowerCase().includes(s)
    );
  }, [list, q]);

  const toggle = (slug: string, key: 'trending' | 'isNew') =>
    setList((prev) =>
      prev.map((x) => (x.slug === slug ? { ...x, [key]: !x[key] } : x))
    );
  const remove = (slug: string) =>
    setList((prev) => prev.filter((x) => x.slug !== slug));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl text-ivory">
          Track manager{' '}
          <span className="text-sm text-faint">({filtered.length})</span>
        </h2>
        <div className="relative w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tracks"
            className="h-10 w-full rounded-full border border-ivory/10 bg-ivory/[0.03] pl-9 pr-3 text-sm text-ivory placeholder:text-faint focus:border-gold/40 focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ivory/8">
        {filtered.map((s) => (
          <div
            key={s.slug}
            className="flex items-center gap-3 border-b border-ivory/5 px-4 py-3 last:border-0 hover:bg-ivory/[0.02]"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-ivory">{s.title}</span>
              <span className="block truncate text-xs text-mute">{s.artist}</span>
            </span>
            <Chip active={s.trending} onClick={() => toggle(s.slug, 'trending')}>
              <TrendingUp className="h-3 w-3" /> Trending
            </Chip>
            <Chip active={s.isNew} onClick={() => toggle(s.slug, 'isNew')}>
              <Sparkles className="h-3 w-3" /> New
            </Chip>
            <span className="hidden w-16 text-right text-xs tabular-nums text-faint sm:block">
              {formatPlays(s.plays)}
            </span>
            <button
              onClick={() => remove(s.slug)}
              aria-label="Remove"
              className="grid h-8 w-8 place-items-center rounded-lg text-faint transition-colors hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-faint">
            No tracks match that search.
          </p>
        )}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'hidden items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] transition-colors sm:inline-flex',
        active
          ? 'border-gold/50 bg-gold/10 text-gold'
          : 'border-ivory/10 text-faint hover:text-ivory'
      )}
    >
      {children}
    </button>
  );
}

/* ---------------- Upload ---------------- */
function Upload() {
  const [dragging, setDragging] = useState(false);
  const [queued, setQueued] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (files: FileList | null) => {
    if (!files) return;
    setQueued((prev) => [...prev, ...Array.from(files).map((f) => f.name)]);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-xl text-ivory">Upload media</h2>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'grid cursor-pointer place-items-center rounded-3xl border-2 border-dashed px-6 py-16 text-center transition-colors',
          dragging
            ? 'border-gold/60 bg-gold/[0.06]'
            : 'border-ivory/15 hover:border-gold/40 hover:bg-ivory/[0.02]'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="audio/*,video/*,image/*"
          className="hidden"
          onChange={(e) => add(e.target.files)}
        />
        <UploadCloud className="mb-4 h-10 w-10 text-gold" />
        <p className="font-display text-lg text-ivory">
          Drop audio, video or artwork here
        </p>
        <p className="mt-1 text-sm text-mute">
          or click to browse — demo only, nothing leaves your browser
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Title" placeholder="Song or video title" />
        <Field label="Artist" placeholder="Artist name" />
        <Field label="Category" placeholder="e.g. Slowed & Reverb" />
        <Field label="Language" placeholder="en · hi · es" />
      </div>

      {queued.length > 0 && (
        <div className="rounded-2xl border border-ivory/8 bg-ivory/[0.02] p-5">
          <p className="mb-3 text-xs uppercase tracking-widest text-faint">
            Queued ({queued.length})
          </p>
          <ul className="space-y-2">
            {queued.map((name, i) => (
              <li
                key={`${name}-${i}`}
                className="flex items-center gap-2 text-sm text-ivory"
              >
                <CheckCircle2 className="h-4 w-4 text-gold" /> {name}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-b from-gold-soft to-gold-deep px-6 text-sm font-semibold uppercase tracking-[0.12em] text-ink shadow-gold transition-all hover:from-gold active:scale-[0.97]">
          <Eye className="h-4 w-4" /> Stage for review
        </button>
        <button
          onClick={() => setQueued([])}
          className="text-sm text-mute hover:text-ivory"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-faint">
        {label}
      </span>
      <input
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-ivory/10 bg-ivory/[0.03] px-4 text-sm text-ivory placeholder:text-faint focus:border-gold/40 focus:outline-none"
      />
    </label>
  );
}

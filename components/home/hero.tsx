'use client';

import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song } from '@/types';
import { usePlayer } from '@/components/player/player-provider';

export function Hero({ starter }: { starter: Song[] }) {
  const { playQueue } = usePlayer();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[12%] top-[18%] h-[34rem] w-[34rem] rounded-full opacity-25 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(201,162,39,0.55), transparent 65%)',
          }}
        />
        <div
          className="absolute right-[6%] bottom-[8%] h-[28rem] w-[28rem] rounded-full opacity-20 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(176,141,87,0.45), transparent 65%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 120%, rgba(201,162,39,0.08), transparent 55%)',
          }}
        />
      </div>

      {/* floating disc */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-[-8rem] top-1/2 hidden -translate-y-1/2 lg:block"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="relative h-[40rem] w-[40rem] rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, #1a1410, #2a2118, #14100c, #2a2118, #1a1410)',
            boxShadow: 'inset 0 0 120px rgba(0,0,0,0.8)',
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-gold/5"
              style={{ transform: `scale(${1 - i * 0.1})` }}
            />
          ))}
          <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-gold-soft to-gold-deep opacity-90" />
          <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
        </motion.div>
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow mb-6"
        >
          A Curated Listening House
        </motion.p>

        <h1 className="display-h1 max-w-4xl text-5xl text-balance sm:text-7xl lg:text-8xl">
          {['Sound,', 'presented', 'like art.'].map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mr-4 inline-block"
            >
              {i === 2 ? <span className="gold-text">{word}</span> : word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-7 max-w-lg text-base leading-relaxed text-mute md:text-lg"
        >
          A slowed, soulful library spanning three languages and a single mood.
          Press play and let the night take its time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.78 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => playQueue(starter, 0)}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-gold-soft to-gold-deep px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink shadow-gold transition-transform hover:scale-[1.03] active:scale-95"
          >
            <Play className="h-4 w-4" fill="currentColor" />
            Start Listening
          </button>
          <Link
            href="/music"
            className="group inline-flex items-center gap-2 rounded-full border border-gold/25 px-7 py-4 text-sm uppercase tracking-[0.12em] text-ivory transition-colors hover:border-gold/60"
          >
            Explore Library
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex gap-10 border-t border-gold/10 pt-8"
        >
          {[
            ['60+', 'Curated Tracks'],
            ['3', 'Languages'],
            ['∞', 'Late Nights'],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-3xl text-ivory">{n}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-faint">
                {l}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

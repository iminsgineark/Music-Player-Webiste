'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Category } from '@/types';
import { seededGradient } from '@/lib/utils';

export function CategoryGrid({
  categories,
  counts,
}: {
  categories: Category[];
  counts: Record<string, number>;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c, i) => (
        <motion.div
          key={c.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
        >
          <Link
            href={`/music?category=${c.slug}`}
            className="group relative block h-44 overflow-hidden rounded-2xl p-6"
            style={{ background: seededGradient(c.name) }}
          >
            <div
              className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-90"
              style={{
                background: `radial-gradient(circle at 80% 10%, ${c.accent}33, transparent 60%)`,
              }}
            />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: c.accent }}
                />
                <ArrowUpRight className="h-5 w-5 text-ivory/40 transition-all group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-ivory">{c.name}</h3>
                <p className="mt-1 text-sm text-mute">
                  {counts[c.slug] ?? 0} tracks · {c.blurb}
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

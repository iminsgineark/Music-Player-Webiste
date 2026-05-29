'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { Testimonial } from '@/types';

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((t, i) => (
        <motion.figure
          key={t.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
          className="glass relative rounded-3xl p-8 md:p-10"
        >
          <Quote className="h-8 w-8 text-gold/40" />
          <blockquote className="mt-5 font-display text-xl leading-relaxed text-ivory/90 md:text-2xl">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-7 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep font-display text-ink">
              {t.name.charAt(0)}
            </span>
            <span>
              <span className="block font-medium text-ivory">{t.name}</span>
              <span className="block text-xs uppercase tracking-widest text-faint">
                {t.role}
              </span>
            </span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Instagram, Youtube, Twitter, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const cols = [
  {
    title: 'Explore',
    links: [
      { href: '/music', label: 'All Music' },
      { href: '/artists', label: 'Artists' },
      { href: '/albums', label: 'Albums' },
      { href: '/playlists', label: 'Playlists' },
      { href: '/videos', label: 'Videos' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/', label: 'About' },
      { href: '/', label: 'Careers' },
      { href: '/', label: 'Press' },
      { href: '/admin-secret-panel', label: 'Studio' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/', label: 'Privacy' },
      { href: '/', label: 'Terms' },
      { href: '/', label: 'Licensing' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-gold/10 bg-coal pb-40">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(201,162,39,0.5), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <Newsletter />

        <div className="mt-20 grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 font-display text-gold">
                A
              </span>
              <span className="font-display text-2xl text-ivory">Aurelia</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
              A curated listening house. Sound, presented like art — for the
              hours after midnight.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-10 w-10 place-items-center rounded-full border border-gold/15 text-mute transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="eyebrow mb-5">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-mute transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline mt-16 flex flex-col items-center justify-between gap-4 pt-8 text-xs text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Aurelia Music. Crafted for the night.</p>
          <p>Patna · Bengaluru · Berlin</p>
        </div>
      </div>
    </footer>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <div className="glass overflow-hidden rounded-3xl px-6 py-12 text-center md:px-16 md:py-16">
      <p className="eyebrow mb-4">The Dispatch</p>
      <h3 className="mx-auto max-w-xl font-display text-3xl font-medium leading-tight md:text-4xl">
        New releases, rare sessions, and quiet recommendations.
      </h3>
      <p className="mx-auto mt-4 max-w-md text-sm text-mute">
        One considered email a month. No noise.
      </p>
      <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-12 flex-1 rounded-full border border-gold/20 bg-ink/40 px-5 text-sm text-ivory placeholder:text-faint focus:border-gold/60 focus:outline-none"
        />
        <Button
          variant="gold"
          size="md"
          onClick={() => email.includes('@') && setDone(true)}
          className="h-12"
        >
          {done ? (
            <>
              <Check className="h-4 w-4" /> Subscribed
            </>
          ) : (
            'Subscribe'
          )}
        </Button>
      </div>
    </div>
  );
}

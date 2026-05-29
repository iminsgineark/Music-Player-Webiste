# Aurelia — A Curated Listening House

A premium, cinematic music platform built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**. Everything runs locally inside Next.js — **no database, no backend, no Supabase, no Cloudinary, no Docker**. Push to GitHub, import on Vercel, click **Deploy**. That's it.

> Sound, presented like art.

---

## ✨ Highlights

- **Immersive homepage** — cinematic hero, music discovery rails, artist spotlight, mood categories, editorial playlists, testimonials, newsletter, luxury footer.
- **Custom premium player** — play / pause / next / prev, seek bar, volume, shuffle, repeat (off / all / one), rotating album art, sticky bottom bar, fully responsive. One global `<audio>` element, zero external player libraries.
- **Dynamic routes** — `/music/[slug]`, `/artists/[slug]`, `/albums/[slug]`, `/playlists/[slug]`, all statically generated.
- **Video room** — music videos, live performances, concerts and behind-the-scenes, with a cinematic fullscreen overlay that plays the bundled audio as a visualiser.
- **Instant search** — debounced, client-side, across songs / artists / albums / playlists. Available as a ⌘K command palette _and_ a dedicated `/search` page.
- **Hidden studio** — `/admin-secret-panel`, a production-looking, frontend-only CMS demo (overview analytics, track manager, drag-and-drop upload). State is in-memory only; refresh resets it. `noindex`.
- **SEO** — Metadata API, OpenGraph, Twitter cards, dynamic `sitemap.xml`, `robots.txt`.
- **Motion & texture** — Framer Motion reveals and transitions, glassmorphism, film grain, cinematic shadows — kept elegant, never noisy. Respects `prefers-reduced-motion`.

---

## 🚀 Deploy to Vercel (one click)

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Aurelia music platform"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to **vercel.com → Add New → Project → Import** your repo.
3. Framework preset is auto-detected as **Next.js**. Leave everything default.
4. Click **Deploy**.

**No environment variables. No build settings to change. No external services.**

### Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Requires Node.js 18.18+ (Node 20 LTS recommended).

---

## 🗂 Project structure

```
aurelia/
├─ app/
│  ├─ layout.tsx              # fonts, metadata, player + nav + footer shell
│  ├─ page.tsx                # homepage
│  ├─ globals.css             # design tokens, grain, slider, scrollbar
│  ├─ music/                  # browse (page.tsx) + track detail ([slug])
│  ├─ artists/                # index + [slug]
│  ├─ albums/                 # index + [slug]
│  ├─ playlists/              # index + [slug]
│  ├─ videos/                 # video room
│  ├─ search/                 # dedicated search page
│  ├─ admin-secret-panel/     # hidden frontend-only CMS demo
│  ├─ sitemap.ts  robots.ts  not-found.tsx
├─ components/
│  ├─ player/                 # player-provider (context) + player-bar
│  ├─ home/                   # hero, rails, spotlight, categories, testimonials
│  ├─ search/                 # ⌘K overlay + full-page search
│  ├─ videos/                 # video experience (filter + grid + overlay)
│  ├─ admin/                  # studio dashboard
│  └─ *.tsx                   # cards, rows, cover, navbar, footer, etc.
├─ data/                      # ← all content lives here as JSON
│  ├─ songs.json  artists.json  albums.json
│  ├─ playlists.json  categories.json  videos.json  testimonials.json
├─ lib/                       # data access layer + utils
├─ types/                     # shared TypeScript types
└─ public/
   ├─ music/{en,hi,es}/       # audio files
   └─ images/{hi,es}/         # cover artwork
```

Fonts are **self-hosted** via `@fontsource` (Playfair Display + Manrope), so the build never reaches out to Google Fonts — faster cold builds and no runtime dependency.

---

## 📝 Editing content (no code required)

All content is plain JSON in `/data`. Edit a file, save, redeploy.

**Add a song** — drop the file in `public/music/...`, then add an entry to `data/songs.json`:

```json
{
  "id": "en-99",
  "slug": "my-new-track",
  "title": "My New Track",
  "artist": "Some Artist",
  "artistSlug": "some-artist",
  "lang": "en",
  "category": "trending",
  "cover": "images/en/my-track.jpg",
  "src": "music/en/my-new-track.mp3",
  "trending": true,
  "isNew": true,
  "plays": 12000,
  "albumSlug": null
}
```

- `cover` may be `null` — the app renders a deterministic gradient placeholder with the title's initial (this is how the English catalogue, which shipped without artwork, is handled).
- Make sure `artistSlug` matches an entry in `artists.json` (and add the song's slug to that artist's `songSlugs`).
- Valid `category` values come from `categories.json`. The special slugs `trending` and `new-releases` are derived from the `trending` / `isNew` booleans.

---

## 🎬 Adding real videos

The video entries currently act as **audio visualisers** — clicking one plays the bundled track behind a cinematic overlay. To use real footage:

1. Drop an `.mp4` into `public/videos/`.
2. Set `"src": "videos/your-file.mp4"` on the matching entry in `data/videos.json`.
3. Swap the visualiser block in `components/video-overlay.tsx` for a `<video src={...} controls autoPlay />`.

---

## 🎨 Categories

The catalogue ships with mood/style categories that match the real songs (Trending, New Releases, Slowed & Reverb, Bollywood, Latin, Pop, Electronic). To add cultural sections like **Ghazal, Sufi, Classical, Devotional, Folk, Fusion**, just append them to `data/categories.json` (slug, name, blurb, accent hex) and tag songs with that category slug. The homepage grid, `/music` filters, and routing pick them up automatically.

---

## 🎛 The hidden studio

Visit `/admin-secret-panel`. It looks production-ready but is **100% frontend** — overview stats, a live track manager (toggle Trending/New, remove rows), and a drag-and-drop upload zone. All changes are in-memory and reset on refresh. It's a scaffold for a future real CMS; the UI won't need to change when you wire it to an API.

---

## 📦 A note on repository size

This project bundles real audio in `public/music` (~210 MB). That's intentional so the demo works with zero setup.

- **GitHub** — fine. The largest single file is well under the 100 MB hard limit and the repo is under the 1 GB soft limit, so **Git LFS is not required**.
- **Vercel** — `public/` is served from Vercel's CDN; audio streams normally.

To slim the repo, delete unused files from `public/music` and their entries in `data/songs.json`, or host audio elsewhere and point `src` at an absolute URL.

---

## 🧱 Tech

Next.js 16 · React 19 · TypeScript 5 · Tailwind CSS 3.4 · Framer Motion 11 · Lucide React · @fontsource (Playfair Display + Manrope).

Built to feel handcrafted. Enjoy the quiet hours. ☾

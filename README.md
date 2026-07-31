# ADEOTI — The Runway Collection

A premium luxury fashion digital experience built with Next.js 14. Features a scroll-driven canvas runway animation, editorial collection pages, and a restrained design system inspired by world-class fashion houses.

## Overview

ADEOTI is a single-brand luxury fashion website presenting a runway collection through cinematic scroll interaction, editorial storytelling, and minimal UI design.

**Live experience includes:**

- Scroll-driven 76-frame canvas runway animation
- Premium preloader with animated progress
- Editorial pages: Collection, Heritage, Atelier, Journal, Contact
- Luxury navigation with mobile full-screen menu
- Custom cursor, grain texture, and refined micro-interactions
- Full SEO, Open Graph, sitemap, and accessibility support

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Rendering | HTML Canvas (runway sequence) |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Home — preloader + runway experience
│   ├── globals.css         # Design system & utilities
│   ├── collection/         # Editorial collection page
│   ├── heritage/           # Brand story page
│   ├── atelier/            # Creative process page
│   ├── journal/            # Editorial articles page
│   ├── contact/            # Contact form page
│   ├── sitemap.ts          # Dynamic sitemap
│   ├── robots.ts           # Robots configuration
│   ├── icon.tsx            # Dynamic favicon
│   └── opengraph-image.tsx # Social preview image
│
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx  # Desktop + mobile nav
│   │   ├── PageShell.tsx   # Inner page wrapper
│   │   └── Providers.tsx   # Global providers (cursor, grain, nav)
│   ├── ui/
│   │   ├── CustomCursor.tsx
│   │   ├── GrainOverlay.tsx
│   │   ├── ImageReveal.tsx
│   │   ├── LuxuryLink.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── NewsletterForm.tsx
│   │   ├── RevealOnScroll.tsx
│   │   └── SectionHeading.tsx
│   ├── ModelScroll.tsx     # Canvas scroll sequence
│   ├── TextOverlays.tsx    # Scroll-synced storytelling
│   ├── Preloader.tsx       # Loading experience
│   └── Footer.tsx          # Site footer
│
└── lib/
    ├── constants.ts        # Site config, nav links, content data
    └── motion.ts           # Animation variants & hooks

public/
└── sequence/               # 76 runway frame images
```

## Architecture

### Home Page Flow

1. **Preloader** — 3-second animated countdown while 76 frames preload
2. **ModelScroll** — sticky canvas section maps scroll position to frame index
3. **TextOverlays** — four storytelling sections synced to scroll progress
4. **Footer** — navigation, social, newsletter

### Inner Pages

All inner pages use `PageShell` for consistent top padding (accounting for fixed nav) and shared footer.

### Performance

- Canvas rendering uses `requestAnimationFrame` throttling
- Device pixel ratio aware canvas sizing
- Images lazy-loaded on inner pages
- `prefers-reduced-motion` disables heavy animations

## Design System

| Token | Value |
|---|---|
| Cream | `#F4F3F0` |
| Charcoal | `#111111` |
| Burgundy | `#6E1A24` |
| Display font | Oswald |
| Body font | Montserrat |

## Deploy to Vercel (recommended)

This project is ready for [Vercel](https://vercel.com) — the simplest way to share a live demo link.

### One-time setup

1. **Push to GitHub** (if not already):

   ```bash
   git add .
   git commit -m "Prepare ADEOTI site for Vercel deployment"
   gh repo create adeoti-runway --public --source=. --remote=origin --push
   ```

2. **Import on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Leave all settings as default (Framework: Next.js)
   - Click **Deploy**

3. **Your live URL** will look like: `https://adeoti-runway.vercel.app`

### Optional: custom domain

In Vercel → Project → **Settings → Environment Variables**, add:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` |

Redeploy after adding. This updates SEO, sitemap, and Open Graph URLs.

### Local production test

```bash
npm run build
npm start
```

### Notes

- Runway frames (`public/sequence/`, ~1.7MB) deploy with the site — no extra config needed
- Inner page images load from Unsplash CDN
- Free Vercel tier is sufficient for template/demo traffic

## License

Private — ADEOTI. All rights reserved.

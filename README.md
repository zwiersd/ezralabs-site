# Ezra Labs — Website

Single-page manifesto for Ezra Labs. Agentic AI enterprise. Powerful. Responsible. Truthful.

- **Live:** https://ezralabs.ai
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind v4 · `next/font` (Inter, JetBrains Mono)
- **Host:** Railway (auto-deploy on push to `main`, Nixpacks builder)

## Purpose

This site is the public face of the Ezra Labs enterprise. One page. Seven sections. Zero raster images. It exists to communicate what Ezra Labs is — a single operator directing a fleet of specialised AI agents — and to anchor the brand's three values: power, responsibility, truth.

No CMS. Content lives in components. Updates are commits.

## Dev

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # production build
npm run start       # serve production build
npm run lint        # ESLint
```

Node 22.x (see `.node-version`).

## Structure

```
app/
  layout.tsx          Root shell, font variables, metadata
  page.tsx            Assembles the 7 sections + Reveal observer
  globals.css         Design tokens, type scale, reveal system, hero animations
  opengraph-image.tsx OG / Twitter card (1200x630, generated)
  apple-icon.tsx      iOS home-screen icon (generated)
  icon.svg            Favicon
  robots.ts, sitemap.ts, not-found.tsx
components/
  sections/           One file per section (Hero, WhatThisIs, Capability, ...)
  primitives/         Triangle, Wordmark, SectionFrame, Label, GradientText, Reveal
  content/            Tile copy (capability-tiles.ts)
lib/
  metadata.ts         Site-wide metadata constants
  cn.ts               className helper
```

## Updating content

- **Capability tiles:** `components/content/capability-tiles.ts` — 13 tiles, each with `title`, `accent`, and `body`.
- **Section copy:** each section component contains its own strings. Edit in place.
- **Brand tokens:** `app/globals.css` `:root` block. The gradient is LOCKED to four places: hero triangle stroke, hero EZRA wordmark, manifesto closer seal, OG image. Do not add new uses without explicit approval.

## Deploy

Railway auto-deploys on push to `main`. Nixpacks picks up `nixpacks.toml` (Node 22) and runs `npm ci` → `npm run build` → `npm start`. `output: 'standalone'` is set in `next.config.ts` but Nixpacks runs the standard `next start`.

Custom domain `ezralabs.ai` is configured in the Railway service settings. DNS is a CNAME to Railway's edge.

## Accessibility

- Colour contrast: body `#888` on `#000` meets WCAG AA. Labels use `#7a7a7a` (AA). `#666` / `#444` are not used for text.
- `prefers-reduced-motion` short-circuits every animation and reveal transition.
- Hidden `<h1>` provides the accessible site name; visible wordmark is `aria-hidden`.
- Focus ring is `2px` emerald, 3px offset, globally via `:focus-visible`.

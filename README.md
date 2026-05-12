# Mid-Atlantic Auto Works — Marketing Site

Static Astro site for [midatlanticautoworks.com](https://midatlanticautoworks.com), deployed to Vercel.

This repo replaces the website portion of the KUKUI bundle. KUKUI continues to handle CRM, SMS,
loyalty, Google Ads, LSA, call tracking, booking backend, online payments, and review management.

## How to make a change

> The expected workflow is "tell Claude what to change." If you're David, you don't need to read this section.

```bash
nvm use            # Node 22
npm install        # first time only
npm run dev        # local preview at http://localhost:4321
npm run build      # produces dist/
```

Most edits live in:

- `src/config/site.ts` — name, address, phone, hours, email, social links. **Single source of truth for NAP.**
- `src/pages/*.astro` — top-level pages
- `src/pages/services/*.astro` — service pages
- `src/pages/vehicles/*.astro` — vehicle make pages
- `src/components/*.astro` — shared components

## Brand standard

**v2.0 LOCKED — May 2026.** Source: `~/Downloads/MAAW_Brand_Standard_v2.pdf`. The brand standard is non-negotiable.

- **Colors:** `#C00000` (red), `#000000` (black), `#FFFFFF` (white), `#D9D9D9`–`#E5E7EB` (light gray). No others.
- **Retired (never use):** `#500000`, `#2C2C2C`, `#C9A84C`.
- **Type:** Orbitron 500 + 700 only. Inter 400/500/600/700. No other weights, no Arial/Helvetica/Times.
- **Logo:** official PNG/SVG only (`public/brand/`). Never recreate, recolor, or modify.

Tokens are baked into `src/styles/global.css`. Use Tailwind classes (`bg-maaw-red`, `text-maaw-black`,
`font-display`, etc.) — do not write inline hex.

## Structure

```
src/
├── assets/brand/    # logo (Astro Image-optimized)
├── components/      # Header, Footer, BookingCTA, ReviewsBlock, HoursAndDirections, LocalBusinessSchema
├── config/site.ts   # canonical NAP + facts
├── layouts/         # BaseLayout (head, schema, header, footer)
├── pages/           # routes
└── styles/          # global.css + brand tokens
public/
├── brand/           # logo PNG/JPG (also referenced by the LocalBusiness schema)
├── favicon.svg
└── robots.txt
vercel.json          # 301 redirects from old KUKUI URLs
```

## Deploy

Auto-deploys on push to `main` (Vercel project linked to this repo).
Preview deploys for every other branch and PR.

## DNS

Domain: `midatlanticautoworks.com` at GoDaddy. After this site goes live, A records swap from
KUKUI's IPs to Vercel's. The Google Search Console verification TXT
(`vWMg6gmSUnYtbeLLa_5AEnChvCs0TF9dVPZ06egqmJY`) must be preserved through the cutover.

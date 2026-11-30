# MIA Robotics — website

English marketing site for **MIA Robotics** and the **MIA R** UGV.

Copy rules from the client: the model is always "MIA R"; no dashes, hyphens or slashes in site copy.
Next.js 16 (App Router) · React 19 · TypeScript · plain CSS (design tokens in `src/styles/globals.css`).

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000  →  redirects to /en
npm run build && npm start   # production build
npm run lint                 # TypeScript check
```

Node 20.9+ is required. Fonts are self-hosted (`src/fonts`), so the build needs no network access.

## Pages and routes

| Page     | Path           |
|----------|----------------|
| Home     | `/en`          |
| Platform | `/en/platform` |
| Company  | `/en/company`  |
| Contact  | `/en/contact`  |
| Privacy  | `/en/privacy` (linked once `privacyApproved` is true) |

Hebrew was removed on 30 Nov 2026; every `/he` address redirects permanently to its `/en` twin.

`/en/contact?request=datasheet` opens the form with "Send me the datasheet" ticked.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production domain, e.g. `https://www.miarobotics.com`. Used for canonical, hreflang, sitemap, OG. If unset on Vercel, the project's production domain is used (`VERCEL_PROJECT_PRODUCTION_URL`). |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Lead storage (Upstash Redis via the Vercel Marketplace). Every request is saved with its news-updates consent (yes/no) and timestamp. |
| `LEADS_EXPORT_PASSWORD` | Turns on the CSV export (HTTP Basic auth, any username). |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) (the sending domain must be verified there). |
| `CONTACT_TO_EMAIL` | The verified MIA recipient (comma-separated for several). |
| `CONTACT_FROM_EMAIL` | Sender on the verified domain, e.g. `MIA Website <web@miarobotics.com>`. |
| `NEXT_PUBLIC_INVESTORS_EMAIL` | Verified investors address. Empty = the Investors button goes to the contact form. |

### Leads and the news-updates list

The form has an optional, unticked box "Keep me updated on MIA Robotics news". Every request is stored with
`updatesConsent` (yes/no), `updatesConsentAt` (UTC) and the exact notice the visitor saw. The team email shows
the same two fields.

- `/api/leads/export`: CSV of people who ticked the box (name, organization, email, phone, consent date).
- `/api/leads/export?all=1`: every request, with the consent column.

Both ask for the `LEADS_EXPORT_PASSWORD`. The CSV opens in Excel with Hebrew intact.

If any of the three contact variables is missing, the form shows an error ("The form isn't connected yet") and **never** a false success. The visitor gets no automatic email.

## Publication switches — `src/content/site.ts`

Content that needs client approval stays hidden until a switch is flipped:

| Switch | Effect while `false` |
|---|---|
| `privacyApproved` | The Privacy Policy page exists but is `noindex`, not in the sitemap and not linked from the footer or form. |
| `analyticsApproved` | Vercel Web Analytics is not loaded and no form events are recorded. |
| `specsApproved` | The specifications section renders **nothing**: no markup, no data in the page source. |
| `teamApproved` | The team grid is not rendered. It also needs every member to have an approved photo. |

## How to update content

- **All copy:** `src/content/en.ts`.
- **The technology film:** put Amit's file in `public/video/` and set `technologyVideo` in `src/content/site.ts`.
- **Technical specifications:** add approved rows to `src/content/specs.ts`, then set `specsApproved: true`.
- **Team:** add members (name, role, photo path in `/public/images/team/…`) to `src/content/team.ts`, then set `teamApproved: true`.
- **Full product film:** change `youtubeId` in `src/content/site.ts`.
- **Hero loop:** replace the files in `public/video/` and keep the names:
  - `hero-1280.mp4` and `hero-1280.webm` (desktop), `hero-854.mp4` (mobile)
  - poster images `public/images/hero-poster.webp` and `hero-poster-960.webp`
  - Suggested encode (10–20 s, no audio):
    `ffmpeg -i in.mp4 -an -t 16 -vf scale=1280:-2 -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart hero-1280.mp4`
- **Logo:** put the official SVG in `public/brand/` and set `logo` in `src/content/site.ts`
  (e.g. `{ light: "/brand/mia-robotics.svg", width: 160, height: 28 }`). Until then a text wordmark is shown.
- **Tilt illustration (front view):** when the client's animation is ready, put it in `public/video/` and set
  `tiltIllustration: { src: "/video/tilt-front.mp4", poster: "/images/tilt-front.webp" }` in `site.ts`.
  It replaces the schematic in both places and is scrubbed by scroll.
- **Steering circles:** robot size and turning radii (740 × 1,460 mm; 1,600 / 820 mm) are in
  `src/components/SteeringComparison.tsx` and are drawn to one shared scale.

## Architecture

```
src/
  app/[lang]/            layout + 4 pages (statically generated per locale)
  app/api/contact/       form endpoint (validation, honeypot, timing trap, rate limit, Resend delivery)
  app/sitemap.ts, robots.ts, icon.svg
  components/            Header, LanguageSwitcher, CinematicHero, ProductVideoSection,
                         AdaptiveTiltExplainer + TiltDiagram, SteeringComparison,
                         sections.tsx (Challenge, Missions, Backed, Final CTA, Platform/Company blocks),
                         DemoRequestForm, Footer, Reveal
  content/               en.ts, site.ts (switches), specs.ts, team.ts
  lib/                   i18n, SEO metadata, contact schema, scroll hooks
  styles/globals.css     tokens + all styles (logical properties for RTL)
```

Motion respects `prefers-reduced-motion`. The hero clip doesn't autoplay then, the tilt explainer shows one static frame, the steering diagram shows the full paths, and no content depends on animation.

## Deployment notes

- Built for Vercel or any Node host. The contact route runs on the server.
- The rate limiter is in-memory, which suits a single instance. On multi-instance or serverless hosting, move it to a shared store such as Upstash or Vercel KV.
- Security headers (CSP, HSTS, frame-ancestors, etc.) are set in `next.config.ts`.

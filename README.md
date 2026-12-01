# Drydock — marketing site

Single-page marketing site for **Drydock**, the React + Supabase senior engineering
service. One conversion goal: get a founder onto the free intro/discovery call (`#book`).

## The two paths

Drydock is the parent brand with two service paths. Every hero is vertically split: the
left half is hero copy, and the right half is a rail of two stacked, toggleable option
cards (`src/components/PathTabs.tsx`; state in `src/lib/servicePath.tsx`). The rail
renders inside each hero.

The landing page has **two states**, driven by `servicePath` (`'refit' | 'build'`):

- **Refit** (Path 01, the default first view) — audit, security, and the last 20% of an
  existing AI-built app. `Hero` (the scan-panel hero), then `Problem`, `Emergency`,
  `WhatWeDo`, `SampleReport`, `WhyDrydock`, `SocialProof`, `Pricing`, `HowItWorks`, `FAQ`.
- **Shipyard** (Path 02) — ground-up builds from an idea. Sections live in
  `src/components/shipyard/`: `BuildHero` (the build-slip hero), `BuildProblem`,
  `BuildScope`, `BuildProcess`, `BuildPricing`, `BuildFAQ`. (The dir is named
  `shipyard/`, not `build/`, because the root `.gitignore` ignores any `build/` dir.)

Shipyard is selected when the visitor deep-links into a Shipyard-only section
(`#build-scope`, …) or already chose it this session; otherwise the page opens on Refit.

The header, booking section (`FinalCTA`, `BookingEmbed` and `LeadForm` adapt their copy per
path), and footer are shared by both states. The header nav anchors follow the selected path.
Shared section ids (`#pricing`, `#how`, `#faq`, `#book`) exist on both panels; ids unique to
one panel (`#report`, `#build-scope`, …) pick that path on deep links.

Stack: **Vite + React + TypeScript + Tailwind CSS**. Deploys to **Vercel** as a static site.

---

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

Other scripts:

- `npm run build` — typecheck + production bundle to `dist/`
- `npm run preview` — serve the production build locally
- `npm run typecheck` — `tsc --noEmit`

---

## The booking flow (no automatic payments)

The site does not charge for anything. Every "book" CTA drops the visitor onto the inline
**Google Calendar appointment-scheduling** embed (`#book`). After the free 20-min intro call, you
decide together whether the audit is a fit — if so, you send a $750 invoice manually. This is reflected in copy across the
hero, header, sample-report footer, pricing, How-it-works, FAQ, and final CTA.

## Wire up the integrations

All endpoints live in [`src/constants.ts`](src/constants.ts):

| Constant                | What it does                                                                          | Currently                              |
| ----------------------- | ------------------------------------------------------------------------------------- | -------------------------------------- |
| `BOOKING_URL`           | Google Calendar appointment schedule embedded in the booking section                  | Google Calendar schedule link          |
| `LEAD_FORM_ENDPOINT`    | POST target for the lead form                                                         | Formspree `xbdeyrzk`                   |
| `TRIAGE_FORM_ENDPOINT`  | POST target for the emergency triage form                                             | Formspree `xjgdrbaa`                   |
| `SAMPLE_REPORT_URL`     | Sample audit report PDF (link in hero/footer)                                         | Drop the file in `public/`             |
| `CONTACT_EMAIL`         | Single email all comms route to                                                       | `hello@drydock.digital`                |
| `EMERGENCY_EMAIL`       | Alias of `CONTACT_EMAIL` — kept separate so you can split the inbox later             | same as `CONTACT_EMAIL`                |
| `BOOK_HREF`             | In-page anchor every "book" CTA uses (drops the visitor on the booking embed)         | `#book`                                |
| `TRIAGE_FROM_PRICE`     | Published starting price for emergency triage (strip + `/triage`)                     | `$1,500`                               |
| `X_URL` / `REDDIT_URL`  | Social profiles linked from the footer                                                | `@DryDockDigital` / `u/DryDockDigital` |
| `FOUNDER_PHOTO_URL`     | Founder photo in the Why Drydock section (initials avatar while empty)                | `/aaron-gopp.jpg`                      |

### Booking (Google Calendar)

The booking section embeds a Google Calendar appointment schedule as a plain iframe (no script,
no npm dep). Paste the schedule's full link into `BOOKING_URL`. While it still contains a
`YOUR-` placeholder, an inline note is shown instead of the embed. The section's copy switches
between the Refit intro call and the Shipyard discovery call with the selected path.

### Forms (mailto fallback by default)

The lead form and the emergency triage form both go through
[`src/lib/submitForm.ts`](src/lib/submitForm.ts). If `LEAD_FORM_ENDPOINT` is still the
placeholder, submission opens the user's email client with a pre-filled message to
`CONTACT_EMAIL` — so every form on the site reaches `hello@drydock.digital` with **zero**
backend setup.

To switch to a real HTTP endpoint:

1. Create a form (Formspree, Basin, Web3Forms, etc.) configured to deliver to `hello@drydock.digital`.
2. Replace `LEAD_FORM_ENDPOINT` with the endpoint URL.
3. The submit helper auto-detects the change and switches from mailto to a JSON POST.

---

## Deploy to Vercel

This is a plain Vite SPA — Vercel detects it automatically.

1. Push to GitHub.
2. **Import Project** in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. No env vars required for v1 (integration endpoints are public constants).
5. Add `drydock.digital` as the production domain.

A `vercel.json` is included with long-cache headers for static assets and the SPA rewrites for `/blog`, `/blog/:slug`, and `/triage`. A new client-side route needs its own rewrite there (and an entry in `public/sitemap.xml`), or it 404s in production.

---

## Project layout

```
.
├── index.html               # SEO/OG tags, Google Fonts
├── public/
│   └── favicon.svg          # Brand mark on navy tile
├── src/
│   ├── main.tsx             # Entry point
│   ├── App.tsx              # Section order lives here
│   ├── index.css            # Tailwind + .btn-primary / .card / .eyebrow / .waterline
│   ├── constants.ts         # Booking URL / form endpoints / emails / prices / socials
│   ├── lib/
│   │   └── submitForm.ts    # POST to endpoint OR mailto fallback to CONTACT_EMAIL
│   ├── hooks/
│   │   ├── usePageInteractions.ts  # html.anim, scroll progress, reveal-on-scroll, triage route
│   │   └── useGaugeAndCounter.ts   # animated SVG gauge + count-up helpers
│   └── components/
│       ├── SiteHeader.tsx
│       ├── Logo.tsx         # Mark SVG, recolored via CSS for header/footer/triage
│       ├── Hero.tsx         # Centered hero + dark scan panel + waterline wave
│       ├── Problem.tsx      # Stat banner (45%) + 4 hairline-grid cards
│       ├── Emergency.tsx    # Amber strip — opens the triage view
│       ├── WhatWeDo.tsx     # Numbered process flow (01/02/03)
│       ├── SampleReport.tsx # Centerpiece — gauge, before/after, filters, expandable findings
│       ├── WhyDrydock.tsx   # 2-column editorial (sticky intro + hairline list)
│       ├── SocialProof.tsx  # Honest placeholder; fill in real testimonials
│       ├── Pricing.tsx
│       ├── HowItWorks.tsx
│       ├── FAQ.tsx
│       ├── FinalCTA.tsx     # Headline + booking embed + lead form
│       ├── BookingEmbed.tsx # Google Calendar appointment-schedule iframe
│       ├── LeadForm.tsx
│       ├── Triage.tsx       # Dedicated /#triage view
│       └── Footer.tsx
├── tailwind.config.js       # Brand tokens (navy/teal/cyan/fog/severity colors)
└── vercel.json
```

## Brand tokens

The design system is **CSS-variable-driven** (see `:root` in [`src/index.css`](src/index.css)).
Linen is the locked palette; to reskin, change the tokens once and the whole site follows.

- Surface: `--bg` `#F6F0E7` (warm cream) · `--bg-2` `#FCF8F1` · `--panel` `#FFFFFF`
- Ink: `--ink` `#2C241B` · `--ink-2` `#5E5345` · `--ink-3` `#978872`
- Accent (clay): `--teal` `#BC6038` · `--cyan` `#CE744A`
- Severity (audit report): `--hazard` `#F2727F` · `--buoy` `#F2A33C` · `--caution` `#F4CE5E` · `--sea` `#3CC98A`
- Fonts: `--display` and `--sans` = Geist · `--mono` = Geist Mono

The hero code panel and the triage view scope their own dark token set (`.scanpanel, .triage`)
so they read as elegant insets against the warm Linen page.

## Extending toward `/blog`

Routing is intentionally not installed (one-page site). When you're ready for `/blog`, add
`react-router-dom`, lift the current single page to a `<Home>` route, and add a `<Blog>` route
that reads MDX or markdown files from `src/content/`.

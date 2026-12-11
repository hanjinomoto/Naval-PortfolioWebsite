# Implementation Plan (orchestrator)

Inputs: `docs/design-spec.md` (UI/UX Designer), `src/content/portfolio.ts` + `docs/content-review.md` (CV Specialist).

## Stack (subset of the SmartFlow NLEX stack)
Next.js 15 App Router, static export (`output: "export"`) · React 19 · TypeScript (strict) · Tailwind CSS 4 (`@theme` tokens) · lucide-react · next/font/google.
Not used (no need in a static CV site): Electron, Express, PostgreSQL/PostGIS, Supabase, Mapbox, ECharts/Recharts, three.js.

## Resolved decisions
- Publication name: **The Naval Chronicle**; tagline per spec. No trademarked names/crests.
- Masthead decorations needing owner sign-off ("Now Seeking Internships" box, joke price label, founding year) are **omitted**. Masthead meta strip shows: edition label, a static date label ("Edition of [year] — Manila"), section count.
- `<h1>` = front-page headline with owner name.
- Achievements section = "With Honors" (SHS) + Trainings & Seminars as clippings (CV has no awards section). Section title: "Achievements & Seminars".
- Contact: primary `mailto:` links; form validates then opens the mail client (no backend), with visible notice.
- CV download button kept (file exists), but address/phone exposure is reported to the owner.
- `needsConfirmation` notes are NOT shown on the public page; placeholders for missing values (e.g. Production Assistant date) render as a discreet `[CONFIRM DATE]`.
- Null LinkedIn/GitHub are hidden.

## Component hierarchy
`app/layout.tsx` (fonts, metadata) → `app/page.tsx` composes:
SkipLink · Masthead · SiteNav (sticky, mobile menu, client) · FrontPage · About · Education · Skills · Experience · Organizations · Projects (ProjectFeature, client expand) · Achievements · Contact (ContactForm, client) · Footer.
Shared primitives in `src/components/ui/`: SectionHeader, Kicker, Rule/Ornament, Emblem (SVG), Seal, FramedPhoto, Reveal (client, IntersectionObserver, reduced-motion aware).

## File ownership
- Frontend Developer: `src/app/**`, `src/components/**`, `public/favicon.svg`.
- CV Specialist (done): `src/content/portfolio.ts` — read-only for others.
- Reviewers: scoped edits only, assigned by orchestrator, sequentially (no parallel edits).

## Order
1. Frontend build → 2. Responsive/a11y review + fixes → 3. QA review + fixes → 4. orchestrator verification (lint, typecheck, build, browser check).

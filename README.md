# Tama Andrea — Personal Technology Platform

Personal website, technology notes, and project experiments by Tama Andrea.

The site is designed as a flexible personal technology platform—not a service studio or a client-work portfolio. Its editorial focus can evolve across computing, Linux, AI, networking, telecommunications, software, and the broader digital world.

## Brand direction

- Brand: **Tama Andrea**
- Positioning: Personal Technology & Digital Exploration
- Language: Indonesian with familiar English technical terms
- Visual system: Oceanic Digital Identity × Neo-brutalist editorial design
- Official logo: `/assets/images/brand/logo-tamaandreastudio.jpg`
- Brand palette: Logo Ocean Blue, Deep Ocean, Teal, Coral, Sun Gold, Soft Lavender, Deep Ink, and Mist Paper
- Main areas: About, Explore, Notes, Experiments, Connect

## Architecture

- Public frontend: semantic HTML, CSS, and vanilla JavaScript.
- Hosting/API: Vercel static hosting and Vercel Functions (current deployment).
- Content database: Supabase PostgreSQL.
- Admin authentication: Supabase Auth + server-verified one-time Telegram OTP.
- Media: Supabase Storage with signed uploads; image files are converted to WebP in the browser.
- Content model: `site_config` for the profile, `studio_news` for Notes & Articles, `studio_portfolio` for Experiments, `studio_achievements` for milestones, and `studio_media_assets` for media metadata.
- Future hosting target: Firebase Hosting, after route and function compatibility is planned and tested.

The existing `studio_*` table names are retained for backward compatibility; public-facing labels and content semantics are personal-brand oriented.

## Motion and interaction

The static site uses progressive enhancement:

- **GSAP 3.15.1 + ScrollTrigger** for word-by-word heading reveals and scroll-triggered entrance effects.
- **Motion 15.0.2 (JavaScript API)** for card reveal and small hover interactions. This is the framework-independent JS API, not Motion for React.
- **Lenis 1.3.30** for optional smooth scrolling, synchronized to the GSAP ticker when both are available.
- Reduced-motion preferences disable non-essential animation. The site remains readable and usable if any animation library fails to load.

All libraries are loaded as pinned browser dependencies in the current static frontend. Avoid loading duplicate animation engines for the same element.

## Repository structure

- `index.html` — single-page personal site.
- `admin.html` — private CMS workspace (served at `/admin`).
- `css/personal-tech.css` — public neo-brutalist design system.
- `css/personal-note.css` — dynamic article typography.
- `css/personal-admin.css` — admin workspace overrides.
- `js/personal-tech.js` — public content loading and motion enhancement.
- `js/admin.js` — existing CMS and admin interactions, adapted for personal content.
- `api/` — Vercel Functions for public catalog, admin operations, and article pages.
- `supabase/migrations/` — database migrations.
- `docs/` — setup, publishing, design, and operations guides.

## Content workflow

1. Open `/admin`.
2. Sign in with the approved Supabase Auth user.
3. Complete the Telegram OTP challenge.
4. Update the Profile & Homepage tab for hero, about, tagline, and social links.
5. Upload images through Media Library. Choose public visibility only for content intended for the website.
6. Create an Experiment in the Experiments tab. Add project URL, repository URL, and comma-separated technology tags when applicable.
7. Write a Note or article in Notes & Articles, then publish it. A cover image is optional.
8. Check the homepage and article URL after publishing.

Detailed steps: `docs/PERSONAL_TECH_ADMIN_GUIDE.md`.\nBrand and visual system: `docs/BRAND_GUIDELINES.md` and `docs/DESIGN_AND_MOTION_GUIDE.md`.

## Supabase setup and data model

The existing Supabase project is retained. The personal-site migration adds three fields to `public.studio_portfolio`:

- `project_url` — optional HTTPS project/demo URL.
- `repository_url` — optional HTTPS source repository.
- `stack` — list of technology tags.

The migration is `20261213090000_add_personal_technology_project_metadata.sql`. It is additive and does not drop tables, auth users, audit logs, or storage buckets.

The `site_config.config` JSONB object stores profile fields including `brandVersion`, `studioName`, `tagline`, `heroTitleStart`, `heroTitleAccent`, `heroDescription`, `aboutTitle`, `aboutDescription`, `footerDescription`, `tiktokUrl`, `instagramUrl`, and `githubUrl`.

See `docs/SUPABASE_SETUP.md` and `docs/ENVIRONMENT_VARIABLES.md` for existing deployment contracts. Never place service-role/secret keys or Telegram bot tokens in browser code or Git.

## Security notes

- The admin workspace is excluded from indexing.
- Admin API routes require authentication and Telegram OTP verification.
- Supabase service credentials remain server-side.
- Media upload uses short-lived signed upload permissions.
- Public files belong in the public media bucket; private items must stay in private storage.
- Do not upload identity documents, private contact data, or certificates with unredacted personal identifiers to the public bucket.
- Article and CMS text is escaped before rendering; only HTTPS URLs are accepted for external project links.
- Preserve audit logs and authentication configuration when retiring old content.

## Local checks

The public site is plain static HTML/CSS/JS and does not require a React build step. Run available repository checks before merging:

```bash
node --check js/site.js
node --check js/admin.js
node --check js/personal-tech.js
node --check api/catalog.js
node --check api/admin.js
node --check api/news-page.js
node --test tests/environment-contract.test.js
python tests/frontend_integrity.py
```

Some older checks may still assert the previous studio pages. Update those tests to test the personal brand routes and content contract instead of simply deleting test coverage.

## Deployment policy

- Work on feature branches and verify a Vercel Preview deployment first.
- Do not promote an untested preview to production.
- Before the production cutover, old public services, portfolio entries, FAQs, and studio news should be hidden/archived reversibly; preserve admin identity, authentication, storage policies, and audit history.
- Current Vercel domain: `tamaandrea.vercel.app`.
- A future Firebase migration must account for API Functions, dynamic article routing, and admin endpoints; static hosting alone is not a drop-in replacement.

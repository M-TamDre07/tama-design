# Tama Andrea — Personal Technology Platform

Personal website, technology notes, and project experiments by Tama Andrea.

> **Proprietary project. All rights reserved.** Public access to this repository does not grant permission to reuse its source code, visual system, original copy, or original assets. Read LICENSE and THIRD_PARTY_NOTICES.md.

## Brand direction

- **Brand:** Tama Andrea
- **Positioning:** Personal Technology & Digital Exploration
- **Visual system:** Oceanic Digital Identity × Neo-brutalist editorial design
- **Main areas:** About, Explore, Notes, Experiments, Connect

## Architecture

- **Frontend:** static HTML, CSS, and vanilla JavaScript.
- **Hosting and delivery:** Vercel static hosting/CDN.
- **Server-side API:** on-demand Vercel Node.js Functions, using Node.js 22.x.
- **Database:** Supabase PostgreSQL.
- **Admin authentication:** existing Supabase Auth email/password plus server-verified Telegram OTP.
- **Media:** Supabase Storage with signed upload permissions; public and private media visibility are handled separately.

The database project is hosted in Tokyo (ap-northeast-1). Vercel Functions are configured for Tokyo (hnd1) so server-side requests do not need to cross from the default US region to the database. The public site remains statically delivered through Vercel CDN.

There is no always-on application server in this architecture. API compute is invoked when a request reaches a Vercel Function. The project does not set a custom CPU performance tier, memory override, or longer function-duration override; it retains the provider default compute settings.

See docs/COMPUTE_AND_PERFORMANCE.md for the runtime map, cache policy, and operational boundaries.

## Runtime dependencies

- **GSAP 3.15.1 + ScrollTrigger** for heading reveals and scroll-triggered effects.
- **Lenis 1.3.30** for optional smooth scrolling.
- **DM Mono** and **Space Grotesk** are loaded from Google Fonts.
- **Supabase JS 2.118.0** is loaded by the private admin workspace.

The page respects reduced-motion preferences and remains readable when optional animation libraries fail to load. Full license details and upstream links are in THIRD_PARTY_NOTICES.md.

## Repository structure

- index.html — public personal website.
- css/ — public, article, and admin stylesheets.
- js/personal-tech.js — public content and interaction logic.
- js/admin.js — admin workspace controller.
- api/ — public catalog, admin operations, private workspace delivery, and article endpoints.
- supabase/migrations/ — versioned database migrations.
- docs/ — setup, operations, design, and maintenance guides.
- tests/ — frontend, environment, media, and license/compute integrity checks.

## Admin access

The legacy public paths /admin and /admin.html redirect to the homepage. The private workspace is served only through the configured secret route key. The ADMIN_ROUTE_KEY value must remain a sensitive server-side Vercel environment variable; never commit it, paste it into source files, or publish the private URL.

The existing admin accounts, passwords, Supabase Auth configuration, and Telegram OTP flow are preserved. Do not recreate admin accounts as part of routine maintenance.

Operational instructions: docs/PERSONAL_TECH_ADMIN_GUIDE.md and docs/OPERATIONS.md.

## Data and security

- Privileged Supabase credentials and Telegram bot tokens stay server-side.
- Browser roles do not receive direct access to protected operational tables.
- Public API responses are limited to published/public content; private admin and write endpoints must not be cached.
- User-submitted text and URLs are validated before rendering or persistence.
- Preserve audit logs, admin identity, authentication configuration, and customer records during maintenance.
- Apply schema changes through versioned, additive migrations. Do not run destructive migrations without a verified backup and rollback plan.

## Local checks

The repository does not need a React build step. The current integrity workflow runs JavaScript syntax checks, Node tests, frontend integrity checks, migration/configuration checks, admin security checks, and secret-pattern scans.

Useful local checks:

```bash
node --check js/personal-tech.js
node --check js/admin.js
node --check api/catalog.js
node --check api/admin.js
node --check api/admin-otp.js
node --test tests/environment-contract.test.js tests/news-seo-contract.test.js tests/media-cms-contract.test.js tests/license-compute-integrity.test.js
python tests/frontend_integrity.py
```

## Deployment policy

- Develop on a feature/chore branch and inspect the Vercel Preview build.
- Require GitHub Actions checks to pass before merging to main.
- Verify the resulting production deployment and critical public routes.
- Do not run live customer orders or financial transactions as a smoke test.
- Do not change credentials, authentication settings, database records, or paid compute settings without a specific need and explicit approval.

Current public domain: https://tamaandrea.vercel.app.

# Tama Andrea — Maintenance & Architecture

## Runtime architecture

- Public frontend: static HTML, CSS, and JavaScript delivered through the Vercel CDN.
- Server-side API: on-demand Vercel Node.js Functions under api/, running on Node.js 22.x.
- Operational database: Supabase PostgreSQL project tama-design, region ap-northeast-1 (Tokyo).
- Function region: Vercel hnd1 (Tokyo), configured to keep function-to-database traffic in the same region.
- Authentication: existing Supabase Auth email/password login followed by server-verified Telegram OTP.
- Notifications: Telegram bot; Formspree is a secondary copy for website messages only.
- Public order creation: the server calls the controlled create_public_order(jsonb) Postgres function; the database creates the customer, order, receipt, and audit event in one transaction.
- The static site does not access protected operational tables directly. Browser code uses public API endpoints; privileged queries use server-side Supabase secret credentials only.

## Compute and caching policy

1. The site is static-first. It does not keep a dedicated application server or a process running continuously.
2. Vercel Functions run on demand. Their default compute settings are retained; this project does not request a higher CPU tier, custom memory allocation, or extended execution duration.
3. A single function region is selected because the Supabase database is in Tokyo. The current plan supports one Function region; do not add multi-region settings unless the plan and budget are deliberately changed.
4. Static assets use finite cache lifetimes because asset names are not content-hashed. CSS and JavaScript use a shorter browser cache lifetime so updates are not trapped behind long-lived immutable caching.
5. The public catalog already uses short-lived browser/CDN caching. Keep authenticated, administrative, write, and customer-specific API responses uncached.
6. Measure actual function duration, errors, and database latency before proposing any paid compute upgrade. Do not assume that higher CPU or memory is needed just because the site is dynamic.

Detailed settings and verified cache values are documented in docs/COMPUTE_AND_PERFORMANCE.md.

## Maintenance principles

1. Preserve existing public routes and customer data flows unless a change is explicitly intended.
2. Add new schema through versioned SQL migrations and apply the same SQL to the project before deploying code that depends on it.
3. Keep migration filenames synchronized with the version numbers recorded by Supabase migration history.
4. Apply RLS to every table reachable through the Data API; revoke browser-role access and grant only the minimum server role privileges needed by Vercel functions.
5. Never put Supabase secret keys, Telegram bot tokens, admin UUID allowlists, private route keys, or customer records in browser bundles or Git.
6. Validate every public write server-side, rate-limit it, and log an audit trail for privileged operations.
7. Treat payment destination details as public content once a method is activated. Do not store PINs, OTPs, passwords, or private recovery data in payment CMS fields.
8. Use archive/soft-delete for operational records; do not hard-delete orders, receipts, or customer records through routine admin workflows.
9. Maintain backward-compatible API responses when public pages depend on them.
10. Never claim a real payment, notification, or booking has completed until the corresponding provider/database response confirms it.

## Database ownership map

| Area | Tables |
|---|---|
| Orders & CRM | orders, customers, order_events, service_notes |
| Billing | transactions, receipts |
| Availability | service_availability, service_queue, service_visits |
| Public content | site_config, studio_services, studio_portfolio, studio_faq, studio_payment_methods, studio_reviews |
| Website inbox | website_messages, notifications |
| Security & diagnostics | admin_otp_challenges, admin_otp_sessions, audit_logs, error_logs, rate_limit_buckets, request_index |

## Production checks

Before and after deploying:

- Verify GitHub Actions and production deployment status.
- Check public routes and read-only catalog endpoints.
- Verify admin login, Telegram OTP, role allowlist, private route, dashboard data loading, and audit writes.
- Verify order tracking and owner verification without exposing private customer fields.
- Submit a test order or transaction only in a designated test flow with explicit approval.
- Check Supabase Security Advisor and API logs.
- Do not perform destructive data migrations without a tested rollback plan and a verified backup.

## Public-site and admin routing

The public homepage is index.html. The former public paths /admin and /admin.html redirect to the homepage. The CMS is available only from the private server-side route derived from ADMIN_ROUTE_KEY; never add the secret value to the repository or public documentation.

Temporary maintenance must be enabled through an explicit deployment change and removed after the maintenance window; do not leave stale migration messaging in public pages.

## Licensing

The website source and original visual/content materials are proprietary and all rights are reserved. Third-party components remain subject to their upstream licenses. See the repository LICENSE and THIRD_PARTY_NOTICES.md.

## Separate projects

TA-Assess and Linux Software Lab are independent projects. Do not mix their Supabase projects, environment variables, data, or deployments with tama-design.

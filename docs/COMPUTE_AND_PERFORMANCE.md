# Compute and Performance — Tama Andrea

Last reviewed: 22 December 2026.

## Runtime map

```text
Visitor
  ├─ static HTML / CSS / JS / images ──> Vercel CDN
  └─ API request ──> Vercel Node.js Function (hnd1 / Tokyo)
                         ├─> Supabase Auth / Postgres / Storage (ap-northeast-1 / Tokyo)
                         └─> Telegram API for admin OTP notifications
```

The public interface is static-first. The repository does not run a continuously active application server, VM, or dedicated container. Vercel Functions are request-driven and are invoked only when their endpoints are requested.

## Region placement

- Supabase project region: ap-northeast-1 (Tokyo), verified from the connected Supabase project.
- Vercel Functions region: hnd1 (Tokyo), explicitly configured in vercel.json.
- This places the function-to-database connection in the same named region. It is a topology optimization, not a measured latency guarantee.
- Vercel documents hnd1 as Tokyo and states that Hobby projects support one Function region. See https://vercel.com/docs/functions/configuring-functions/region.

If the Supabase database is moved, re-evaluate the Vercel Function region before changing it. Keep one region on the current plan; do not add multi-region routing without checking plan limits and cost.

## Compute allocation

- Runtime: Node.js 22.x.
- CPU tier: no custom performance tier is configured.
- Memory: no per-function memory override is configured.
- Maximum duration: no custom duration override is configured.
- Fluid Compute or any paid compute upgrade: not enabled as part of this maintenance.

The project therefore continues to use the provider default compute allocation. This maintenance does not request more CPU, memory, function execution time, or a higher Vercel plan. Provider quotas and billing continue to follow the account active Vercel plan.

## Cache policy

| Resource | Current policy | Reason |
|---|---|---|
| /assets/* | Browser max-age 1 day; stale-while-revalidate 7 days | Asset filenames are not content-hashed, so avoid a one-year immutable browser cache. |
| /css/* and /js/* | Browser max-age 5 minutes; CDN s-maxage 1 hour; stale-while-revalidate 1 day | Allow frontend fixes to appear promptly while retaining CDN caching. |
| GET /api/catalog | Browser max-age 15 seconds; CDN s-maxage 60 seconds; stale-while-revalidate 180 seconds | Public catalog data is cacheable for a short interval. |
| GET /api/news-sitemap | CDN s-maxage 300 seconds; stale-while-revalidate 600 seconds | Sitemap updates do not need to force a database query on every request. |
| Admin, authentication, writes, and private API routes | no-store | Prevent authenticated or personalized responses from being reused by shared caches. |

Do not extend caching on personal, account, order, payment, OTP, or admin responses. If catalog data is updated in the CMS, a brief cache delay of up to the configured short interval is expected.

## Operational signals

The current review found:

- Latest production deployment state: READY.
- Vercel grouped runtime error scan for the preceding 7 days: no runtime error clusters returned.
- A 24-hour individual runtime-log request was rejected by the Hobby log-retention limit. This is a retention limitation, not proof that no requests or errors occurred.
- No CPU, memory, p95 latency, or database query benchmark was available in the inspected account data.

A future capacity decision should be based on measured request volume, function duration, error rate, database latency, and storage/bandwidth usage. Do not raise compute resources based only on the fact that the site has API endpoints.

# Cross-site ecosystem API

Tama Andrea and LISO LAB remain separate products and keep separate source-of-truth workflows.

## Data ownership

- Tama Andrea's public maintainer profile and selected recognition records live in `public.ecosystem_profile` and `public.ecosystem_recognitions` on the Tama Supabase project.
- LISO LAB's software metadata stays owned by GitHub `public/data/software.json`; GitHub Actions mirrors it into `public.software_catalog` on the LISO Supabase project.
- The Tama serverless endpoint `/api/ecosystem` is a read-only federator. It queries only the public LISO catalogue with the public publishable key and only rows marked `published = true`.
- If the LISO database is unavailable, the API falls back to LISO's same-origin public `/data/software.json` document.
- LISO's homepage reads `/api/ecosystem?view=profile` from Tama. CORS is limited to `https://linux-software-lab.vercel.app`.

## API

- `GET /api/ecosystem?view=profile`: public profile and published recognitions.
- `GET /api/ecosystem?view=projects`: published software records from LISO.
- `GET /api/ecosystem?view=overview`: both datasets; used by the Tama homepage.

This is federation, not shared database credentials. No LISO writes are made by Tama; no Tama writes are made by LISO; admin sessions, customer/order records, and CMS write operations are not exposed through this endpoint. Supabase secret/service-role keys remain server-side in their owning project.

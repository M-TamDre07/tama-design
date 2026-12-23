-- Public maintainer profile and selected recognition records for the cross-site ecosystem.
-- Published profile data is read-only for anonymous visitors; private admin/service records remain separate.

create table if not exists public.ecosystem_profile (
  profile_key text primary key default 'primary',
  display_name text not null,
  brand_name text not null,
  headline text not null,
  bio text not null,
  website_url text not null,
  brand_logo_url text not null default '',
  github_url text not null default '',
  instagram_url text not null default '',
  tiktok_url text not null default '',
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.ecosystem_recognitions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  category text not null default '',
  level text not null default '',
  description text not null default '',
  achievement_year smallint not null check (achievement_year between 1900 and 2100),
  evidence_url text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.ecosystem_profile enable row level security;
alter table public.ecosystem_recognitions enable row level security;

revoke all on table public.ecosystem_profile from public, anon, authenticated;
revoke all on table public.ecosystem_recognitions from public, anon, authenticated;

grant select on table public.ecosystem_profile to anon;
grant select on table public.ecosystem_recognitions to anon;

drop policy if exists ecosystem_profile_public_read on public.ecosystem_profile;
create policy ecosystem_profile_public_read
  on public.ecosystem_profile
  for select
  to anon
  using (is_public is true);

drop policy if exists ecosystem_recognitions_public_read on public.ecosystem_recognitions;
create policy ecosystem_recognitions_public_read
  on public.ecosystem_recognitions
  for select
  to anon
  using (status = 'published');

insert into public.ecosystem_profile (
  profile_key, display_name, brand_name, headline, bio, website_url,
  brand_logo_url, github_url, instagram_url, tiktok_url, is_public
)
values (
  'primary',
  'Muhammad Andreatama',
  'Tama Andrea',
  'Personal technology · Computing · Creative systems',
  'Saya mengeksplorasi komputer, Linux, jaringan, AI, dan desain—serta membangun dan mendokumentasikan proyek digital secara terbuka.',
  'https://tamaandrea.vercel.app/',
  'https://tamaandrea.vercel.app/assets/images/brand/logo-tamaandreastudio.jpg',
  'https://github.com/M-TamDre07',
  'https://www.instagram.com/tamaandrea.id/',
  'https://www.tiktok.com/@TamaAndrea01',
  true
)
on conflict (profile_key) do update set
  display_name = excluded.display_name,
  brand_name = excluded.brand_name,
  headline = excluded.headline,
  bio = excluded.bio,
  website_url = excluded.website_url,
  brand_logo_url = excluded.brand_logo_url,
  github_url = excluded.github_url,
  instagram_url = excluded.instagram_url,
  tiktok_url = excluded.tiktok_url,
  is_public = excluded.is_public,
  updated_at = now();

insert into public.ecosystem_recognitions (
  title, issuer, category, level, description, achievement_year,
  evidence_url, status, is_featured, sort_order
)
select
  'Juara 3 — Desain Poster Islami',
  'APPM XVIII · FOSAR Lampung Selatan',
  'Desain / Seni Rupa',
  'Kabupaten',
  'Penghargaan kompetisi desain poster Islami tingkat kabupaten.',
  2025,
  '',
  'published',
  true,
  10
where not exists (
  select 1 from public.ecosystem_recognitions
  where title = 'Juara 3 — Desain Poster Islami'
    and issuer = 'APPM XVIII · FOSAR Lampung Selatan'
);

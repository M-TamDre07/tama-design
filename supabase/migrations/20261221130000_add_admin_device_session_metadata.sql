alter table public.admin_otp_sessions
  add column if not exists device_label text not null default 'Perangkat tidak dikenali',
  add column if not exists browser text not null default 'Unknown',
  add column if not exists operating_system text not null default 'Unknown',
  add column if not exists ip_hash text not null default '',
  add column if not exists last_seen_at timestamptz not null default now();

create index if not exists admin_otp_sessions_user_created_idx
  on public.admin_otp_sessions (user_id, created_at desc);

comment on column public.admin_otp_sessions.device_label is
  'Coarse browser-derived device category; no hardware fingerprint is collected.';
comment on column public.admin_otp_sessions.browser is
  'Browser family parsed from the login request User-Agent.';
comment on column public.admin_otp_sessions.operating_system is
  'Operating system family parsed from the login request User-Agent.';
comment on column public.admin_otp_sessions.ip_hash is
  'HMAC-SHA256 of the request IP using the server secret; raw IP is not retained.';
comment on column public.admin_otp_sessions.last_seen_at is
  'Last successful login verification time; no continuous device tracking.';

alter table public.studio_portfolio
  add column if not exists project_url text not null default '',
  add column if not exists repository_url text not null default '',
  add column if not exists stack text[] not null default '{}';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'studio_portfolio_project_url_https'
      and conrelid = 'public.studio_portfolio'::regclass
  ) then
    alter table public.studio_portfolio
      add constraint studio_portfolio_project_url_https
      check (project_url = '' or project_url ~ '^https://');
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'studio_portfolio_repository_url_https'
      and conrelid = 'public.studio_portfolio'::regclass
  ) then
    alter table public.studio_portfolio
      add constraint studio_portfolio_repository_url_https
      check (repository_url = '' or repository_url ~ '^https://');
  end if;
end $$;

comment on column public.studio_portfolio.project_url is
  'Optional HTTPS link to a personal project demo or live application.';
comment on column public.studio_portfolio.repository_url is
  'Optional HTTPS link to a public source code repository.';
comment on column public.studio_portfolio.stack is
  'Technology tags used by a project, displayed on the personal experiments section.';

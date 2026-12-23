-- Server-side idle timeout for the private admin workspace.
-- The existing 12-hour absolute OTP-session lifetime remains unchanged.
create or replace function public.admin_is_session_authorized(
  p_user_id uuid,
  p_auth_session_id uuid,
  p_auth_session_hash text
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_session_row_id uuid;
  v_now timestamptz := statement_timestamp();
begin
  if p_user_id is null
     or p_auth_session_id is null
     or p_auth_session_hash !~ '^[0-9a-f]{64}$' then
    return false;
  end if;

  if not exists (
    select 1
    from auth.sessions s
    where s.id = p_auth_session_id
      and s.user_id = p_user_id
  ) then
    update public.admin_otp_sessions
       set revoked_at = v_now
     where user_id = p_user_id
       and auth_session_hash = p_auth_session_hash
       and revoked_at is null;
    return false;
  end if;

  update public.admin_otp_sessions o
     set last_seen_at = v_now
   where o.user_id = p_user_id
     and o.auth_session_hash = p_auth_session_hash
     and o.revoked_at is null
     and o.expires_at > v_now
     and coalesce(o.last_seen_at, o.created_at) > v_now - interval '15 minutes'
  returning o.id into v_session_row_id;

  if v_session_row_id is not null then
    return true;
  end if;

  update public.admin_otp_sessions
     set revoked_at = v_now
   where user_id = p_user_id
     and auth_session_hash = p_auth_session_hash
     and revoked_at is null;

  return false;
end;
$$;

revoke all on function public.admin_is_session_authorized(uuid, uuid, text)
  from public, anon, authenticated;
grant execute on function public.admin_is_session_authorized(uuid, uuid, text)
  to service_role;

comment on function public.admin_is_session_authorized(uuid, uuid, text) is
  'Server-only admin session gate. Requires a live Supabase auth.sessions row, a non-revoked OTP session, a 15-minute idle timeout, and a 12-hour absolute OTP session expiry. Successful checks update last_seen_at atomically.';

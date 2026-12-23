'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('private admin pins the Supabase browser SDK with SRI', () => {
  const html = read('api/private-workspace/workspace.html');
  assert.match(html, /@supabase\/supabase-js@2\.118\.0\/dist\/umd\/supabase\.js/);
  assert.match(html, /integrity="sha384-TcHRA3zBbn\+Lexh5n\+Oil4guNPOS3rjNDpGRAN46u\/s\/mB2IZ50ceC6TYDU2yvgK"/);
  assert.match(html, /crossorigin="anonymous"/);
});

test('admin browser auth uses tab-scoped storage and disables URL token detection', () => {
  const js = read('js/admin.js');
  assert.match(js, /storage:window\.sessionStorage/);
  assert.match(js, /storageKey:'tama-admin-session-v1'/);
  assert.match(js, /detectSessionInUrl:false/);
  assert.doesNotMatch(js, /detectSessionInUrl:true/);
});

test('admin API has a server-enforced idle timeout and absolute expiry', () => {
  const migration = read('supabase/migrations/20261223035916_admin_idle_session_timeout.sql').toLowerCase();
  assert.match(migration, /admin_is_session_authorized/);
  assert.match(migration, /interval '15 minutes'/);
  assert.match(migration, /last_seen_at/);
  assert.match(migration, /auth\.sessions/);
  assert.match(migration, /revoke all/);
  assert.match(migration, /grant execute[\s\S]*to service_role/);
  assert.doesNotMatch(migration, /to anon|to authenticated/);
});

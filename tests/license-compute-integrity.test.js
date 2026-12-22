'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');

test('project license is proprietary and reserves reuse rights', () => {
  const license = read('LICENSE');
  assert.match(license, /Proprietary Website and Source License/i);
  assert.match(license, /All rights reserved/i);
  assert.match(license, /not an open-source project/i);
  assert.match(license, /prior written permission/i);
});

test('third-party notices distinguish upstream licenses', () => {
  const notices = read('THIRD_PARTY_NOTICES.md');
  assert.match(notices, /GSAP[\s\S]*Standard/i);
  assert.match(notices, /Lenis[\s\S]*MIT/i);
  assert.match(notices, /DM Mono[\s\S]*OFL-1\.1/i);
  assert.match(notices, /Space Grotesk[\s\S]*OFL-1\.1/i);
  assert.match(notices, /Supabase JavaScript SDK[\s\S]*MIT/i);
});

test('Vercel Functions are co-located with the Tokyo database without paid overrides', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.deepEqual(config.regions, ['hnd1']);
  assert.equal(config.functions['api/private-workspace/[key].js'].includeFiles, 'api/private-workspace/workspace.html');
  const functionConfig = JSON.stringify(config.functions);
  assert.doesNotMatch(functionConfig, /"memory"|"maxDuration"|"cpu/i);
});

test('cache policies respect mutable asset names and protect API data', () => {
  const config = JSON.parse(read('vercel.json'));
  const asset = config.headers.find((rule) => rule.source === '/assets/(.*)');
  const css = config.headers.find((rule) => rule.source === '/css/(.*)');
  const js = config.headers.find((rule) => rule.source === '/js/(.*)');
  const api = config.headers.find((rule) => rule.source === '/api/(.*)');
  assert.match(asset.headers.find((header) => header.key === 'Cache-Control').value, /max-age=86400/);
  assert.match(css.headers.find((header) => header.key === 'Cache-Control').value, /max-age=300/);
  assert.match(js.headers.find((header) => header.key === 'Cache-Control').value, /s-maxage=3600/);
  assert.match(api.headers.find((header) => header.key === 'Cache-Control').value, /no-store/);
  assert.match(read('api/catalog.js'), /s-maxage=60/);
});

test('admin route and environment examples do not expose stale or malformed access instructions', () => {
  const readme = read('README.md');
  const environment = read('.env.example');
  assert.match(readme, /\/admin/);
  assert.match(readme, /ADMIN_ROUTE_KEY/);
  assert.doesNotMatch(environment, /\\\\n/);
  assert.match(environment, /^ADMIN_ROUTE_KEY=/m);
  assert.doesNotMatch(environment, /(?:^|\\s)(?:sb_secret_[A-Za-z0-9_-]{20,}|[0-9]{8,12}:[A-Za-z0-9_-]{25,})/m);
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('federated endpoint only reads the published LISO catalogue', () => {
  const api = read('api/ecosystem.js');
  assert.match(api, /ALLOWED_ORIGINS\s*=\s*new Set\(\[LISO_SITE\]\)/);
  assert.match(api, /published:\s*'eq\.true'/);
  assert.match(api, /software_catalog/);
  assert.match(api, /data\.software/);
  assert.match(api, /source: 'canonical-static'/);
  assert.match(api, /source: 'database-mirror'/);
  const catalogResolver = api.slice(api.indexOf('async function getCatalog()'));
  assert.ok(catalogResolver.indexOf('fetchStaticCatalog()') < catalogResolver.indexOf('fetchSupabaseCatalog()'),
    'The canonical published JSON must be tried before its Supabase mirror.');
  assert.match(api, /readPublicTable\('ecosystem_profile'/);
  assert.match(api, /readPublicTable\('ecosystem_recognitions'/);
  assert.match(api, /rest\('site_config'/);
  assert.match(api, /rest\('studio_achievements'/);
  assert.match(api, /brandVersion === 'personal-tech-v1'/);
  assert.match(api, /achievement_year: item\.achieved_on \?/);
  assert.match(api, /config\.publishableKey/);
  assert.match(api, /req\.method !== 'GET'/);
  assert.doesNotMatch(api, /method:\s*'POST'/);
});

test('Tama homepage uses the official LISO brand asset and live ecosystem data', () => {
  const html = read('index.html');
  const script = read('js/personal-tech.js');
  assert.match(html, /assets\/images\/brand\/liso-lab\.svg/);
  assert.match(html, /id="ecosystemProjectList"/);
  assert.match(html, /id="recognitionProof"/);
  assert.match(script, /\/api\/ecosystem\?view=overview/);
  assert.match(script, /renderEcosystemProjects/);
  assert.match(script, /renderRecognition/);
  assert.match(script, /row\.isFeatured === true/);
  assert.match(script, /item\.year \|\| item\.achievement_year/);
  assert.match(html, /PUBLISHED SNAPSHOT \/ SYNCING/);
  assert.match(script, /CANONICAL LISO CATALOG/);
  assert.match(script, /DATABASE MIRROR FALLBACK/);
  assert.match(script, /CATALOG TEMPORARILY UNAVAILABLE/);
  assert.match(script, /PUBLISHED SNAPSHOT \/ API OFFLINE/);
  assert.match(script, /markEcosystemUnavailable\(\)/);
});

test('public experiments can be published without a preview image', () => {
  const catalog = read('api/catalog.js');
  const renderer = read('js/personal-tech.js');
  const start = catalog.indexOf('async function readPublicPortfolio');
  const end = catalog.indexOf('async function readPublicAchievements', start);
  const portfolioReader = catalog.slice(start, end);
  assert.match(portfolioReader, /async function readPublicPortfolio/);
  assert.doesNotMatch(portfolioReader, /\.filter\(item => item\.image_url\)/);
  assert.match(renderer, /content-card-placeholder/);
});

test('LISO repository action has sufficient contrast on the blue feature card', () => {
  const css = read('css/personal-tech.css');
  assert.match(css, /\.ecosystem-actions \.button-plain[\s\S]*?color:\s*var\(--ink\)/);
});

test('motion remains progressive and supports reduced-motion preferences', () => {
  const script = read('js/personal-tech.js');
  const css = read('css/personal-tech.css');
  assert.match(script, /const targets = \$\$\(selector\)/);
  assert.match(script, /IntersectionObserver/);
  assert.match(css, /\.motion-enabled \.motion-item/);
  assert.match(css, /prefers-reduced-motion/);
});

test('public ecosystem tables are read-only for anonymous visitors', () => {
  const migration = read('supabase/migrations/20261223024603_ecosystem_profile_and_recognitions.sql').toLowerCase();
  for (const marker of [
    'enable row level security',
    'revoke all on table public.ecosystem_profile',
    'revoke all on table public.ecosystem_recognitions',
    'grant select on table public.ecosystem_profile to anon',
    'grant select on table public.ecosystem_recognitions to anon',
    "using (is_public is true)",
    "using (status = 'published')"
  ]) assert.ok(migration.includes(marker), 'Missing migration guard: ' + marker);
});

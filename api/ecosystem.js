'use strict';

const { sendJson, getSupabaseConfig, rest, safeError } = require('./_lib/db');

const LISO_SITE = 'https://linux-software-lab.vercel.app';
const LISO_SUPABASE_URL = 'https://ttofugaqwthmvhvntdlc.supabase.co';
const LISO_PUBLISHABLE_KEY = 'sb_publishable_zjfYj_UxUdGnmk8jIOqIiA_HPwiSm2p';
const ALLOWED_ORIGINS = new Set([LISO_SITE]);
const CACHE_CONTROL = 'public, max-age=45, s-maxage=180, stale-while-revalidate=600';

function publicProfileFallback() {
  return {
    display_name: 'Muhammad Andreatama',
    brand_name: 'Tama Andrea',
    headline: 'Personal technology · Computing · Creative systems',
    bio: 'Saya mengeksplorasi komputer, Linux, jaringan, AI, dan desain—serta membangun dan mendokumentasikan proyek digital secara terbuka.',
    website_url: 'https://tamaandrea.vercel.app/',
    brand_logo_url: 'https://tamaandrea.vercel.app/assets/images/brand/logo-tamaandreastudio.jpg',
    github_url: 'https://github.com/M-TamDre07',
    instagram_url: 'https://www.instagram.com/m.andreatama/',
    tiktok_url: 'https://www.tiktok.com/@tamaandrea.id'
  };
}

function cleanText(value, max = 500) {
  return String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

function safeHttps(value, base = '') {
  const raw = cleanText(value, 1000);
  if (!raw) return '';
  try {
    const url = new URL(raw, base || undefined);
    return url.protocol === 'https:' ? url.href : '';
  } catch (_) {
    return '';
  }
}

function applyCors(req, res) {
  const origin = String(req.headers.origin || '');
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Accept, Content-Type');
    res.setHeader('Access-Control-Max-Age', '600');
  }
  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', CACHE_CONTROL);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

async function fetchJson(url, headers = {}, timeoutMs = 4500) {
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json', ...headers },
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!response.ok) throw new Error('External catalog returned HTTP ' + response.status);
  return response.json();
}

function mapLisoProject(row) {
  const status = ['released', 'testing', 'planned', 'archived'].includes(row.status) ? row.status : 'planned';
  return {
    id: cleanText(row.id || row.slug, 120),
    slug: cleanText(row.slug, 120),
    name: cleanText(row.name, 100),
    version: cleanText(row.version, 60),
    summary: cleanText(row.summary, 280),
    description: cleanText(row.description, 420),
    status,
    type: cleanText(row.type, 40),
    platforms: Array.isArray(row.platforms) ? row.platforms.slice(0, 6).map(x => cleanText(x, 100)) : [],
    detailUrl: safeHttps(row.detail_url || row.detailUrl, LISO_SITE),
    sourceUrl: safeHttps(row.source_url || row.sourceUrl),
    releaseUrl: safeHttps(row.release_url || row.releaseUrl),
    iconUrl: safeHttps(row.icon_image || row.iconImage, LISO_SITE),
    previewUrl: safeHttps(row.preview_image || row.previewImage, LISO_SITE),
    updatedAt: cleanText(row.updated_at || row.updatedAt, 20)
  };
}

async function fetchSupabaseCatalog() {
  const endpoint = new URL('/rest/v1/software_catalog', LISO_SUPABASE_URL);
  endpoint.search = new URLSearchParams({
    select: 'id,slug,name,version,summary,description,status,type,platforms,detail_url,source_url,release_url,icon_image,preview_image,updated_at,sort_order,published',
    published: 'eq.true',
    order: 'sort_order.asc,name.asc',
    limit: '20'
  }).toString();
  const rows = await fetchJson(endpoint.href, {
    apikey: LISO_PUBLISHABLE_KEY,
    Authorization: 'Bearer ' + LISO_PUBLISHABLE_KEY
  });
  if (!Array.isArray(rows)) throw new Error('Supabase catalog response is malformed.');
  return rows.map(mapLisoProject);
}

async function fetchStaticCatalog() {
  const data = await fetchJson(LISO_SITE + '/data/software.json');
  const rows = Array.isArray(data.software) ? data.software : [];
  if (!rows.length) throw new Error('Static catalog is empty or malformed.');
  return rows.map(mapLisoProject);
}

async function getCatalog() {
  // GitHub's committed public/data/software.json is the canonical catalogue.
  // The Supabase table is a read-only mirror and is used only when the published
  // static catalogue cannot be reached or fails its shape checks.
  try {
    return { projects: await fetchStaticCatalog(), source: 'canonical-static' };
  } catch (_) {
    try {
      return { projects: await fetchSupabaseCatalog(), source: 'database-mirror' };
    } catch (_) {
      return { projects: [], source: 'unavailable' };
    }
  }
}

async function readPublicTable(table, query) {
  const config = getSupabaseConfig();
  const endpoint = new URL('/rest/v1/' + encodeURIComponent(table), config.url);
  Object.entries(query || {}).forEach(([key, value]) => endpoint.searchParams.set(key, String(value)));
  const response = await fetch(endpoint.href, {
    method: 'GET',
    headers: {
      apikey: config.publishableKey,
      Authorization: 'Bearer ' + config.publishableKey,
      Accept: 'application/json'
    },
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(3500)
  });
  if (!response.ok) throw new Error('Public profile read failed (' + response.status + ').');
  const payload = await response.json();
  if (!Array.isArray(payload)) throw new Error('Public profile response is malformed.');
  return payload;
}

async function getProfile() {
  let profile = publicProfileFallback();

  // Profile edits in the admin panel are stored in site_config, which is
  // intentionally inaccessible to browser roles. Read only the public-safe
  // fields here using the server-side secret; never return the raw config.
  const [profiles, configRows, cmsAwards, legacyAwards] = await Promise.all([
    readPublicTable('ecosystem_profile', {
      select: 'display_name,brand_name,headline,bio,website_url,brand_logo_url,github_url,instagram_url,tiktok_url',
      profile_key: 'eq.primary',
      is_public: 'eq.true',
      limit: '1'
    }).catch(() => []),
    rest('site_config', {
      query: { select: 'config', id: 'eq.default', limit: '1' }
    }).catch(() => []),
    // Published milestones from the editable admin CMS.
    rest('studio_achievements', {
      query: {
        select: 'title,issuer,description,achieved_on,featured,sort_order',
        status: 'eq.published',
        order: 'featured.desc,sort_order.asc,achieved_on.desc.nullslast',
        limit: '12'
      }
    }).catch(() => []),
    // Keep older hand-curated recognition records available during migration.
    readPublicTable('ecosystem_recognitions', {
      select: 'title,issuer,category,level,description,achievement_year,evidence_url,is_featured,sort_order',
      status: 'eq.published',
      order: 'is_featured.desc,sort_order.asc,achievement_year.desc',
      limit: '12'
    }).catch(() => [])
  ]);

  if (Array.isArray(profiles) && profiles[0]) profile = profiles[0];

  const configRow = Array.isArray(configRows) ? configRows[0] : null;
  const config = configRow && configRow.config && typeof configRow.config === 'object'
    ? configRow.config : null;
  if (config && config.brandVersion === 'personal-tech-v1') {
    profile = {
      ...profile,
      brand_name: cleanText(config.studioName, 120) || profile.brand_name,
      headline: cleanText(config.tagline, 180) || profile.headline,
      bio: cleanText(config.aboutDescription || config.heroDescription, 600) || profile.bio,
      github_url: safeHttps(config.githubUrl) || profile.github_url,
      instagram_url: safeHttps(config.instagramUrl) || profile.instagram_url,
      tiktok_url: safeHttps(config.tiktokUrl) || profile.tiktok_url
    };
  }

  const adminRecognitions = (Array.isArray(cmsAwards) ? cmsAwards : []).map((item) => ({
    title: cleanText(item.title, 180),
    issuer: cleanText(item.issuer, 180),
    category: 'Milestone',
    level: '',
    description: cleanText(item.description, 280),
    achievement_year: item.achieved_on ? (Number(String(item.achieved_on).slice(0, 4)) || null) : null,
    evidence_url: '',
    is_featured: item.featured === true,
    sort_order: Number(item.sort_order) || 0
  })).filter((item) => item.title && item.issuer);

  const legacyRecognitions = (Array.isArray(legacyAwards) ? legacyAwards : []).map((item) => ({
    title: cleanText(item.title, 180),
    issuer: cleanText(item.issuer, 180),
    category: cleanText(item.category, 100),
    level: cleanText(item.level, 60),
    description: cleanText(item.description, 280),
    achievement_year: Number(item.achievement_year) || null,
    evidence_url: safeHttps(item.evidence_url),
    is_featured: item.is_featured === true,
    sort_order: Number(item.sort_order) || 0
  })).filter((item) => item.title && item.issuer);

  const seen = new Set();
  const recognitions = [...adminRecognitions, ...legacyRecognitions].filter((item) => {
    const key = (item.title + '|' + item.issuer).toLocaleLowerCase('id');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 12);

  return {
    profile: {
      displayName: cleanText(profile.display_name, 120),
      brandName: cleanText(profile.brand_name, 120),
      headline: cleanText(profile.headline, 180),
      bio: cleanText(profile.bio, 600),
      websiteUrl: safeHttps(profile.website_url),
      brandLogoUrl: safeHttps(profile.brand_logo_url),
      githubUrl: safeHttps(profile.github_url),
      instagramUrl: safeHttps(profile.instagram_url),
      tiktokUrl: safeHttps(profile.tiktok_url),
      contactEmail: (() => {
        const email = cleanText(config && config.contactEmail, 254);
        return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) ? email : '';
      })()
    },
    recognitions: recognitions.map((item) => ({
      title: item.title,
      issuer: item.issuer,
      category: item.category,
      level: item.level,
      description: item.description,
      year: item.achievement_year,
      evidenceUrl: item.evidence_url,
      isFeatured: item.is_featured
    }))
  };
}

function sendPublicJson(res, payload) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', CACHE_CONTROL);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Vary', 'Origin');
  res.end(JSON.stringify(payload));
}

module.exports = async function ecosystemHandler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return sendJson(res, 405, { status: 'error', message: 'Metode tidak diizinkan.' });
  }
  try {
    const view = String(req.query && req.query.view || 'overview').toLowerCase();
    if (!['profile', 'projects', 'overview'].includes(view)) {
      return sendJson(res, 400, { status: 'error', message: 'View ekosistem tidak dikenal.' });
    }
    const tasks = [];
    if (view === 'profile' || view === 'overview') tasks.push(getProfile());
    if (view === 'projects' || view === 'overview') tasks.push(getCatalog());
    const values = await Promise.all(tasks);
    const payload = { status: 'ok', generatedAt: new Date().toISOString() };
    let cursor = 0;
    if (view === 'profile' || view === 'overview') Object.assign(payload, await Promise.resolve(values[cursor++]));
    if (view === 'projects' || view === 'overview') {
      const catalog = values[cursor++];
      payload.projects = catalog.projects;
      payload.meta = { catalogSource: catalog.source, projectCount: catalog.projects.length };
    }
    return sendPublicJson(res, payload);
  } catch (error) {
    return safeError(res, error, 'api/ecosystem', req);
  }
};

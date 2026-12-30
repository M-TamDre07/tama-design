const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const safeUrl = (value) => {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  try {
    if (raw.startsWith('/')) return raw.startsWith('//') ? '' : raw;
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
};

const formatDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
};

function setText(selector, value) {
  const node = $(selector);
  if (node && typeof value === 'string' && value.trim()) node.textContent = value;
}

function renderNotes(items) {
  const grid = $('#notesGrid');
  if (!grid) return;
  if (!Array.isArray(items) || !items.length) {
    grid.innerHTML = '<div class="empty-state"><span class="empty-mark">N—01</span><strong>Ruang catatan sedang disiapkan.</strong><p>Artikel baru akan muncul di sini setelah dipublikasikan dari panel admin.</p></div>';
    return;
  }
  grid.innerHTML = items.slice(0, 6).map((item, index) => {
    const href = '/notes/' + encodeURIComponent(item.slug || '');
    const image = safeUrl(item.image_url);
    const imageMarkup = image
      ? '<img class="content-card-image" src="' + escapeHtml(image) + '" alt="' + escapeHtml(item.alt_text || item.title || 'Cover artikel') + '" loading="lazy" decoding="async">'
      : '<div class="content-card-image content-card-placeholder" aria-hidden="true"></div>';
    return '<article class="content-card" data-motion-card>' + imageMarkup +
      '<div class="content-card-body"><div class="content-card-meta"><span>' + escapeHtml(item.category || 'NOTE') +
      '</span><span>' + escapeHtml(formatDate(item.published_at)) + '</span></div><h3>' + escapeHtml(item.title || 'Untitled note') +
      '</h3><p>' + escapeHtml(item.excerpt || '') + '</p><a class="content-card-link" href="' + href + '">Read note <span aria-hidden="true">↗</span></a></div></article>';
  }).join('');
}

function renderExperiments(items) {
  const grid = $('#experimentsGrid');
  if (!grid) return;
  if (!Array.isArray(items) || !items.length) {
    grid.innerHTML = '<div class="empty-state"><span class="empty-mark">X—01</span><strong>Belum ada eksperimen yang ditampilkan.</strong><p>Proyek dan eksperimen baru akan muncul setelah dipublikasikan dari panel admin.</p></div>';
    return;
  }
  grid.innerHTML = items.slice(0, 6).map((item) => {
    const image = safeUrl(item.image_url);
    const projectUrl = safeUrl(item.project_url);
    const repoUrl = safeUrl(item.repository_url);
    const stack = Array.isArray(item.stack) ? item.stack : String(item.stack || '').split(',').map((part) => part.trim()).filter(Boolean);
    const imageMarkup = image
      ? '<img class="content-card-image" src="' + escapeHtml(image) + '" alt="' + escapeHtml(item.alt_text || item.title || 'Project preview') + '" loading="lazy" decoding="async">'
      : '<div class="content-card-image content-card-placeholder" aria-hidden="true"></div>';
    const actions = [
      projectUrl ? '<a href="' + escapeHtml(projectUrl) + '" target="_blank" rel="noopener noreferrer">Open project ↗</a>' : '',
      repoUrl ? '<a href="' + escapeHtml(repoUrl) + '" target="_blank" rel="noopener noreferrer">Source code ↗</a>' : ''
    ].filter(Boolean);
    return '<article class="content-card" data-motion-card>' + imageMarkup +
      '<div class="content-card-body"><div class="content-card-meta"><span>' + escapeHtml(item.category || 'EXPERIMENT') +
      '</span><span>PROJECT LOG</span></div><h3>' + escapeHtml(item.title || 'Untitled project') +
      '</h3><p>' + escapeHtml(item.description || '') + '</p>' +
      (stack.length ? '<div class="project-stack">' + stack.slice(0, 6).map((tag) => '<span>' + escapeHtml(tag) + '</span>').join('') + '</div>' : '') +
      (actions.length ? '<div class="content-card-link">' + actions.join(' · ') + '</div>' : '') +
      '</div></article>';
  }).join('');
}


function renderEcosystemProjects(items, source) {
  const host = $('#ecosystemProjectList');
  const sourceLabel = $('#ecosystemSource');
  if (!host) return;

  if (sourceLabel) {
    sourceLabel.textContent = source === 'canonical-static'
      ? 'CANONICAL LISO CATALOG'
      : source === 'database-mirror'
        ? 'DATABASE MIRROR FALLBACK'
        : 'CATALOG TEMPORARILY UNAVAILABLE';
  }

  if (!Array.isArray(items) || !items.length) {
    host.innerHTML = '<div class="ecosystem-empty"><strong>Katalog proyek sedang tidak tersedia.</strong>' +
      '<p>Status rilis terbaru tetap dapat diperiksa langsung di situs resmi LISO LAB.</p>' +
      '<a href="https://linux-software-lab.vercel.app/software/">Buka katalog LISO LAB ↗</a></div>';
    return;
  }

  const statusLabel = (status) => {
    if (status === 'released') return { text: 'STABLE RELEASE', className: 'is-stable' };
    if (status === 'testing') return { text: 'IN DEVELOPMENT', className: 'is-development' };
    if (status === 'planned') return { text: 'PLANNED', className: 'is-planned' };
    return { text: 'ARCHIVED', className: 'is-archived' };
  };
  const absoluteLisoUrl = (value) => {
    const url = safeUrl(value);
    if (!url) return '';
    try { return new URL(url, 'https://linux-software-lab.vercel.app').href; } catch (_) { return ''; }
  };

  host.innerHTML = items.slice(0, 4).map((item) => {
    const state = statusLabel(item.status);
    const detail = absoluteLisoUrl(item.detailUrl || item.detail_url);
    const release = absoluteLisoUrl(item.releaseUrl || item.release_url);
    const sourceUrl = absoluteLisoUrl(item.sourceUrl || item.source_url);
    const links = [
      detail ? '<a href="' + escapeHtml(detail) + '">Project details ↗</a>' : '',
      release ? '<a href="' + escapeHtml(release) + '">Release ↗</a>' : '',
      sourceUrl ? '<a href="' + escapeHtml(sourceUrl) + '" target="_blank" rel="noopener noreferrer">Source ↗</a>' : ''
    ].filter(Boolean);
    return '<article class="ecosystem-release">' +
      '<div><span class="release-state ' + state.className + '">' + state.text + '</span>' +
      '<span class="release-version">' + escapeHtml(String(item.name || 'PROJECT').toUpperCase()) +
      (item.version ? ' / ' + escapeHtml(item.version) : '') + '</span></div>' +
      '<strong>' + escapeHtml(item.summary || item.name || 'Linux software project') + '</strong>' +
      '<p>' + escapeHtml(item.platforms && item.platforms.length ? item.platforms.join(' · ') : (item.description || 'Dokumentasi dan status proyek tersedia di LISO LAB.').slice(0, 180)) + '</p>' +
      (links.length ? '<div class="ecosystem-project-links">' + links.join('') + '</div>' : '') +
      '</article>';
  }).join('');
}
function markEcosystemUnavailable() {
  const sourceLabel = $('#ecosystemSource');
  if (sourceLabel) sourceLabel.textContent = 'PUBLISHED SNAPSHOT / API OFFLINE';
}

function renderRecognition(recognitions) {
  const card = $('#recognitionProof');
  if (!card || !Array.isArray(recognitions) || !recognitions.length) return;
  const item = recognitions.find((row) => row.isFeatured === true || row.is_featured === true) || recognitions[0];
  const title = card.querySelector('h3');
  const description = card.querySelector('p');
  const label = card.querySelector('.proof-card-index');
  const note = card.querySelector('.proof-card-note');
  if (title) title.textContent = item.title || title.textContent;
  if (description) description.textContent = [item.issuer, item.level, item.category].filter(Boolean).join(' · ') + (item.description ? ' — ' + item.description : '');
  if (label) label.textContent = '03 / RECOGNITION · ' + String(item.year || item.achievement_year || 'SELECTED').toUpperCase();
  if (note) note.textContent = (item.evidenceUrl || item.evidence_url) ? 'Evidence available' : 'Recognition recorded';
}

function renderAchievements(items) {
  const grid = $('#achievementsGrid');
  const featuredCard = $('#recognitionProof');
  const rows = Array.isArray(items) ? items.filter((item) => item && item.title) : [];
  if (!grid) return;
  if (!rows.length) {
    grid.replaceChildren();
    return;
  }
  const featured = rows.find((item) => item.featured === true) || rows[0];
  if (featuredCard && featured.image_url) {
    let image = featuredCard.querySelector('.proof-recognition-image');
    if (!image) {
      image = document.createElement('img');
      image.className = 'proof-recognition-image';
      image.loading = 'lazy';
      image.decoding = 'async';
      const label = featuredCard.querySelector('.proof-card-index');
      featuredCard.insertBefore(image, label || featuredCard.firstChild);
    }
    image.src = safeUrl(featured.image_url) || '';
    image.alt = featured.alt_text || featured.title || 'Foto prestasi';
    image.hidden = !image.src;
  }
  grid.innerHTML = rows.slice(0, 8).map((item) => {
    const image = safeUrl(item.image_url);
    const imageMarkup = image
      ? '<img class="content-card-image" src="' + escapeHtml(image) + '" alt="' + escapeHtml(item.alt_text || item.title || 'Foto prestasi') + '" loading="lazy" decoding="async">'
      : '<div class="content-card-image content-card-placeholder" aria-hidden="true"></div>';
    return '<article class="content-card achievement-card" data-motion-card>' + imageMarkup +
      '<div class="content-card-body"><div class="content-card-meta"><span>' + escapeHtml(item.issuer || 'ACHIEVEMENT') +
      '</span><span>' + escapeHtml(item.achieved_on || '') + '</span></div><h3>' + escapeHtml(item.title) +
      '</h3><p>' + escapeHtml(item.description || '') + '</p></div></article>';
  }).join('');
}

function applyProfile(config = {}) {
  setText('#heroEyebrow', config.tagline || 'PERSONAL TECHNOLOGY / INDONESIA');
  setText('#heroTitle', config.heroTitleStart && config.heroTitleAccent
    ? config.heroTitleStart + ' ' + config.heroTitleAccent
    : 'Exploring the digital world, one idea at a time.');
  setText('#heroDescription', config.heroDescription);
  setText('#aboutTitle', config.aboutTitle);
  setText('#aboutDescription', config.aboutDescription);
  setText('#footerDescription', config.footerDescription);

  const links = [
    ['TikTok', config.tiktokUrl || 'https://www.tiktok.com/@tamaandrea.id'],
    ['Instagram', config.instagramUrl || 'https://www.instagram.com/m.andreatama/'],
    ['GitHub', config.githubUrl || 'https://github.com/M-TamDre07'],
    ['Email', config.contactEmail ? 'mailto:' + config.contactEmail : 'mailto:muhammadandreatama@outlook.com']
  ];
  const holder = $('#socialLinks');
  if (holder) holder.innerHTML = links.map(([label, rawUrl]) => {
    const email = label === 'Email' ? String(config.contactEmail || 'muhammadandreatama@outlook.com').trim() : '';
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const url = label === 'Email'
      ? (validEmail ? 'mailto:' + email : '')
      : safeUrl(rawUrl);
    const external = label === 'Email' ? '' : ' target="_blank" rel="noopener noreferrer"';
    return url ? '<a href="' + escapeHtml(url) + '"' + external + '>' +
      label + ' <span aria-hidden="true">↗</span></a>' : '';
  }).join('');
  // Keep the restored studio identity stable while preserving the personal-technology focus.
  document.title = 'Tama Andrea Studio — Technology, Digital & Computing';
  const desc = config.heroDescription
    ? 'Tama Andrea Studio — ' + config.heroDescription
    : 'Tama Andrea Studio — personal technology, digital exploration, and independent projects.';
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute('content', desc.slice(0, 300));
}

function initializeNavigation() {
  const button = $('#menuToggle');
  const nav = $('#siteNav');
  if (!button || !nav) return;
  const close = () => {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Buka navigasi');
    nav.classList.remove('is-open');
  };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
    nav.classList.toggle('is-open', open);
  });
  $$('a[href^="#"]', nav).forEach((link) => link.addEventListener('click', close));
  window.addEventListener('resize', () => { if (window.innerWidth > 720) close(); }, { passive: true });
}

function initializeMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const selector = [
    '.hero-copy > *', '.hero-art-grid > *', '.intro-grid > *',
    '.topic-card', '.content-card', '.ecosystem-feature',
    '.ecosystem-status', '.proof-card', '.connect-panel'
  ].join(',');
  const targets = $$(selector);
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  document.body.classList.add('motion-enabled');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

  targets.forEach((node, index) => {
    node.classList.add('motion-item');
    node.style.setProperty('--motion-order', String(index % 4));
    observer.observe(node);
  });

  // A small tilt follows the pointer only on fine-pointer devices.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.topic-card, .content-card, .proof-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty('--tilt-x', (y * -1.6).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', (x * 1.8).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
}

async function loadDynamicContent() {
  const contentRequest = fetch('/api/catalog?action=bootstrap&include=config,portfolio,news,achievements', {
    headers: { Accept: 'application/json' }, cache: 'no-store', credentials: 'same-origin'
  }).then(async (response) => {
    if (!response.ok) throw new Error('Content endpoint returned ' + response.status);
    return response.json();
  });
  const ecosystemRequest = fetch('/api/ecosystem?view=overview', {
    headers: { Accept: 'application/json' }, cache: 'no-store', credentials: 'same-origin'
  }).then(async (response) => {
    if (!response.ok) throw new Error('Ecosystem endpoint returned ' + response.status);
    return response.json();
  });

  const [contentResult, ecosystemResult] = await Promise.allSettled([contentRequest, ecosystemRequest]);
  if (contentResult.status === 'fulfilled' && contentResult.value.status === 'ok') {
    const data = contentResult.value;
    applyProfile(data.config || {});
    renderNotes(data.news || []);
    renderExperiments(data.portfolio || []);
    renderAchievements(data.achievements || []);
  } else {
    console.warn('Personal CMS content is temporarily unavailable.', contentResult.reason);
    renderNotes([]);
    renderExperiments([]);
    renderAchievements([]);
  }

  if (ecosystemResult.status === 'fulfilled' && ecosystemResult.value.status === 'ok') {
    const data = ecosystemResult.value;
    renderEcosystemProjects(data.projects || [], data.meta && data.meta.catalogSource);
    renderRecognition(data.recognitions || []);
  } else {
    console.warn('Cross-site ecosystem data is temporarily unavailable.', ecosystemResult.reason);
    markEcosystemUnavailable();
  }
}
document.addEventListener('DOMContentLoaded', () => {
  const year = $('#currentYear');
  if (year) year.textContent = String(new Date().getFullYear());
  initializeNavigation();
  loadDynamicContent().finally(() => initializeMotion());
});

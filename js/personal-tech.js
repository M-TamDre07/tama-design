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
    ['TikTok', config.tiktokUrl || 'https://www.tiktok.com/@TamaAndrea01'],
    ['Instagram', config.instagramUrl || 'https://www.instagram.com/tamaandrea.id/'],
    ['GitHub', config.githubUrl || 'https://github.com/M-TamDre07']
  ];
  const holder = $('#socialLinks');
  if (holder) holder.innerHTML = links.map(([label, rawUrl]) => {
    const url = safeUrl(rawUrl);
    return url ? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
      label + ' <span aria-hidden="true">↗</span></a>' : '';
  }).join('');
  const title = config.studioName || 'Tama Andrea';
  document.title = title + ' — Technology, Digital & Computing';
  const desc = config.heroDescription || 'Personal technology platform by Tama Andrea.';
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
  if (reduced) return;

  // GSAP + ScrollTrigger: split visible headings into words and reveal them on scroll.
  if (window.gsap && window.ScrollTrigger) {
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    $$('[data-word-reveal]').forEach((heading) => {
      if (heading.dataset.revealReady === 'true') return;
      const words = heading.textContent.trim().split(/\s+/);
      heading.textContent = '';
      words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'hero-word';
        span.textContent = word + (index === words.length - 1 ? '' : ' ');
        heading.appendChild(span);
      });
      heading.dataset.revealReady = 'true';
      gsap.fromTo(heading.querySelectorAll('.hero-word'), {
        yPercent: 115,
        opacity: 0,
        rotate: 2
      }, {
        yPercent: 0,
        opacity: 1,
        rotate: 0,
        duration: 0.7,
        stagger: 0.055,
        ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 86%', once: true }
      });
    });
    gsap.fromTo('.hero-copy > *', { y: 18, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power2.out', delay: 0.08
    });
    gsap.fromTo('[data-float-card]', { y: 28, rotate: 0, opacity: 0 }, {
      y: 0, opacity: 1, rotate: (index) => index === 1 ? 4 : index === 2 ? -2 : -4,
      duration: 0.75, stagger: 0.14, ease: 'back.out(1.5)', delay: 0.25
    });
  }

  // Lenis smooth scrolling, linked to GSAP's ticker when both libraries are present.
  if (window.Lenis) {
    const lenis = new window.Lenis({ autoRaf: !window.gsap, anchors: true, smoothWheel: true });
    window.__tamaLenis = lenis;
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  // Motion One / Motion JavaScript API: reveal dynamically rendered cards and micro-interactions.
  import('https://cdn.jsdelivr.net/npm/motion@15.0.2/+esm')
    .then(({ animate, inView }) => {
      $$('[data-motion-card]').forEach((card) => {
        inView(card, () => {
          animate(card, { opacity: [0, 1], y: [18, 0] }, {
            duration: 0.55, easing: [0.22, 1, 0.36, 1]
          });
        }, { amount: 0.15, once: true });
        card.addEventListener('pointerenter', () => {
          animate(card, { y: -5, boxShadow: '9px 9px 0 #151515' }, { duration: 0.18 });
        });
        card.addEventListener('pointerleave', () => {
          animate(card, { y: 0, boxShadow: '4px 4px 0 #151515' }, { duration: 0.18 });
        });
      });
    })
    .catch((error) => console.warn('Motion enhancement unavailable; base layout remains active.', error));
}

async function loadDynamicContent() {
  try {
    const response = await fetch('/api/catalog?action=bootstrap&include=config,portfolio,news', {
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Content endpoint returned ' + response.status);
    const data = await response.json();
    if (data.status !== 'ok') throw new Error(data.message || 'Content could not be loaded.');
    applyProfile(data.config || {});
    renderNotes(data.news || []);
    renderExperiments(data.portfolio || []);
  } catch (error) {
    console.warn('Dynamic content is temporarily unavailable.', error);
    renderNotes([]);
    renderExperiments([]);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const year = $('#currentYear');
  if (year) year.textContent = String(new Date().getFullYear());
  initializeNavigation();
  loadDynamicContent().finally(() => initializeMotion());
});

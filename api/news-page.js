'use strict';

const { rest, getSupabaseConfig, safeError } = require('./_lib/db');
const SITE = 'https://tamaandrea.vercel.app';

const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const iso = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : '';
};

const dateLabel = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(date)
    : 'Tanggal tidak tersedia';
};

const paragraphs = (value) => String(value || '')
  .replace(/\r\n?/g, '\n')
  .split(/\n{2,}/)
  .map((part) => part.trim())
  .filter(Boolean)
  .map((part) => '<p>' + esc(part).replace(/\n/g, '<br>') + '</p>')
  .join('');

function safePublicImage(value) {
  const raw = String(value || '').trim();
  if (raw.startsWith('/assets/')) return raw;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

async function getArticle(slug) {
  const rows = await rest('studio_news', {
    query: {
      select: 'id,title,slug,excerpt,content,category,cover_media_id,cover_image_url,published_at,updated_at',
      slug: 'eq.' + slug,
      status: 'eq.published',
      limit: '1'
    }
  });
  const item = Array.isArray(rows) ? rows[0] : null;
  if (!item) return null;

  let image = safePublicImage(item.cover_image_url);
  let alt = String(item.title || 'Tama Andrea note');

  if (item.cover_media_id) {
    try {
      const media = await rest('studio_media_assets', {
        query: {
          select: 'bucket_id,object_path,alt_text,visibility,status',
          id: 'eq.' + item.cover_media_id,
          bucket_id: 'eq.studio-media-public',
          visibility: 'eq.public',
          status: 'eq.ready',
          limit: '1'
        }
      });
      const asset = Array.isArray(media) ? media[0] : null;
      if (asset && asset.bucket_id === 'studio-media-public' && asset.visibility === 'public' && asset.status === 'ready') {
        const config = getSupabaseConfig();
        const path = String(asset.object_path || '').split('/').map(encodeURIComponent).join('/');
        image = config.url + '/storage/v1/object/public/studio-media-public/' + path;
        alt = String(asset.alt_text || alt);
      }
    } catch (_) {
      // The article remains readable even if an optional media relation is unavailable.
    }
  }

  return { ...item, image_url: image, alt_text: alt };
}

function renderMissing() {
  return '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Note tidak ditemukan | Tama Andrea</title><link rel="stylesheet" href="/css/personal-note.css"></head><body><main class="note-shell note-missing"><p class="note-kicker">404 / NOT FOUND</p><h1>Note tidak tersedia.</h1><p>Artikel mungkin sudah diarsipkan atau alamatnya salah.</p><a class="note-back" href="/#notes">← Kembali ke notes</a></main></body></html>';
}

function render(item) {
  const title = String(item.title || 'Untitled note');
  const description = String(item.excerpt || '').slice(0, 320);
  const canonical = SITE + '/notes/' + encodeURIComponent(item.slug);
  const published = iso(item.published_at);
  const updated = iso(item.updated_at) || published;
  const category = String(item.category || 'Technology');
  const minutes = Math.max(1, Math.ceil(String(item.content || '').trim().split(/\s+/).filter(Boolean).length / 200));
  const image = safePublicImage(item.image_url);
  const cover = image
    ? '<figure class="note-cover"><img src="' + esc(image) + '" alt="' + esc(item.alt_text || title) + '" width="1600" height="900" fetchpriority="high"><figcaption>' + esc(item.alt_text || title) + '</figcaption></figure>'
    : '';
  const articleJson = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: image ? [image] : undefined,
    datePublished: published || undefined,
    dateModified: updated || undefined,
    articleSection: category,
    inLanguage: 'id-ID',
    author: { '@type': 'Person', name: 'Tama Andrea', url: SITE + '/' },
    publisher: { '@type': 'Person', name: 'Tama Andrea', url: SITE + '/' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }
  };
  const json = JSON.stringify(articleJson).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');

  return '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title + ' | Tama Andrea') + '</title><meta name="description" content="' + esc(description) + '">' +
    '<meta name="author" content="Tama Andrea"><meta name="robots" content="index,follow,max-image-preview:large">' +
    '<link rel="canonical" href="' + esc(canonical) + '"><meta property="og:type" content="article">' +
    '<meta property="og:site_name" content="Tama Andrea"><meta property="og:title" content="' + esc(title) + '">' +
    '<meta property="og:description" content="' + esc(description) + '"><meta property="og:url" content="' + esc(canonical) + '">' +
    (image ? '<meta property="og:image" content="' + esc(image) + '">' : '') +
    (published ? '<meta property="article:published_time" content="' + esc(published) + '">' : '') +
    '<meta name="twitter:card" content="' + (image ? 'summary_large_image' : 'summary') + '">' +
    '<link rel="stylesheet" href="/css/personal-note.css"><script type="application/ld+json">' + json + '</script></head><body>' +
    '<div class="note-shell"><header class="note-header"><a class="note-brand" href="/" aria-label="Tama Andrea homepage"><span class="note-brand-mark">TA<span>.</span></span><span><strong>Tama Andrea</strong><small>PERSONAL TECHNOLOGY</small></span></a><nav><a href="/#about">About</a><a href="/#explore">Explore</a><a href="/#notes">Notes</a></nav></header>' +
    '<main><div class="note-breadcrumb"><a href="/">Home</a><span>/</span><a href="/#notes">Notes</a><span>/</span><span>' + esc(category) + '</span></div>' +
    '<article class="note-article"><header class="note-article-head"><span class="note-kicker">' + esc(category) + ' / NOTE</span><h1>' + esc(title) + '</h1>' +
    '<p class="note-excerpt">' + esc(description) + '</p><div class="note-meta"><span>By Tama Andrea</span><span>·</span><time' + (published ? ' datetime="' + esc(published) + '"' : '') + '>' + esc(dateLabel(item.published_at)) + '</time><span>·</span><span>' + minutes + ' min read</span></div></header>' +
    cover + '<div class="note-prose">' + paragraphs(item.content) + '</div>' +
    '<footer class="note-end"><span>END OF NOTE</span><a href="/#notes">Back to all notes ↗</a></footer></article></main>' +
    '<footer class="note-footer"><span>© ' + new Date().getFullYear() + ' TAMA ANDREA</span><span>MADE WITH CURIOSITY</span><a href="/admin" rel="nofollow">ADMIN ↗</a></footer></div></body></html>';
}

module.exports = async function notesPage(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.statusCode = 405;
    res.end('Method not allowed');
    return;
  }

  const raw = Array.isArray(req.query && req.query.slug) ? req.query.slug[0] : (req.query && req.query.slug);
  const slug = String(raw || '').trim().slice(0, 180);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Robots-Tag', 'noindex,follow');
    res.end(req.method === 'HEAD' ? '' : renderMissing());
    return;
  }

  try {
    const item = await getArticle(slug);
    if (!item) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('X-Robots-Tag', 'noindex,follow');
      res.end(req.method === 'HEAD' ? '' : renderMissing());
      return;
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Language', 'id-ID');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=120, stale-while-revalidate=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Robots-Tag', 'index,follow,max-image-preview:large');
    res.end(req.method === 'HEAD' ? '' : render(item));
  } catch (error) {
    await safeError(res, error, 'api/news-page', req);
  }
};

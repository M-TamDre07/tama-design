'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('Notes use server-rendered /notes routes while preserving redirects from old article URLs', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.ok(config.rewrites.some(rule => rule.source === '/notes/:slug' && rule.destination === '/api/news-page'));
  assert.ok(config.redirects.some(rule => rule.source === '/berita/:slug' && rule.destination === '/notes/:slug'));
  assert.ok(read('api/news-page.js').includes("status: 'eq.published'"));
});

test('article output has canonical, social and Article structured metadata for Tama Andrea', () => {
  const page = read('api/news-page.js');
  assert.match(page, /rel="canonical"/);
  assert.match(page, /og:type/);
  assert.match(page, /twitter:card/);
  assert.match(page, /datePublished/);
  assert.ok(page.includes("'@type': 'Article'"));
  assert.match(page, /name:\s*'Tama Andrea'/);
  assert.ok(page.includes('const esc ='));
});

test('Notes sitemap is exposed and linked from robots.txt', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.ok(config.rewrites.some(rule => rule.source === '/notes-sitemap.xml' && rule.destination === '/api/news-sitemap'));
  assert.ok(read('robots.txt').includes('notes-sitemap.xml'));
  assert.match(read('api/news-sitemap.js'), /studio_news/);
  assert.match(read('api/news-sitemap.js'), /\/notes\//);
});

test('homepage and dynamic Notes cards point to the personal brand content model', () => {
  const home = read('index.html');
  const app = read('js/personal-tech.js');
  assert.ok(home.includes('Tama Andrea Studio — Technology, Digital & Computing'));
  assert.match(home, /id="notesGrid"/);
  assert.match(home, /id="experimentsGrid"/);
  assert.ok(app.includes("const href = '/notes/'"));
  assert.match(app, /renderExperiments/);
  assert.match(read('css/personal-tech.css'), /\.topic-card/);
  assert.match(read('css/personal-note.css'), /\.note-prose/);
});

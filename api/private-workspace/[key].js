'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { timingSafeEqual } = require('node:crypto');
module.exports = function privateWorkspaceHandler(req, res) {
  const supplied = String(req.query && req.query.key || '');
  const expected = String(process.env.ADMIN_ROUTE_KEY || '');
  const suppliedBytes = Buffer.from(supplied);
  const expectedBytes = Buffer.from(expected);
  const routeAuthorized = !!expected && suppliedBytes.length === expectedBytes.length && timingSafeEqual(suppliedBytes, expectedBytes);
  if (!routeAuthorized) {
    res.statusCode = 404;
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Not found');
  }
  try {
    const html = fs.readFileSync(path.join(__dirname, 'workspace.html'), 'utf8');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self'; img-src 'self' data: blob:; connect-src 'self' https://oimpglrxjgdifzmmdogz.supabase.co wss://oimpglrxjgdifzmmdogz.supabase.co; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests");
    res.end(html);
  } catch (_) {
    res.statusCode = 503;
    res.setHeader('Cache-Control', 'no-store');
    res.end('Workspace temporarily unavailable');
  }
};

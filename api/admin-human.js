'use strict';
const { randomInt, randomUUID, createHmac, timingSafeEqual } = require('node:crypto');
const { sendJson, parseRequestBody, getSupabaseConfig, safeError, enforceRateLimit } = require('./_lib/db');

function mac(value, secret) { return createHmac('sha256', secret).update(value).digest('hex'); }
function sign(payload, secret) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return body + '.' + mac(body, secret);
}
function verify(token, secret) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return null;
  const expected = Buffer.from(mac(parts[0], secret), 'hex');
  let actual;
  try { actual = Buffer.from(parts[1], 'hex'); } catch (_) { return null; }
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try { return JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8')); } catch (_) { return null; }
}
module.exports = async function adminHumanHandler(req, res) {
  try {
    if (!['GET', 'POST'].includes(req.method)) {
      res.setHeader('Allow', 'GET, POST');
      return sendJson(res, 405, { status: 'error', message: 'Metode tidak diizinkan.' });
    }
    const cfg = getSupabaseConfig();
    await enforceRateLimit(req, 'admin-human-check', 20, 900);
    if (req.method === 'GET') {
      const left = randomInt(2, 10), right = randomInt(2, 10);
      const operation = randomInt(0, 2) ? '+' : '−';
      const answer = operation === '+' ? left + right : left - right;
      const id = randomUUID();
      const expiresAt = Date.now() + 3 * 60 * 1000;
      const challengeToken = sign({ purpose: 'human-challenge', id, answerHash: mac(id + ':' + answer, cfg.secretKey), exp: expiresAt }, cfg.secretKey);
      return sendJson(res, 200, { status: 'ok', question: 'Berapa hasil ' + left + ' ' + operation + ' ' + right + '?', challengeToken, expiresInSeconds: 180 });
    }
    const body = await parseRequestBody(req);
    const payload = verify(body.challengeToken, cfg.secretKey);
    if (!payload || payload.purpose !== 'human-challenge' || !payload.id || Number(payload.exp) <= Date.now()) {
      const error = new Error('Tantangan verifikasi kedaluwarsa. Muat ulang tantangannya.');
      error.statusCode = 400; error.code = 'HUMAN_CHALLENGE_EXPIRED'; throw error;
    }
    const answer = String(body.answer == null ? '' : body.answer).trim();
    if (!/^-?\d{1,3}$/.test(answer) || mac(payload.id + ':' + answer, cfg.secretKey) !== payload.answerHash) {
      const error = new Error('Jawaban verifikasi belum tepat. Coba lagi.');
      error.statusCode = 400; error.code = 'HUMAN_CHALLENGE_FAILED'; throw error;
    }
    const proof = sign({ purpose: 'admin-human-proof', id: payload.id, exp: Date.now() + 2 * 60 * 1000 }, cfg.secretKey);
    return sendJson(res, 200, { status: 'ok', proof, expiresInSeconds: 120 });
  } catch (error) {
    return safeError(res, error, 'api/admin-human', req);
  }
};

'use strict';

const { timingSafeEqual } = require('node:crypto');
const { sendJson, parseRequestBody, getHeaderToken, safeError } = require('./_lib/db');
const { sendTelegramMessage, isTelegramConfigured } = require('./_lib/telegram');

const TARGETS = Object.freeze({
  'tama-home': {
    label: 'Tama Andrea Studio',
    url: 'https://tamaandrea.vercel.app/'
  },
  'liso-home': {
    label: 'LISO LAB',
    url: 'https://linux-software-lab.vercel.app/'
  },
  'tama-profile-api': {
    label: 'Tama public profile API',
    url: 'https://tamaandrea.vercel.app/api/ecosystem?view=profile'
  },
  'liso-software-catalog': {
    label: 'LISO software catalog data',
    url: 'https://linux-software-lab.vercel.app/data/software.json'
  }
});

function constantTimeEqual(left, right) {
  const a = Buffer.from(String(left || ''), 'utf8');
  const b = Buffer.from(String(right || ''), 'utf8');
  if (!a.length || a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function cleanText(value, maxLength) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

module.exports = async function siteMonitorAlert(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { status: 'error', code: 'METHOD_NOT_ALLOWED' });
  }

  const expectedSecret = String(process.env.SITE_MONITOR_WEBHOOK_SECRET || '').trim();
  if (!expectedSecret) {
    return sendJson(res, 503, { status: 'error', code: 'MONITOR_WEBHOOK_NOT_CONFIGURED' });
  }
  if (!constantTimeEqual(getHeaderToken(req), expectedSecret)) {
    return sendJson(res, 401, { status: 'error', code: 'UNAUTHORIZED' });
  }
  if (!isTelegramConfigured()) {
    return sendJson(res, 503, { status: 'error', code: 'TELEGRAM_NOT_CONFIGURED' });
  }

  try {
    const body = await parseRequestBody(req);
    const targetId = cleanText(body.targetId, 80);
    const target = TARGETS[targetId];
    const event = cleanText(body.event, 24);
    if (!target || !['down', 'recovered'].includes(event) || body.url !== target.url) {
      return sendJson(res, 400, { status: 'error', code: 'INVALID_MONITOR_EVENT' });
    }

    const statusCode = Number(body.statusCode);
    const latencyMs = Number(body.latencyMs);
    const error = cleanText(body.error, 140);
    const checkedAt = cleanText(body.checkedAt, 40);
    const date = new Date(checkedAt);
    const safeTime = Number.isFinite(date.getTime()) ? date.toISOString() : new Date().toISOString();
    const detail = event === 'down'
      ? (error || (Number.isFinite(statusCode) ? 'HTTP ' + statusCode : 'Health check failed'))
      : (Number.isFinite(statusCode) && Number.isFinite(latencyMs)
        ? 'HTTP ' + statusCode + ' · ' + Math.max(0, Math.round(latencyMs)) + ' ms'
        : 'Endpoint merespons normal kembali');

    const message = [
      (event === 'down' ? '🔴 WEBSITE DOWN' : '🟢 WEBSITE RECOVERED'),
      target.label,
      target.url,
      detail,
      'Checked: ' + safeTime,
      'Monitor: Tama Andrea Studio × LISO LAB'
    ].join('\n');

    const delivery = await sendTelegramMessage(message);
    if (delivery.status !== 'sent') {
      return sendJson(res, 502, { status: 'error', code: 'TELEGRAM_DELIVERY_FAILED' });
    }
    return sendJson(res, 200, {
      status: 'ok',
      event,
      targetId,
      delivered: true,
      messageId: delivery.messageId
    });
  } catch (error) {
    await safeError(res, error, 'api/site-monitor-alert', req);
  }
};

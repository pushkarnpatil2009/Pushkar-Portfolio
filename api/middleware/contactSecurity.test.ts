import test from 'node:test';
import assert from 'node:assert/strict';
import type { Request, Response } from 'express';
import {
  assessSpamRisk,
  createIpRateLimiter,
  createSpamProtectionMiddleware,
  extractClientIp,
  normalizeIpAddress,
} from './contactSecurity';

interface MockResponseState {
  statusCode: number;
  body: unknown;
  headers: Record<string, string>;
  locals: Record<string, unknown>;
}

function createMockReq(overrides: Partial<Request> = {}): Request {
  return {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      host: 'localhost:3000',
      origin: 'http://localhost:3000',
    },
    body: {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      subject: 'Internship Inquiry',
      message: 'Hello Pushkar, would love to connect about an AI engineering role.',
      formStartedAt: 1_000,
    },
    ip: '203.0.113.10',
    socket: { remoteAddress: '203.0.113.10' },
    ...overrides,
  } as unknown as Request;
}

function createMockRes(): { res: Response; state: MockResponseState } {
  const state: MockResponseState = {
    statusCode: 200,
    body: undefined,
    headers: {},
    locals: {},
  };

  const res = {
    locals: state.locals,
    setHeader(name: string, value: string) {
      state.headers[name.toLowerCase()] = String(value);
      return this;
    },
    status(code: number) {
      state.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      state.body = payload;
      return this;
    },
  } as unknown as Response;

  return { res, state };
}

test('normalizeIpAddress and extractClientIp normalize IPv4-mapped IPv6 and proxy headers', () => {
  assert.equal(normalizeIpAddress('::ffff:192.0.2.55'), '192.0.2.55');
  assert.equal(normalizeIpAddress('198.51.100.8:54321'), '198.51.100.8');
  assert.equal(normalizeIpAddress(''), 'unknown');

  assert.equal(
    extractClientIp({
      ip: '::ffff:203.0.113.42',
      headers: { 'x-forwarded-for': '198.51.100.1, 10.0.0.1' },
      socket: { remoteAddress: '127.0.0.1' },
    } as Pick<Request, 'headers' | 'ip' | 'socket'>),
    '203.0.113.42'
  );

  assert.equal(
    extractClientIp({
      ip: undefined,
      headers: { 'x-forwarded-for': '198.51.100.9, 10.0.0.2' },
      socket: { remoteAddress: '127.0.0.1' },
    } as Pick<Request, 'headers' | 'ip' | 'socket'>),
    '198.51.100.9'
  );
});

test('createIpRateLimiter enforces burst + standard windows, sets headers, and isolates IPs', () => {
  let clock = 10_000;
  const limiter = createIpRateLimiter({
    burstWindow: { windowMs: 30_000, maxRequests: 2 },
    standardWindow: { windowMs: 900_000, maxRequests: 5 },
    now: () => clock,
  });

  // First 2 requests succeed within burst
  for (let i = 0; i < 2; i += 1) {
    const req = createMockReq({ ip: '198.51.100.25' });
    const { res, state } = createMockRes();
    let nextCalled = false;
    limiter.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
    assert.equal(state.headers['x-ratelimit-limit'], '5');
    assert.equal(state.headers['x-ratelimit-remaining'], String(1 - i));
    assert.ok(state.headers['x-ratelimit-reset']);
  }

  // 3rd immediate request hits burst limit (429 + Retry-After)
  {
    const req = createMockReq({ ip: '198.51.100.25' });
    const { res, state } = createMockRes();
    let nextCalled = false;
    limiter.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(state.statusCode, 429);
    assert.equal(state.headers['retry-after'], '30');
    assert.equal((state.body as { ok: boolean }).ok, false);
  }

  // Separate IP is unaffected
  {
    const req = createMockReq({ ip: '198.51.100.99' });
    const { res } = createMockRes();
    let nextCalled = false;
    limiter.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
  }

  // Advance past burst window -> standard quota still tracks earlier hits until exhausted
  clock += 31_000;
  for (let i = 0; i < 2; i += 1) {
    const req = createMockReq({ ip: '198.51.100.25' });
    const { res } = createMockRes();
    let nextCalled = false;
    limiter.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
  }

  // Standard quota exhausted -> 429
  {
    const req = createMockReq({ ip: '198.51.100.25' });
    const { res, state } = createMockRes();
    let nextCalled = false;
    limiter.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(state.statusCode, 429);
    assert.ok(Number(state.headers['retry-after']) > 30);
  }

  // Non-POST methods skip rate limiting
  {
    const req = createMockReq({ method: 'OPTIONS', ip: '198.51.100.25' });
    const { res } = createMockRes();
    let nextCalled = false;
    limiter.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
  }
});

test('assessSpamRisk catches honeypot, too-fast submit, URL flood, markup injection, and char flood', () => {
  assert.equal(
    assessSpamRisk({ website: 'https://bot.example', message: 'Hi there' }, 5_000, 600).reason,
    'honeypot:website'
  );
  assert.equal(
    assessSpamRisk({ formStartedAt: 4_800, message: 'Hello there' }, 5_000, 600).reason,
    'submitted_too_fast'
  );
  assert.equal(
    assessSpamRisk(
      {
        formStartedAt: 1_000,
        message: 'Check https://a.com https://b.com and https://c.com right now!',
      },
      5_000,
      600
    ).reason,
    'excessive_urls'
  );
  assert.equal(
    assessSpamRisk(
      { formStartedAt: 1_000, message: 'Buy [url=https://spam.example]cheap links[/url]' },
      5_000,
      600
    ).reason,
    'markup_link_injection'
  );
  assert.equal(
    assessSpamRisk({ formStartedAt: 1_000, message: 'aaaaaaaaaaaaaaaaaaaa hello' }, 5_000, 600).reason,
    'character_flooding'
  );
  assert.equal(
    assessSpamRisk(
      { formStartedAt: 1_000, message: 'Interested in collaborating on ML pipelines.' },
      5_000,
      600
    ).isSpam,
    false
  );
});

test('createSpamProtectionMiddleware enforces Origin (403), Content-Type (415), dedupe, and spam strike 429', () => {
  let clock = 20_000;
  const spamGuard = createSpamProtectionMiddleware({
    minSubmitTimeMs: 600,
    spamBlockThreshold: 3,
    now: () => clock,
  });

  // Untrusted Origin -> 403
  {
    const req = createMockReq({
      headers: {
        'content-type': 'application/json',
        host: 'pushkar-patil.onrender.com',
        origin: 'https://evil.example',
      },
    });
    const { res, state } = createMockRes();
    let nextCalled = false;
    spamGuard.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(state.statusCode, 403);
  }

  // Non-JSON Content-Type -> 415
  {
    const req = createMockReq({
      headers: {
        'content-type': 'text/plain',
        host: 'localhost:3000',
        origin: 'http://localhost:3000',
      },
    });
    const { res, state } = createMockRes();
    let nextCalled = false;
    spamGuard.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(state.statusCode, 415);
  }

  // Valid request passes and sets contactSecurityPassed
  {
    const req = createMockReq();
    const { res, state } = createMockRes();
    let nextCalled = false;
    spamGuard.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
    assert.equal(state.locals.contactSecurityPassed, true);
  }

  // Duplicate submission from same IP + email + message returns deduplicated 200 without calling next
  {
    const req = createMockReq();
    const { res, state } = createMockRes();
    let nextCalled = false;
    spamGuard.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(state.statusCode, 200);
    assert.equal((state.body as { deliveredVia: string }).deliveredVia, 'deduplicated');
  }

  // Spam strike escalation: 2 silent 200s, 3rd escalates to 429 with Retry-After
  for (let strike = 1; strike <= 3; strike += 1) {
    const req = createMockReq({
      ip: '203.0.113.77',
      body: {
        name: 'Bot',
        email: 'bot@spam.example',
        message: 'Spam message',
        _gotcha: 'filled',
      },
    });
    const { res, state } = createMockRes();
    let nextCalled = false;
    spamGuard.middleware(req, res, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    if (strike < 3) {
      assert.equal(state.statusCode, 200);
      assert.equal((state.body as { deliveredVia: string }).deliveredVia, 'accepted');
    } else {
      assert.equal(state.statusCode, 429);
      assert.ok(state.headers['retry-after']);
    }
  }
});

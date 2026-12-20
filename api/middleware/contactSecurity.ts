import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://pushkar-patil.onrender.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

export interface RateLimitWindow {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimiterOptions {
  burstWindow?: RateLimitWindow;
  standardWindow?: RateLimitWindow;
  maxTrackedIps?: number;
  now?: () => number;
}

export interface SpamProtectionOptions {
  minSubmitTimeMs?: number;
  dedupeWindowMs?: number;
  spamBlockThreshold?: number;
  spamBlockWindowMs?: number;
  maxTrackedEntries?: number;
  now?: () => number;
}

export interface SpamAssessment {
  isSpam: boolean;
  reason?: string;
}

interface CounterBucket {
  count: number;
  resetAt: number;
}

export function getAllowedContactOrigins(hostHeader?: string): Set<string> {
  const allowed = new Set(DEFAULT_ALLOWED_ORIGINS);
  const envOrigins = [process.env.ALLOWED_ORIGIN, process.env.RENDER_EXTERNAL_URL];

  for (const raw of envOrigins) {
    if (!raw) continue;
    for (const part of raw.split(',')) {
      const trimmed = part.trim().replace(/\/+$/, '');
      if (trimmed) allowed.add(trimmed);
    }
  }

  if (hostHeader) {
    const cleanHost = hostHeader.trim().replace(/\/+$/, '');
    if (/^[a-z0-9.-]+(?::\d{1,5})?$/i.test(cleanHost)) {
      allowed.add(`https://${cleanHost}`);
      allowed.add(`http://${cleanHost}`);
    }
  }

  return allowed;
}

export function normalizeIpAddress(rawIp: string | undefined | null): string {
  if (!rawIp) return 'unknown';
  let ip = rawIp.trim();
  if (!ip) return 'unknown';

  // Strip IPv6-mapped IPv4 prefix (::ffff:127.0.0.1 -> 127.0.0.1)
  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }

  // Strip port on IPv4:port pairs
  const ipv4PortMatch = ip.match(/^(\d{1,3}(?:\.\d{1,3}){3}):\d+$/);
  if (ipv4PortMatch) {
    ip = ipv4PortMatch[1];
  }

  return ip.slice(0, 64) || 'unknown';
}

export function extractClientIp(
  req: Pick<Request, 'headers' | 'ip' | 'socket'>
): string {
  if (typeof req.ip === 'string' && req.ip.trim()) {
    return normalizeIpAddress(req.ip);
  }

  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return normalizeIpAddress(realIp);
  }

  const forwarded = req.headers['x-forwarded-for'];
  const firstForwarded = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0]
      : '';
  if (firstForwarded && firstForwarded.trim()) {
    return normalizeIpAddress(firstForwarded);
  }

  return normalizeIpAddress(req.socket?.remoteAddress);
}

function pruneMapIfNeeded<V extends { resetAt?: number; expiresAt?: number }>(
  store: Map<string, V>,
  nowMs: number,
  maxSize: number
) {
  if (store.size < maxSize) return;
  for (const [k, entry] of store.entries()) {
    const expiry = entry.resetAt ?? entry.expiresAt ?? 0;
    if (nowMs >= expiry) {
      store.delete(k);
    }
  }
  if (store.size >= maxSize) {
    const overflow = store.size - Math.floor(maxSize * 0.8);
    let removed = 0;
    for (const k of store.keys()) {
      store.delete(k);
      removed += 1;
      if (removed >= overflow) break;
    }
  }
}

export function createIpRateLimiter(options: RateLimiterOptions = {}) {
  const burstWindow = options.burstWindow ?? { windowMs: 30 * 1000, maxRequests: 2 };
  const standardWindow = options.standardWindow ?? {
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
  };
  const maxTrackedIps = options.maxTrackedIps ?? 2000;
  const now = options.now ?? (() => Date.now());

  const burstBuckets = new Map<string, CounterBucket>();
  const standardBuckets = new Map<string, CounterBucket>();

  const consumeBucket = (
    map: Map<string, CounterBucket>,
    key: string,
    rule: RateLimitWindow,
    currentMs: number
  ): { allowed: boolean; remaining: number; resetAt: number; retryAfterSec: number } => {
    const existing = map.get(key);
    if (!existing || currentMs >= existing.resetAt) {
      pruneMapIfNeeded(map, currentMs, maxTrackedIps);
      const resetAt = currentMs + rule.windowMs;
      map.set(key, { count: 1, resetAt });
      return {
        allowed: true,
        remaining: Math.max(0, rule.maxRequests - 1),
        resetAt,
        retryAfterSec: Math.ceil(rule.windowMs / 1000),
      };
    }

    if (existing.count >= rule.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: existing.resetAt,
        retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - currentMs) / 1000)),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, rule.maxRequests - existing.count),
      resetAt: existing.resetAt,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - currentMs) / 1000)),
    };
  };

  const middleware = (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'POST') {
      return next();
    }

    const currentMs = now();
    const clientIp = extractClientIp(req);

    // Check standard 15-min quota & short burst window
    const standardResult = consumeBucket(standardBuckets, clientIp, standardWindow, currentMs);
    const burstResult = consumeBucket(burstBuckets, clientIp, burstWindow, currentMs);

    res.setHeader('X-RateLimit-Limit', String(standardWindow.maxRequests));
    res.setHeader(
      'X-RateLimit-Remaining',
      String(Math.min(standardResult.remaining, burstResult.remaining))
    );
    res.setHeader('X-RateLimit-Reset', String(Math.ceil(standardResult.resetAt / 1000)));

    if (!standardResult.allowed || !burstResult.allowed) {
      const retryAfterSec = !standardResult.allowed
        ? standardResult.retryAfterSec
        : burstResult.retryAfterSec;
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        ok: false,
        error: `Too many requests from this IP. Please wait ${retryAfterSec} seconds before trying again.`,
        retryAfterSec,
      });
    }

    return next();
  };

  return {
    middleware,
    clear: () => {
      burstBuckets.clear();
      standardBuckets.clear();
    },
  };
}

export function assessSpamRisk(
  payload: Record<string, unknown>,
  nowMs = Date.now(),
  minSubmitTimeMs = 600
): SpamAssessment {
  // 1. Honeypot fields
  const trapFields = ['website', 'company_website', 'url', 'honeypot', '_gotcha'];
  for (const field of trapFields) {
    const val = payload[field];
    if (typeof val === 'string' && val.trim().length > 0) {
      return { isSpam: true, reason: `honeypot:${field}` };
    }
  }

  // 2. Submission timing trap (automated bots submit almost instantly or spoof future times)
  if (typeof payload.formStartedAt === 'number' && Number.isFinite(payload.formStartedAt)) {
    const elapsedMs = nowMs - payload.formStartedAt;
    if (elapsedMs < minSubmitTimeMs) {
      return { isSpam: true, reason: 'submitted_too_fast' };
    }
  }

  const subject = typeof payload.subject === 'string' ? payload.subject : '';
  const message = typeof payload.message === 'string' ? payload.message : '';
  const combined = `${subject}\n${message}`;

  // 3. Excessive links / SEO spam patterns
  const urlMatches = combined.match(/https?:\/\/[^\s]+/gi) ?? [];
  if (urlMatches.length >= 3) {
    return { isSpam: true, reason: 'excessive_urls' };
  }

  if (/\[url=|<\s*a\s+href\s*=/i.test(combined)) {
    return { isSpam: true, reason: 'markup_link_injection' };
  }

  // 4. Extreme repeated character flooding
  if (/(.)\1{14,}/.test(combined)) {
    return { isSpam: true, reason: 'character_flooding' };
  }

  return { isSpam: false };
}

export function createSpamProtectionMiddleware(options: SpamProtectionOptions = {}) {
  const minSubmitTimeMs = options.minSubmitTimeMs ?? 600;
  const dedupeWindowMs = options.dedupeWindowMs ?? 10 * 60 * 1000;
  const spamBlockThreshold = options.spamBlockThreshold ?? 3;
  const spamBlockWindowMs = options.spamBlockWindowMs ?? 15 * 60 * 1000;
  const maxTrackedEntries = options.maxTrackedEntries ?? 2000;
  const now = options.now ?? (() => Date.now());

  const spamStrikes = new Map<string, CounterBucket>();
  const recentFingerprints = new Map<string, { expiresAt: number }>();

  const recordSpamStrike = (ip: string, currentMs: number): number => {
    const existing = spamStrikes.get(ip);
    if (!existing || currentMs >= existing.resetAt) {
      pruneMapIfNeeded(spamStrikes, currentMs, maxTrackedEntries);
      spamStrikes.set(ip, { count: 1, resetAt: currentMs + spamBlockWindowMs });
      return 1;
    }
    existing.count += 1;
    return existing.count;
  };

  const middleware = (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'POST') {
      return next();
    }

    // 1. Verify trusted Origin when provided by a browser
    const rawOrigin =
      typeof req.headers.origin === 'string' ? req.headers.origin.replace(/\/+$/, '') : '';
    const hostHeader = typeof req.headers.host === 'string' ? req.headers.host : undefined;
    if (rawOrigin) {
      const allowedOrigins = getAllowedContactOrigins(hostHeader);
      if (!allowedOrigins.has(rawOrigin)) {
        return res.status(403).json({
          ok: false,
          error: 'Cross-origin contact submission is not permitted.',
        });
      }
    }

    // 2. Enforce JSON Content-Type
    const contentType =
      typeof req.headers['content-type'] === 'string'
        ? req.headers['content-type'].toLowerCase()
        : '';
    if (!contentType.includes('application/json')) {
      return res.status(415).json({
        ok: false,
        error: 'Content-Type must be application/json.',
      });
    }

    // 3. Reject non-object bodies
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid contact payload.',
      });
    }

    const currentMs = now();
    const clientIp = extractClientIp(req);

    // 4. Reject IPs already throttled for repeated spam trap hits
    const activeStrike = spamStrikes.get(clientIp);
    if (activeStrike && currentMs < activeStrike.resetAt && activeStrike.count >= spamBlockThreshold) {
      const retryAfterSec = Math.max(1, Math.ceil((activeStrike.resetAt - currentMs) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        ok: false,
        error: 'Submission temporarily blocked due to suspicious activity.',
        retryAfterSec,
      });
    }

    // 5. Evaluate spam heuristics & honeypot traps
    const assessment = assessSpamRisk(
      req.body as Record<string, unknown>,
      currentMs,
      minSubmitTimeMs
    );
    if (assessment.isSpam) {
      const strikes = recordSpamStrike(clientIp, currentMs);
      if (strikes >= spamBlockThreshold) {
        const retryAfterSec = Math.max(1, Math.ceil(spamBlockWindowMs / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        return res.status(429).json({
          ok: false,
          error: 'Submission temporarily blocked due to suspicious activity.',
          retryAfterSec,
        });
      }
      // Return silent 200 to avoid tipping off automated bots
      return res.status(200).json({ ok: true, deliveredVia: 'accepted' });
    }

    // 6. Deduplicate identical message bursts within 10 minutes
    const emailRaw = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const msgRaw = typeof req.body.message === 'string' ? req.body.message.trim().toLowerCase() : '';
    if (emailRaw && msgRaw) {
      const fingerprint = crypto
        .createHash('sha256')
        .update(`${clientIp}|${emailRaw}|${msgRaw}`)
        .digest('hex')
        .slice(0, 24);
      const seen = recentFingerprints.get(fingerprint);
      if (seen && currentMs < seen.expiresAt) {
        return res.status(200).json({
          ok: true,
          deliveredVia: 'deduplicated',
          message: 'Your message was already received recently.',
        });
      }
      pruneMapIfNeeded(recentFingerprints, currentMs, maxTrackedEntries);
      recentFingerprints.set(fingerprint, { expiresAt: currentMs + dedupeWindowMs });
    }

    res.locals.contactSecurityPassed = true;
    return next();
  };

  return {
    middleware,
    clear: () => {
      spamStrikes.clear();
      recentFingerprints.clear();
    },
  };
}

export const defaultIpRateLimiter = createIpRateLimiter();
export const defaultSpamProtection = createSpamProtectionMiddleware();

export const contactSecurityMiddleware = [
  defaultIpRateLimiter.middleware,
  defaultSpamProtection.middleware,
];

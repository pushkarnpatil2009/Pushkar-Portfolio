import fs from 'node:fs/promises';
import path from 'node:path';
import type { Request, Response } from 'express';
import { validateContactSubmission } from '../src/lib/contactValidation.ts';
import {
  contactSecurityMiddleware,
  getAllowedContactOrigins,
} from './middleware/contactSecurity.ts';

export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  ip?: string;
  body?: Record<string, unknown>;
}

export interface ApiResponse {
  locals?: Record<string, unknown>;
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  json(payload: unknown): void;
  end(): void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 6500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function persistInquiry(entry: {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  deliveredVia: string;
}) {
  try {
    const dir = path.resolve(process.cwd(), 'data');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'inquiries.ndjson'), `${JSON.stringify(entry)}\n`, 'utf8');
  } catch {
    // Non-fatal on read-only serverless filesystems
  }
}

async function runMiddlewareChain(req: ApiRequest, res: ApiResponse): Promise<boolean> {
  if (!res.locals) {
    res.locals = {};
  }
  if (res.locals.contactSecurityPassed) {
    return true;
  }

  for (const mw of contactSecurityMiddleware) {
    let proceeded = false;
    await new Promise<void>((resolve) => {
      mw(req as unknown as Request, res as unknown as Response, () => {
        proceeded = true;
        resolve();
      });
      // Middleware terminated the response directly without calling next()
      if (!proceeded) {
        resolve();
      }
    });
    if (!proceeded) {
      return false;
    }
  }
  return true;
}

export default async function contactHandler(req: ApiRequest, res: ApiResponse) {
  const originHeader =
    typeof req.headers.origin === 'string' ? req.headers.origin.replace(/\/+$/, '') : '';
  const hostHeader = typeof req.headers.host === 'string' ? req.headers.host : undefined;
  const allowedOrigins = getAllowedContactOrigins(hostHeader);

  if (originHeader && allowedOrigins.has(originHeader)) {
    res.setHeader('Access-Control-Allow-Origin', originHeader);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  // Run IP rate limit + spam protection middleware when invoked outside Express router
  const passedSecurity = await runMiddlewareChain(req, res);
  if (!passedSecurity) {
    return;
  }

  const validation = validateContactSubmission(req.body ?? {});

  // Silently accept honeypot traps without delivering or failing
  if (validation.isSpam) {
    return res.status(200).json({ ok: true, deliveredVia: 'accepted' });
  }

  if (!validation.ok || !validation.data) {
    return res.status(400).json({
      ok: false,
      error: 'Please check the highlighted fields.',
      errors: validation.errors,
    });
  }

  const { name, email, subject, message } = validation.data;
  const inquiryId = `inq_${Date.now().toString(36)}`;
  const createdAt = new Date().toISOString();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'officialpushkar09@gmail.com';

  // 1. Resend email delivery (if configured)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const fromAddr =
        process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
      const resendRes = await fetchWithTimeout('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
          html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><hr/><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
        }),
      });

      if (resendRes.ok) {
        await persistInquiry({
          id: inquiryId,
          name,
          email,
          subject,
          message,
          createdAt,
          deliveredVia: 'resend',
        });
        return res.status(200).json({
          ok: true,
          id: inquiryId,
          deliveredVia: 'email',
          message: `Message sent directly to ${toEmail}.`,
        });
      }
    } catch {
      // Fall through to webhook / server inbox
    }
  }

  // 2. Webhook / Formspree server relay (if configured)
  const relayUrl =
    process.env.CONTACT_WEBHOOK_URL?.trim() || process.env.FORMSPREE_ENDPOINT?.trim();
  if (relayUrl) {
    try {
      const relayRes = await fetchWithTimeout(relayUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          id: inquiryId,
          name,
          email,
          subject,
          message,
          createdAt,
        }),
      });

      if (relayRes.ok) {
        await persistInquiry({
          id: inquiryId,
          name,
          email,
          subject,
          message,
          createdAt,
          deliveredVia: 'webhook',
        });
        return res.status(200).json({
          ok: true,
          id: inquiryId,
          deliveredVia: 'webhook',
          message: 'Message delivered! Pushkar will respond shortly.',
        });
      }
    } catch {
      // Fall through to server inbox persistence
    }
  }

  // 3. Best-effort local inbox fallback. Hosts with ephemeral filesystems may not retain this data across restarts.
  await persistInquiry({
    id: inquiryId,
    name,
    email,
    subject,
    message,
    createdAt,
    deliveredVia: 'inbox',
  });

  return res.status(200).json({
    ok: true,
    id: inquiryId,
    deliveredVia: 'inbox',
    message: `Message accepted by the temporary server inbox (${inquiryId}). For reliable delivery, also use the pre-filled Gmail draft below.`,
  });
}

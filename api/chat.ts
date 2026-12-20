import { getBuddyReply } from '../src/lib/buddy.ts';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://pushkar-patil.onrender.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const SYSTEM_FACTS =
  "You are Pushkar Patil's portfolio assistant. Answer only from his verified portfolio facts, briefly, in third person or first person as appropriate; if unknown, say so. Facts: Pushkar Patil is a first-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune (2026–Present). He scored 91% in Class X (Maharashtra State Board, 2024) and 75% in Class XII (Maharashtra State Board, 2026). Featured project: Pushkar Career OS (AI-enabled career/study PWA workspace; its source workspace is private, so do not provide a public repository link), plus a Coming Soon project slot in active development. He is currently exploring internship opportunities and has no corporate internships listed yet. He has 27 listed certificates/badges (Google, TCS iON / IndiaAI Mission, NIELIT, Intel, Microsoft, Unstop, Zeal College, IDC ZCOER, CampusCrew), GitHub Student Developer Pack access, published 'Level Up Your Life: How AI Became My Personal Productivity Multiplier' on LinkedIn Pulse, and can be reached at officialpushkar09@gmail.com.";

interface ChatRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  ip?: string;
  body?: { question?: unknown };
}

interface ChatResponse {
  setHeader(name: string, value: string): void;
  status(code: number): ChatResponse;
  json(payload: unknown): void;
  end(): void;
}

function getAllowedOrigins(hostHeader?: string): Set<string> {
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
    allowed.add(`https://${hostHeader}`);
    allowed.add(`http://${hostHeader}`);
  }

  return allowed;
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req: ChatRequest, res: ChatResponse) {
  const originHeader =
    typeof req.headers.origin === 'string' ? req.headers.origin.replace(/\/+$/, '') : '';
  const hostHeader = typeof req.headers.host === 'string' ? req.headers.host : undefined;
  const allowedOrigins = getAllowedOrigins(hostHeader);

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
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Rate limiting: 20 requests per IP per hour
  const forwarded = req.headers['x-forwarded-for'];
  const forwardedIp = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const ip =
    req.ip || forwardedIp?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();

  if (rateLimitMap.size > 1000) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now >= value.resetAt) rateLimitMap.delete(key);
    }
  }

  const entry = rateLimitMap.get(ip);
  if (entry && now < entry.resetAt) {
    if (entry.count >= 20) {
      return res.status(429).json({ error: 'Rate limit exceeded' });
    }
    entry.count += 1;
  } else {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
  }

  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  if (!question || question.length > 500) {
    return res.status(400).json({ error: 'Question must be 1-500 characters' });
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const response = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_FACTS }] },
            contents: [{ role: 'user', parts: [{ text: question }] }],
            generationConfig: { maxOutputTokens: 250, temperature: 0.3 },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) {
          return res.status(200).json({ reply, source: 'gemini' });
        }
      }
    } catch {
      // Fall through to Anthropic or deterministic portfolio reply
    }
  }

  const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (anthropicKey) {
    try {
      const response = await fetchWithTimeout('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': anthropicKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-3-5-haiku-latest',
          max_tokens: 250,
          system: SYSTEM_FACTS,
          messages: [{ role: 'user', content: question }],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data?.content?.[0]?.text?.trim();
        if (reply) {
          return res.status(200).json({ reply, source: 'anthropic' });
        }
      }
    } catch {
      // Fall through to deterministic portfolio reply
    }
  }

  return res.status(200).json({ reply: getBuddyReply(question), source: 'portfolio' });
}

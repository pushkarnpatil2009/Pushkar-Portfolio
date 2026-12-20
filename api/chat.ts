const DEFAULT_ALLOWED_ORIGINS = [
  'https://pushkar-patil.onrender.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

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

  const envOrigins = [
    process.env.ALLOWED_ORIGIN,
    process.env.RENDER_EXTERNAL_URL,
  ];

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

export default async function handler(req: ChatRequest, res: ChatResponse) {
  const originHeader =
    typeof req.headers.origin === 'string'
      ? req.headers.origin.replace(/\/+$/, '')
      : '';
  const hostHeader =
    typeof req.headers.host === 'string' ? req.headers.host : undefined;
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

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(501).json({ error: 'LLM mode not configured' });
  }

  // Rate limiting: 20 requests per IP per hour
  const forwarded = req.headers['x-forwarded-for'];
  const forwardedIp = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const ip =
    req.ip ||
    forwardedIp?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';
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

  const question =
    typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  if (!question || question.length > 500) {
    return res.status(400).json({ error: 'Question must be 1-500 characters' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-haiku-latest',
        max_tokens: 250,
        system:
          "You are Pushkar Patil's portfolio assistant. Answer only from his verified portfolio facts, briefly, in third person or first person as appropriate; if unknown, say so. Facts: Pushkar Patil is a first-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune (2026–Present). He scored 91% in Class X (Maharashtra State Board, 2024) and 75% in Class XII (Maharashtra State Board, 2026). Featured project: Pushkar Career OS (AI-enabled career/study PWA workspace at https://pushkarpatil09.ai.studio, GitHub https://github.com/pushkarnpatil2009/MAKE), plus a Coming Soon project slot in active development. He is currently exploring internship opportunities and has no corporate internships listed yet. He has 27 listed certificates/badges (Google, TCS iON / IndiaAI Mission, NIELIT, Intel, Microsoft, Unstop, Zeal College, IDC ZCOER, CampusCrew), GitHub Student Developer Pack access, and published 'Level Up Your Life: How AI Became My Personal Productivity Multiplier' on LinkedIn Pulse.",
        messages: [{ role: 'user', content: question }],
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Upstream error' });
    }

    const data = await response.json();
    const reply = data?.content?.[0]?.text || '';
    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

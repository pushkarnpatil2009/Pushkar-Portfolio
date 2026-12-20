const ALLOWED_ORIGIN = 'https://pushkar-patil-ai-ml-engineer-builde.vercel.app';
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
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
  const ip =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';
  const now = Date.now();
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
          "You are Pushkar Patil's portfolio assistant. Answer only from his portfolio facts, briefly, in first person; if unknown, say so. Pushkar Patil is a first-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune.",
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

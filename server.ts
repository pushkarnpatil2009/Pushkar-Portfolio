import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import chatHandler from './api/chat.ts';
import contactHandler from './api/contact.ts';
import { contactSecurityMiddleware } from './api/middleware/contactSecurity.ts';
import { generateResumePdfBytes } from './src/lib/resumePdf.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();

  // Respect X-Forwarded-* headers behind Render's reverse proxy
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Baseline security headers (preserve iframe embed compatibility)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Render health check endpoint
  app.get('/healthz', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      uptimeSec: Math.round(process.uptime()),
      contactEmailConfigured: Boolean(
        process.env.RESEND_API_KEY ||
          process.env.CONTACT_WEBHOOK_URL ||
          process.env.FORMSPREE_ENDPOINT
      ),
    });
  });

  // One-click PDF resume download route
  app.get('/api/resume.pdf', (_req: Request, res: Response) => {
    try {
      const pdfBytes = generateResumePdfBytes();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="Pushkar_Patil_Resume.pdf"');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.status(200).send(Buffer.from(pdfBytes));
    } catch {
      res.status(500).json({ error: 'Unable to generate resume PDF' });
    }
  });

  // Portfolio Contact API endpoint with IP rate limiting & spam protection middleware
  app.all('/api/contact', ...contactSecurityMiddleware, async (req: Request, res: Response) => {
    await contactHandler(req, res);
  });

  // Portfolio AI Buddy API endpoint
  app.all('/api/chat', async (req: Request, res: Response) => {
    await chatHandler(req, res);
  });

  if (isProduction) {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');

    if (!fs.existsSync(indexHtmlPath)) {
      throw new Error(
        `Missing production build at ${indexHtmlPath}. Run "npm run build" before starting in production.`
      );
    }

    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        immutable: true,
        maxAge: '1y',
      })
    );

    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );

    // SPA fallback for non-API GET/HEAD requests
    app.use((req: Request, res: Response, next: NextFunction) => {
      if ((req.method === 'GET' || req.method === 'HEAD') && !req.path.startsWith('/api/')) {
        return res.sendFile(indexHtmlPath);
      }
      return next();
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  // Handle malformed JSON payloads cleanly
  app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body' });
    }
    return next(err);
  });

  const server = app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

# Pushkar Patil — Portfolio

Personal portfolio website for **Pushkar Patil** — B.Tech Artificial Intelligence & Data Science student at Zeal College of Engineering & Research, Pune.

## Features

- **Full-Screen Slide Navigation**: Smooth scroll-snap slides with a right-edge dot indicator and keyboard (`PageUp` / `PageDown` / Arrow) navigation.
- **Projects**: Showcases Pushkar Career OS and Personal Portfolio Website with detail modals and live links.
- **Interactive Skills Arc**: Orbiting skill showcase across Programming, AI & Data Science, Web Development, and Tools & Platforms, paired with highlight stat tiles.
- **Journey Timeline**: Wavy SVG milestone timeline with modal details.
- **Experience**: Chronological horizontal timeline with detail modals (ready for future entries).
- **Certificates Book**: Interactive 3D hardcover book and full-screen lightbox (ready for future certificates).
- **Contact & AI Buddy**: Validated contact form (Formspree + Gmail fallback when configured) and an interactive **AI Buddy** chat widget.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide React, React Icons
- **Server**: Express (Node.js)
- **Deployment**: Render (`render.yaml`) / Vercel

## Local Development

```bash
npm install
npm run dev
```

## Build & Production Start

```bash
npm run build
NODE_ENV=production npm start
```

## Deploy on Render

1. Push this repository to GitHub.
2. In the Render dashboard, click **New + → Blueprint** and select the repository (Render automatically detects `render.yaml`), **or** create a **Web Service** manually with:
   - **Runtime**: `Node`
   - **Build Command**: `npm install --include=dev && npm run build`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/healthz`
3. Optional environment variables (for LLM mode in AI Buddy):
   - `NODE_ENV=production`
   - `VITE_BUDDY_LLM=true`
   - `ANTHROPIC_API_KEY=<your-anthropic-key>`


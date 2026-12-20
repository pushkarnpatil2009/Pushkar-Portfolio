<div align="center">

# PUSHKAR PATIL

### AI & DATA SCIENCE • SOFTWARE DEVELOPMENT • PRODUCT BUILDING

**A cinematic personal portfolio built to present my work, technical learning journey, and projects.**

<br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-8B0D1A?style=for-the-badge&logo=vercel&logoColor=white)](https://pushkar-patil.onrender.com/)
[![GitHub](https://img.shields.io/badge/GitHub-pushkarnpatil2009-181717?style=for-the-badge&logo=github)](https://github.com/pushkarnpatil2009)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/pushkar-patil-229b6b40b/)

</div>

---

## Overview

This repository contains the source code for my personal portfolio website.

The portfolio is designed as a focused introduction to my background, current technical interests, selected projects, learning journey, and ways to connect. It uses a cinematic dark visual direction with restrained deep-red accents, editorial typography, smooth transitions, and interactive sections.

I am a B.Tech student in **Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune**. I use this portfolio to document my progress as I learn, experiment, and build practical software.

> The portfolio is an evolving project. Its content and features may change as I complete new work and gain experience.

---

## Live Website

**Visit:** [https://pushkar-patil.onrender.com/](https://pushkar-patil.onrender.com/)

The public portfolio is the primary place to explore the current presentation. This repository contains the implementation. The separate Pushkar Career OS workspace is not linked as a public source repository.

---

## Features

| Area | Description |
|---|---|
| Hero & Introduction | Personal introduction, animated role labels, and profile links |
| Projects | Featured project cards with descriptions, technologies, and repository links |
| Skills | Interactive categorized skills presentation |
| Learning Journey | Timeline of academic and development milestones |
| Experience | Structured space for professional experience and future opportunities |
| Certificates | Visual certificate gallery with detail views |
| AI Buddy | Portfolio assistant that answers questions using local portfolio data, with an optional server-side AI route |
| Contact | Contact pathways and a validated contact form when configured |
| Responsive Design | Layouts designed for desktop, tablet, and mobile screens |
| Motion & Navigation | Smooth transitions and keyboard-friendly section navigation |

### Featured Project

**Pushkar Career OS** — a personal AI-enabled productivity, academic planning, and career management workspace.

The portfolio presents this project through a summary and available project media. Its private or authenticated workspace is not represented as a publicly accessible live demo.

---

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- React Icons
- Lenis

**Server & Runtime**
- Node.js
- Express
- TypeScript

**Development & Deployment**
- Bun 1.4.5
- Node.js 22.24.0 or later
- Git and GitHub
- GitHub Actions
- Render
- Render Blueprint

---

## Getting Started

### Prerequisites

- Node.js **22.18.0 or later**
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pushkarnpatil2009/Pushkar-Portfolio.git
cd Pushkar-Portfolio
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Copy the example environment file:

**macOS / Linux**
```bash
cp .env.example .env
```

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

Available variables:

| Variable | Purpose |
|---|---|
| `PORT` | Local Express server port |
| `VITE_BUDDY_LLM` | Set to `true` to enable the optional server-side AI Buddy route; otherwise local responses are used |
| `GEMINI_API_KEY` | Optional server-side key for Gemini-powered AI Buddy replies |
| `ANTHROPIC_API_KEY` | Optional server-side key for Anthropic-powered replies |
| `ALLOWED_ORIGIN` | Optional origin restriction for the server and API routes |
| `RESEND_API_KEY` | Optional Resend API key for contact-form email delivery |
| `RESEND_FROM_EMAIL` | Verified sender address used by Resend |
| `CONTACT_TO_EMAIL` | Inbox that receives contact-form submissions |
| `CONTACT_WEBHOOK_URL` | Optional webhook destination for contact submissions |
| `FORMSPREE_ENDPOINT` | Optional Formspree relay endpoint (used when no webhook is set) |

The default AI Buddy experience uses local portfolio data and does not require an API key. The optional LLM route requires a valid server-side provider key.

**Never place private API keys in frontend code, commit real credentials, or use a `VITE_*` variable for secrets.**

### 4. Start the development server

```bash
npm run dev
```

Open the local address printed in the terminal.

### 5. Create a production build

```bash
npm run build
```

### 6. Start the production server

```bash
npm start
```

---

## Project Structure

```text
Pushkar-Portfolio/
├── .github/
│   └── workflows/       # Automated build workflow
├── api/
│   └── chat.ts          # Optional server-side AI Buddy endpoint
├── public/
│   ├── assets/          # Portfolio images and certificate media
│   └── ...              # Static files and icons
├── scripts/             # Project utility scripts
├── src/
│   ├── components/      # Reusable interface components
│   ├── data/            # Portfolio content and configuration
│   ├── lib/             # Local assistant and helper logic
│   ├── styles/          # Global and component styling
│   └── ...              # Application source
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── render.yaml
├── server.ts
├── tsconfig.json
└── vite.config.ts
```

---

## AI Buddy

The portfolio includes an interactive assistant that helps visitors explore the information presented on the website.

- Uses portfolio configuration as its local knowledge source.
- Can answer questions about projects, education, skills, certificates, and contact information.
- Includes suggested questions and formatted links.
- Works with local responses by default.
- Can optionally use a server-side AI endpoint when explicitly configured.

The local assistant is a curated, rule-based portfolio helper; it should not be described as a general-purpose autonomous AI agent.

---

## Deployment

The repository includes a Render Blueprint at `render.yaml`.

Typical Render configuration:

| Setting | Value |
|---|---|
| Runtime | Node |
| Build command | `npm install --include=dev && npm run build` |
| Start command | `npm start` |
| Health check | `/healthz` |

To deploy:

1. Import this GitHub repository into Render.
2. Configure the service using the repository's Blueprint.
3. Add only the environment variables required for the selected features.
4. Deploy and verify the health endpoint and portfolio in a browser.

The repository includes a Render Blueprint. Configure any additional hosting provider separately using its current deployment requirements.

---

## Automated Build

A GitHub Actions workflow is included to install dependencies and run the production build when source files are updated on `main`.

The workflow checks the source with TypeScript and creates a production build in `dist/`. The generated output is deployment material, not the primary source of truth.

---

## Project Configuration

Portfolio content is maintained in:

`src/data/portfolioData.ts`

This keeps the main personal information, project descriptions, education, skills, certificates, and links in a centralized location.

When updating the portfolio, prefer editing the source files under `src/` and the static assets under `public/`, rather than editing generated build output.

---

## Privacy & Security

This repository is intended to contain application source code and non-sensitive public portfolio content.

- Keep real API credentials in local environment files or hosting-provider secrets.
- Do not commit `.env` files containing real values.
- Do not expose server-side secrets through client-side variables.
- Review personal data and uploaded assets before making the repository public.
- Keep production build output and installed dependencies out of source control.

---

## Roadmap

Potential future improvements include:

- More project case studies and demonstrations
- Improved certificate browsing and verification
- Additional technical writing and build notes
- Accessibility and performance refinements
- Expanded AI Buddy capabilities
- Further responsive design improvements

Roadmap items are intentions, not claims that the features are already implemented.

---

## About Me

**Pushkar Patil**  
B.Tech — Artificial Intelligence & Data Science  
Zeal College of Engineering & Research, Pune

I am interested in Artificial Intelligence, Machine Learning, Python, Data Science, and building useful web applications. I enjoy learning by experimenting with technologies and turning ideas into working projects.

- **GitHub:** [pushkarnpatil2009](https://github.com/pushkarnpatil2009)
- **LinkedIn:** [Pushkar Patil](https://www.linkedin.com/in/pushkar-patil-229b6b40b/)
- **Portfolio:** [pushkar-patil.onrender.com](https://pushkar-patil.onrender.com/)

---

<div align="center">

**Designed and developed by Pushkar Patil**

*Learn continuously. Build thoughtfully. Improve every iteration.*

</div>

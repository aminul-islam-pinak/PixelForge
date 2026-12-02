# PixelForge — AI Image Annotation & E-commerce Solutions

> **Precision in Every Pixel. Excellence in Every Project.**

PixelForge is structured with a clear separation between its **Frontend** (`src/`) and **Backend** (`backend/` + `server.ts`), running together cleanly through a unified Express server.

## Separated Architecture Overview

```
├── backend/                     # Dedicated Express Backend
│   ├── config/env.ts            # Environment variable loader
│   ├── data/defaultContent.ts   # Authentic default services, samples, FAQs, articles
│   ├── middleware/
│   │   ├── auth.ts              # scrypt password hashing & HMAC Bearer token auth
│   │   └── rateLimit.ts         # IP-based sliding window rate limiter
│   ├── routes/
│   │   ├── publicRoutes.ts      # GET /api/content, POST /api/quote, POST /api/contact
│   │   └── adminRoutes.ts       # Protected CMS & inquiry management endpoints
│   ├── services/email.ts        # Resend API & Nodemailer SMTP transactional delivery
│   ├── storage/store.ts         # Atomic JSON file persistence (backend/data/db.json)
│   ├── types/index.ts           # Backend domain types
│   ├── validation/schemas.ts    # Zod validation & file upload rules
│   └── app.ts                   # Express assembly, /robots.txt, /sitemap.xml
├── src/                         # Dedicated React + Tailwind Frontend
│   ├── api/client.ts            # Typed frontend API client
│   ├── assets/images/           # Generated visual assets
│   ├── components/              # Reusable UI sections, SVG showcase, Before/After slider
│   ├── lib/router.tsx           # History API router & per-page SEO metadata updater
│   ├── pages/                   # Home, About, Services, Service Detail, Portfolio, Blog, Contact, Admin
│   └── types/api.ts             # Frontend TypeScript interfaces
├── server.ts                    # Root server mounting backend + Vite (dev) / dist (prod)
└── .env.example                 # Environment variable template
```

## Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure optional values:
   - `ADMIN_PASSCODE` (or leave empty and claim the admin password on first visit to `/admin`)
   - `RESEND_API_KEY` or `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` for live email forwarding to `md.aminulislampinak@gmail.com`
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build & run production bundle:
   ```bash
   npm run build
   npm run start
   ```

## Deployment Notes

- **Node Hosting (Cloud Run / Render / Railway / VPS)**: Run `npm run build` followed by `npm run start` (`tsx server.ts` on `PORT=3000`).
- **Vercel Deployment**:
  - Frontend (`src/`) builds statically via `vite build` (`dist/`).
  - Backend Express routes (`backend/app.ts`) can be exposed via a Vercel Serverless Function entrypoint (`api/index.ts` exporting `createBackendApp()`) or hosted separately as an Express service with `VITE_API_BASE_URL` configured.

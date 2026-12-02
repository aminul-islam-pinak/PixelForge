import express, { Express, Request, Response, NextFunction } from 'express';
import { env } from './config/env.js';
import publicRoutes from './routes/publicRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { store } from './storage/store.js';

export function createBackendApp(): Express {
  const app = express();

  app.set('trust proxy', true);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // SEO endpoints served dynamically by backend
  app.get('/robots.txt', (_req, res) => {
    const baseUrl = env.appUrl;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /pixelforge_admin\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const baseUrl = env.appUrl;
    const state = store.getState();
    const staticPaths = ['/', '/about', '/services', '/portfolio', '/blog', '/contact'];
    const servicePaths = state.services.map((s) => `/services/${s.slug}`);
    const blogPaths = state.blogPosts.map((b) => `/blog/${b.slug}`);

    const urls = [...staticPaths, ...servicePaths, ...blogPaths]
      .map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`
      )
      .join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  app.use('/api', publicRoutes);
  app.use('/api/admin', adminRoutes);

  // API 404 handler
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  // Safe error boundary (never leaks stack traces)
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    res.status(500).json({ ok: false, error: message });
  });

  return app;
}

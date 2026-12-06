import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Router } from 'express';
import { env } from '../config/env.js';
import {
  extractBearerToken,
  hashPassword,
  needsAdminSetup,
  requireAdmin,
  signAdminToken,
  verifyAdminCredentials,
  verifyAdminToken,
} from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { getUploadsDir, store } from '../storage/store.js';
import {
  adminAuthSchema,
  adminLoginSchema,
  adminPasswordChangeSchema,
  blogUpsertSchema,
  inquiryStatusSchema,
  portfolioUpsertSchema,
  serviceUpsertSchema,
  siteSettingsSchema,
  testimonialUpsertSchema,
} from '../validation/schemas.js';

const router = Router();

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many authentication attempts. Please try again later.',
});

router.get('/status', (req, res) => {
  const token = extractBearerToken(req);
  const authenticated = token ? verifyAdminToken(token) : false;
  const emailProvider = env.resendApiKey
    ? 'Resend API'
    : env.smtpHost && env.smtpUser && env.smtpPass
      ? 'SMTP'
      : 'Not Configured';

  res.json({
    ok: true,
    needsSetup: needsAdminSetup(),
    configuredViaEnv: Boolean(env.adminPasscode),
    authenticated,
    emailConfigured: emailProvider !== 'Not Configured',
    emailProvider,
  });
});

router.post('/setup', authLimiter, (req, res) => {
  if (!needsAdminSetup()) {
    res.status(409).json({
      ok: false,
      error: 'Admin password has already been claimed or configured via environment settings.',
    });
    return;
  }

  const parsed = adminAuthSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid password.',
    });
    return;
  }

  const hash = hashPassword(parsed.data.password);
  store.update((draft) => {
    draft.adminUsername = parsed.data.username;
    draft.adminPasswordHash = hash;
  });

  const token = signAdminToken();
  res.status(201).json({ ok: true, token });
});

router.post('/login', authLimiter, (req, res) => {
  if (needsAdminSetup()) {
    res.status(400).json({
      ok: false,
      error: 'Admin account is not configured yet. Please complete first-run setup.',
    });
    return;
  }

  const parsed = adminLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Username and password are required.',
    });
    return;
  }

  if (!verifyAdminCredentials(parsed.data.username, parsed.data.password)) {
    res.status(401).json({ ok: false, error: 'Incorrect admin username or password.' });
    return;
  }

  const token = signAdminToken();
  res.json({ ok: true, token });
});

// Protected routes below
router.use(requireAdmin);

router.post('/change-password', (req, res) => {
  if (env.adminPasscode) {
    res.status(400).json({
      ok: false,
      error: 'Admin credentials are managed via ADMIN_PASSCODE in server environment secrets.',
    });
    return;
  }
  const parsed = adminPasswordChangeSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Password must be at least 8 characters.',
    });
    return;
  }
  const hash = hashPassword(parsed.data.password);
  store.update((draft) => {
    draft.adminPasswordHash = hash;
  });
  res.json({ ok: true });
});

router.get('/inquiries', (_req, res) => {
  const state = store.getState();
  res.json({
    ok: true,
    quotes: state.quotes,
    contacts: state.contacts,
  });
});

router.get('/quotes/:id/attachment', (req, res) => {
  const quote = store.getState().quotes.find((q) => q.id === req.params.id);
  if (!quote || !quote.attachment?.storedName) {
    res.status(404).json({ ok: false, error: 'Attachment file is not available.' });
    return;
  }

  const uploadsDir = path.resolve(getUploadsDir());
  const safeFile = path.basename(quote.attachment.storedName);
  const resolvedPath = path.resolve(uploadsDir, safeFile);

  if (!resolvedPath.startsWith(`${uploadsDir}${path.sep}`) || !fs.existsSync(resolvedPath)) {
    res.status(404).json({ ok: false, error: 'Attachment file was not found on server storage.' });
    return;
  }

  res.download(resolvedPath, quote.attachment.originalName);
});

router.patch('/quotes/:id', (req, res) => {
  const parsed = inquiryStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: 'Invalid status value.' });
    return;
  }
  let found = false;
  store.update((draft) => {
    const item = draft.quotes.find((q) => q.id === req.params.id);
    if (item) {
      item.status = parsed.data.status;
      found = true;
    }
  });
  if (!found) {
    res.status(404).json({ ok: false, error: 'Quote inquiry not found.' });
    return;
  }
  res.json({ ok: true });
});

router.patch('/contacts/:id', (req, res) => {
  const parsed = inquiryStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: 'Invalid status value.' });
    return;
  }
  let found = false;
  store.update((draft) => {
    const item = draft.contacts.find((c) => c.id === req.params.id);
    if (item) {
      item.status = parsed.data.status;
      found = true;
    }
  });
  if (!found) {
    res.status(404).json({ ok: false, error: 'Contact message not found.' });
    return;
  }
  res.json({ ok: true });
});

router.put('/settings', (req, res) => {
  const parsed = siteSettingsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid settings payload.',
    });
    return;
  }
  const updated = store.update((draft) => {
    draft.settings = parsed.data;
  });
  res.json({ ok: true, settings: updated.settings });
});

// Services CRUD
router.post('/services', (req, res) => {
  const parsed = serviceUpsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid service data.',
    });
    return;
  }
  const exists = store.getState().services.some((s) => s.slug === parsed.data.slug);
  if (exists) {
    res.status(409).json({ ok: false, error: 'A service with this slug already exists.' });
    return;
  }
  const state = store.update((draft) => {
    draft.services.push(parsed.data);
  });
  res.status(201).json({ ok: true, services: state.services });
});

router.put('/services/:slug', (req, res) => {
  const parsed = serviceUpsertSchema.safeParse({ ...req.body, slug: req.params.slug });
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid service data.',
    });
    return;
  }
  let updated = false;
  const state = store.update((draft) => {
    const idx = draft.services.findIndex((s) => s.slug === req.params.slug);
    if (idx !== -1) {
      draft.services[idx] = parsed.data;
      updated = true;
    }
  });
  if (!updated) {
    res.status(404).json({ ok: false, error: 'Service not found.' });
    return;
  }
  res.json({ ok: true, services: state.services });
});

router.delete('/services/:slug', (req, res) => {
  let removed = false;
  const state = store.update((draft) => {
    const before = draft.services.length;
    draft.services = draft.services.filter((s) => s.slug !== req.params.slug);
    removed = draft.services.length < before;
  });
  if (!removed) {
    res.status(404).json({ ok: false, error: 'Service not found.' });
    return;
  }
  res.json({ ok: true, services: state.services });
});

// Portfolio CRUD
router.post('/portfolio', (req, res) => {
  const parsed = portfolioUpsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid portfolio item.',
    });
    return;
  }
  const newItem = {
    ...parsed.data,
    id: parsed.data.id || `pf_${crypto.randomUUID().slice(0, 8)}`,
  };
  const state = store.update((draft) => {
    draft.portfolio.unshift(newItem);
  });
  res.status(201).json({ ok: true, portfolio: state.portfolio });
});

router.put('/portfolio/:id', (req, res) => {
  const parsed = portfolioUpsertSchema.safeParse({ ...req.body, id: req.params.id });
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid portfolio item.',
    });
    return;
  }
  let found = false;
  const state = store.update((draft) => {
    const idx = draft.portfolio.findIndex((p) => p.id === req.params.id);
    if (idx !== -1) {
      draft.portfolio[idx] = { ...parsed.data, id: req.params.id };
      found = true;
    }
  });
  if (!found) {
    res.status(404).json({ ok: false, error: 'Portfolio item not found.' });
    return;
  }
  res.json({ ok: true, portfolio: state.portfolio });
});

router.delete('/portfolio/:id', (req, res) => {
  let removed = false;
  const state = store.update((draft) => {
    const before = draft.portfolio.length;
    draft.portfolio = draft.portfolio.filter((p) => p.id !== req.params.id);
    removed = draft.portfolio.length < before;
  });
  if (!removed) {
    res.status(404).json({ ok: false, error: 'Portfolio item not found.' });
    return;
  }
  res.json({ ok: true, portfolio: state.portfolio });
});

// Blog CRUD
router.post('/blog', (req, res) => {
  const parsed = blogUpsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid blog article.',
    });
    return;
  }
  const exists = store.getState().blogPosts.some((b) => b.slug === parsed.data.slug);
  if (exists) {
    res.status(409).json({ ok: false, error: 'An article with this slug already exists.' });
    return;
  }
  const state = store.update((draft) => {
    draft.blogPosts.unshift(parsed.data);
  });
  res.status(201).json({ ok: true, blogPosts: state.blogPosts });
});

router.put('/blog/:slug', (req, res) => {
  const parsed = blogUpsertSchema.safeParse({ ...req.body, slug: req.params.slug });
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid blog article.',
    });
    return;
  }
  let found = false;
  const state = store.update((draft) => {
    const idx = draft.blogPosts.findIndex((b) => b.slug === req.params.slug);
    if (idx !== -1) {
      draft.blogPosts[idx] = parsed.data;
      found = true;
    }
  });
  if (!found) {
    res.status(404).json({ ok: false, error: 'Blog post not found.' });
    return;
  }
  res.json({ ok: true, blogPosts: state.blogPosts });
});

router.delete('/blog/:slug', (req, res) => {
  let removed = false;
  const state = store.update((draft) => {
    const before = draft.blogPosts.length;
    draft.blogPosts = draft.blogPosts.filter((b) => b.slug !== req.params.slug);
    removed = draft.blogPosts.length < before;
  });
  if (!removed) {
    res.status(404).json({ ok: false, error: 'Blog post not found.' });
    return;
  }
  res.json({ ok: true, blogPosts: state.blogPosts });
});

// Testimonials CRUD
router.post('/testimonials', (req, res) => {
  const parsed = testimonialUpsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid testimonial.',
    });
    return;
  }
  const item = {
    ...parsed.data,
    id: parsed.data.id || `tm_${crypto.randomUUID().slice(0, 8)}`,
  };
  const state = store.update((draft) => {
    draft.testimonials.unshift(item);
  });
  res.status(201).json({ ok: true, testimonials: state.testimonials });
});

router.put('/testimonials/:id', (req, res) => {
  const parsed = testimonialUpsertSchema.safeParse({ ...req.body, id: req.params.id });
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid testimonial.',
    });
    return;
  }
  let found = false;
  const state = store.update((draft) => {
    const idx = draft.testimonials.findIndex((t) => t.id === req.params.id);
    if (idx !== -1) {
      draft.testimonials[idx] = { ...parsed.data, id: req.params.id };
      found = true;
    }
  });
  if (!found) {
    res.status(404).json({ ok: false, error: 'Testimonial not found.' });
    return;
  }
  res.json({ ok: true, testimonials: state.testimonials });
});

router.delete('/testimonials/:id', (req, res) => {
  let removed = false;
  const state = store.update((draft) => {
    const before = draft.testimonials.length;
    draft.testimonials = draft.testimonials.filter((t) => t.id !== req.params.id);
    removed = draft.testimonials.length < before;
  });
  if (!removed) {
    res.status(404).json({ ok: false, error: 'Testimonial not found.' });
    return;
  }
  res.json({ ok: true, testimonials: state.testimonials });
});

export default router;

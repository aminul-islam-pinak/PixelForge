import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { getUploadsDir, store } from '../storage/store.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import {
  ALLOWED_UPLOAD_EXTENSIONS,
  ALLOWED_UPLOAD_MIME_TYPES,
  contactSubmissionSchema,
  quoteSubmissionSchema,
} from '../validation/schemas.js';
import { dispatchTransactionalEmail, formatEmailHtml } from '../services/email.js';

const router = Router();

const submissionLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 12,
  message: 'Submission rate limit reached. Please try again in a few minutes.',
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB max
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mime = (file.mimetype || '').toLowerCase();
    const mimeAllowed = !mime || ALLOWED_UPLOAD_MIME_TYPES.has(mime);
    if (!ALLOWED_UPLOAD_EXTENSIONS.has(ext) || !mimeAllowed) {
      cb(
        new Error(
          'Unsupported file type. Allowed formats: JPG, PNG, WebP, PDF, XLSX, XLS, DOC, DOCX, ZIP, CSV, JSON, or TXT (max 5 MB).'
        )
      );
      return;
    }
    cb(null, true);
  },
});

function handleUpload(req: Request, res: Response, next: NextFunction): void {
  upload.single('attachment')(req, res, (err: unknown) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({ ok: false, error: 'Attachment exceeds the 5 MB size limit.' });
        return;
      }
      res.status(400).json({ ok: false, error: err.message });
      return;
    }
    if (err instanceof Error) {
      res.status(400).json({ ok: false, error: err.message });
      return;
    }
    next();
  });
}

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'pixelforge-backend', timestamp: new Date().toISOString() });
});

router.get('/content', (_req, res) => {
  const state = store.getState();
  res.json({
    ok: true,
    data: {
      settings: state.settings,
      services: state.services,
      portfolio: state.portfolio,
      blogPosts: state.blogPosts,
      testimonials: state.testimonials,
      faqs: state.faqs,
    },
  });
});

router.post('/quote', submissionLimiter, handleUpload, async (req, res) => {
  const parsed = quoteSubmissionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid quote form submission.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const data = parsed.data;
  if (data.website.trim().length > 0) {
    res.status(400).json({ ok: false, error: 'Spam verification failed.' });
    return;
  }

  const inquiryId = `qt_${crypto.randomUUID().slice(0, 8)}`;
  const file = req.file;
  const safeOriginalName = file
    ? path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_') || 'attachment.bin'
    : undefined;

  let storedName: string | undefined;
  if (file && safeOriginalName) {
    try {
      const candidateName = `${inquiryId}_${safeOriginalName}`;
      const uploadsDir = getUploadsDir();
      const targetPath = path.join(uploadsDir, candidateName);
      fs.writeFileSync(targetPath, file.buffer);
      storedName = candidateName;
    } catch (err) {
      console.error('Failed to persist quote attachment:', err);
    }
  }

  const emailResult = await dispatchTransactionalEmail({
    subject: `[PixelForge Quote] ${data.service} — ${data.fullName}`,
    replyTo: data.email,
    textBody: [
      `New Quote Request via PixelForge`,
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Company: ${data.companyName || 'Not specified'}`,
      `Service: ${data.service}`,
      `Budget: ${data.budget || 'Not specified'}`,
      `Deadline: ${data.deadline || 'Not specified'}`,
      `Attachment: ${safeOriginalName || 'None'}`,
      ``,
      `Project Description:`,
      data.description,
    ].join('\n'),
    htmlBody: formatEmailHtml('New Project Quote Request', [
      ['Full Name', data.fullName],
      ['Email Address', data.email],
      ['Company', data.companyName || 'Not specified'],
      ['Requested Service', data.service],
      ['Estimated Budget', data.budget || 'Not specified'],
      ['Expected Deadline', data.deadline || 'Not specified'],
      ['Attachment', safeOriginalName || 'None'],
      ['Project Description', data.description],
    ]),
    attachment:
      file && safeOriginalName
        ? {
            filename: safeOriginalName,
            content: file.buffer,
            contentType: file.mimetype || 'application/octet-stream',
          }
        : undefined,
  });

  store.update((draft) => {
    draft.quotes.unshift({
      id: inquiryId,
      fullName: data.fullName,
      email: data.email,
      companyName: data.companyName || undefined,
      service: data.service,
      description: data.description,
      budget: data.budget || undefined,
      deadline: data.deadline || undefined,
      attachment:
        file && safeOriginalName
          ? {
              originalName: safeOriginalName,
              storedName,
              mimeType: file.mimetype || 'application/octet-stream',
              sizeBytes: file.size,
            }
          : undefined,
      emailDelivered: emailResult.delivered,
      emailProvider: emailResult.provider,
      status: 'new',
      createdAt: new Date().toISOString(),
    });
  });

  res.status(201).json({
    ok: true,
    id: inquiryId,
    savedToInbox: true,
    emailDelivered: emailResult.delivered,
    emailProvider: emailResult.provider,
    emailNotice: emailResult.delivered
      ? 'Your quote request and any attached file have been delivered via email and saved in our portal.'
      : 'Your quote request and attached file have been securely saved in the PixelForge portal for review.',
  });
});

router.post('/contact', submissionLimiter, async (req, res) => {
  const parsed = contactSubmissionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid contact message.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const data = parsed.data;
  if (data.website.trim().length > 0) {
    res.status(400).json({ ok: false, error: 'Spam verification failed.' });
    return;
  }

  const emailResult = await dispatchTransactionalEmail({
    subject: `[PixelForge Contact] ${data.subject}`,
    replyTo: data.email,
    textBody: [
      `New Contact Message via PixelForge`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      ``,
      `Message:`,
      data.message,
    ].join('\n'),
    htmlBody: formatEmailHtml('New Contact Message', [
      ['Name', data.name],
      ['Email', data.email],
      ['Subject', data.subject],
      ['Message', data.message],
    ]),
  });

  const messageId = `msg_${crypto.randomUUID().slice(0, 8)}`;
  store.update((draft) => {
    draft.contacts.unshift({
      id: messageId,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      emailDelivered: emailResult.delivered,
      emailProvider: emailResult.provider,
      status: 'new',
      createdAt: new Date().toISOString(),
    });
  });

  res.status(201).json({
    ok: true,
    id: messageId,
    savedToInbox: true,
    emailDelivered: emailResult.delivered,
    emailProvider: emailResult.provider,
    emailNotice: emailResult.delivered
      ? 'Your message has been delivered via email and saved in our portal.'
      : 'Your message has been securely saved in the PixelForge portal for review.',
  });
});

export default router;

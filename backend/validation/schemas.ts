import { z } from 'zod';

const safeHttpUrl = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith('/')) return !val.startsWith('//');
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: 'URL must use http, https, or a relative path.' }
  );

export const quoteSubmissionSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(180),
  companyName: z.string().trim().max(140).optional().default(''),
  service: z.string().trim().min(2, 'Please select a service.').max(120),
  description: z
    .string()
    .trim()
    .min(15, 'Please share a brief description of your project (at least 15 characters).')
    .max(4000),
  budget: z.string().trim().max(80).optional().default(''),
  deadline: z.string().trim().max(80).optional().default(''),
  website: z.string().max(200).optional().default(''), // Honeypot field
});

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(180),
  subject: z.string().trim().min(3, 'Please enter a subject.').max(180),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter a message of at least 10 characters.')
    .max(4000),
  website: z.string().max(200).optional().default(''), // Honeypot field
});

export const adminAuthSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters.')
    .max(60)
    .regex(/^[a-zA-Z0-9_.-]+$/, 'Username may only contain letters, numbers, underscores, dots, or hyphens.'),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

export const adminLoginSchema = z.object({
  username: z.string().trim().min(1, 'Admin username is required.').max(60),
  password: z.string().min(1, 'Admin password is required.').max(128),
});

export const adminPasswordChangeSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(['new', 'reviewed', 'archived']),
});

export const siteSettingsSchema = z.object({
  brandName: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(4).max(160),
  contactEmail: z.string().trim().email().max(180),
  upworkUrl: z
    .string()
    .trim()
    .url()
    .refine((u) => u.startsWith('https://') || u.startsWith('http://'), 'Invalid Upwork URL'),
  linkedinUrl: safeHttpUrl.optional().default('https://www.linkedin.com/in/md-aminul-islam-pinak'),
  whatsappNumber: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s()-]*$/, 'WhatsApp number may only contain digits and + ( ) -'),
  freelancerName: z.string().trim().min(2).max(100),
  freelancerTitle: z.string().trim().min(4).max(160),
  freelancerBio: z.string().trim().min(10).max(800),
  freelancerAvatarUrl: safeHttpUrl,
});

export const serviceUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  title: z.string().trim().min(2).max(100),
  category: z.enum(['ai-annotation', 'ecommerce']),
  categoryLabel: z.string().trim().min(2).max(80),
  shortDescription: z.string().trim().min(10).max(320),
  fullDescription: z.string().trim().min(20).max(2000),
  iconName: z.string().trim().min(2).max(50),
  deliverables: z.array(z.string().trim().min(2).max(160)).min(1).max(10),
  formatsOrPlatforms: z.array(z.string().trim().min(1).max(80)).min(1).max(10),
  useCases: z.array(z.string().trim().min(2).max(160)).min(1).max(10),
  qaStandard: z.string().trim().min(5).max(320),
});

export const portfolioUpsertSchema = z.object({
  id: z.string().trim().min(2).max(80).optional(),
  title: z.string().trim().min(3).max(140),
  category: z.enum([
    'AI Image Annotation',
    'Object Detection',
    'Image Segmentation',
    'E-commerce Product Listing',
    'Product Image Editing',
  ]),
  sampleLabel: z.string().trim().min(2).max(60),
  summary: z.string().trim().min(10).max(600),
  imageUrl: safeHttpUrl.refine((val) => Boolean(val), 'Image URL is required'),
  secondaryImageUrl: safeHttpUrl.optional(),
  deliverableFormat: z.string().trim().min(2).max(100),
  focusAreas: z.array(z.string().trim().min(2).max(60)).min(1).max(6),
});

export const blogUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  title: z.string().trim().min(5).max(180),
  category: z.enum([
    'AI Image Annotation',
    'Computer Vision',
    'E-commerce Tips',
    'Shopify',
    'Amazon Product Listing',
    'Product Image Optimization',
  ]),
  excerpt: z.string().trim().min(15).max(400),
  content: z.array(z.string().trim().min(10).max(4000)).min(1).max(20),
  publishedAt: z.string().trim().min(3).max(40),
  readTime: z.string().trim().min(3).max(30),
  featured: z.boolean().optional(),
  seoTitle: z.string().trim().min(5).max(140),
  seoDescription: z.string().trim().min(15).max(240),
});

export const testimonialUpsertSchema = z.object({
  id: z.string().trim().min(2).max(80).optional(),
  quote: z.string().trim().min(10).max(600),
  clientName: z.string().trim().min(2).max(100),
  clientRole: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(100),
  isPlaceholder: z.boolean(),
});

export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'application/x-pdf',
  'application/zip',
  'application/x-zip-compressed',
  'application/octet-stream',
  'text/csv',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/json',
  'text/plain',
]);

export const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.pdf',
  '.zip',
  '.csv',
  '.xlsx',
  '.xls',
  '.doc',
  '.docx',
  '.json',
  '.txt',
]);

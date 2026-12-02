import crypto from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config();

// Ephemeral in-memory fallback for session signing when SESSION_SECRET isn't provided.
const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  appUrl: (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, ''),
  adminUsername: process.env.ADMIN_USERNAME?.trim() || '',
  adminPasscode: process.env.ADMIN_PASSCODE?.trim() || '',
  sessionSecret: process.env.SESSION_SECRET?.trim() || EPHEMERAL_SECRET,
  contactRecipientEmail:
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'md.aminulislampinak@gmail.com',
  resendApiKey: process.env.RESEND_API_KEY?.trim() || '',
  smtpHost: process.env.SMTP_HOST?.trim() || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER?.trim() || '',
  smtpPass: process.env.SMTP_PASS?.trim() || '',
  smtpFrom: process.env.SMTP_FROM?.trim() || 'PixelForge <noreply@pixelforge.studio>',
};

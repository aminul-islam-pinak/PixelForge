import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { store } from '../storage/store.js';

export interface EmailAttachmentPayload {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface EmailDispatchPayload {
  subject: string;
  replyTo: string;
  textBody: string;
  htmlBody: string;
  attachment?: EmailAttachmentPayload;
}

export interface EmailDispatchResult {
  delivered: boolean;
  provider: 'resend' | 'smtp' | 'unconfigured';
  error?: string;
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatEmailHtml(title: string, rows: Array<[string, string]>): string {
  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E5E1D9;font-weight:600;color:#292720;width:160px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #E5E1D9;color:#444038;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="background:#FAF9F6;padding:32px;font-family:Arial,Helvetica,sans-serif;color:#292720;">
      <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E1D9;padding:28px;">
        <p style="margin:0 0 8px 0;font-size:12px;letter-spacing:0.08em;color:#A58B72;text-transform:uppercase;">PixelForge Notification</p>
        <h2 style="margin:0 0 20px 0;font-size:22px;color:#292720;">${escapeHtml(title)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `;
}

export async function dispatchTransactionalEmail(
  payload: EmailDispatchPayload
): Promise<EmailDispatchResult> {
  const recipient = store.getState().settings.contactEmail || env.contactRecipientEmail;

  // Option 1: Resend HTTP API
  if (env.resendApiKey) {
    try {
      const body: Record<string, unknown> = {
        from: env.smtpFrom,
        to: [recipient],
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.textBody,
        html: payload.htmlBody,
      };
      if (payload.attachment) {
        body.attachments = [
          {
            filename: payload.attachment.filename,
            content: payload.attachment.content.toString('base64'),
          },
        ];
      }

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errText = await response.text();
        return {
          delivered: false,
          provider: 'resend',
          error: `Resend rejected message (${response.status}): ${errText.slice(0, 200)}`,
        };
      }

      return { delivered: true, provider: 'resend' };
    } catch (err) {
      return {
        delivered: false,
        provider: 'resend',
        error: err instanceof Error ? err.message : 'Resend delivery failed',
      };
    }
  }

  // Option 2: Nodemailer SMTP
  if (env.smtpHost && env.smtpUser && env.smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: env.smtpHost,
        port: env.smtpPort,
        secure: env.smtpPort === 465,
        auth: {
          user: env.smtpUser,
          pass: env.smtpPass,
        },
      });

      await transporter.sendMail({
        from: env.smtpFrom,
        to: recipient,
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.textBody,
        html: payload.htmlBody,
        attachments: payload.attachment
          ? [
              {
                filename: payload.attachment.filename,
                content: payload.attachment.content,
                contentType: payload.attachment.contentType,
              },
            ]
          : undefined,
      });

      return { delivered: true, provider: 'smtp' };
    } catch (err) {
      return {
        delivered: false,
        provider: 'smtp',
        error: err instanceof Error ? err.message : 'SMTP delivery failed',
      };
    }
  }

  return {
    delivered: false,
    provider: 'unconfigured',
    error: 'Server email transport (RESEND_API_KEY or SMTP credentials) is not configured yet.',
  };
}

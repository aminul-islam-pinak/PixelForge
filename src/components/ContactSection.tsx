import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { SiteSettings, SubmissionResponse } from '../types/api';
import { submitContactForm } from '../api/client';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(3, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.'),
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection({ settings }: { settings: SiteSettings }) {
  const [result, setResult] = useState<SubmissionResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);
    setResult(null);
    try {
      const response = await submitContactForm({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
        website: values.website || '',
      });
      if (!response.ok) {
        setSubmitError(response.error || 'Could not send your message.');
        return;
      }
      setResult(response);
      if (response.emailDelivered) {
        reset();
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Network error sending message.');
    }
  };

  const values = watch();
  const cleanWhatsapp = settings.whatsappNumber.replace(/[^\d]/g, '');
  const mailtoHref = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    values.subject || 'Project Inquiry — PixelForge'
  )}&body=${encodeURIComponent(
    `Name: ${values.name || ''}\n\n${values.message || ''}`
  )}`;

  return (
    <section id="contact" className="bg-[#FAF9F6] py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Contact PixelForge
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Ready to Start Your Project? Let&apos;s Talk.
            </h2>
            <p className="mt-4 text-base text-[#777166] leading-relaxed">
              Send your inquiry directly by email, start an escrow contract on Upwork, or message
              us using the form to align on timelines and deliverables.
            </p>

            <div className="mt-8 space-y-4">
              <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                  Business Email
                </p>
                <p className="mt-1 text-sm font-medium text-[#292720] break-all">
                  {settings.contactEmail}
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                    Upwork Marketplace
                  </p>
                  <p className="mt-1 text-sm text-[#777166]">
                    Hire through Upwork escrow &amp; milestone tracking.
                  </p>
                </div>
                <a
                  href={settings.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#FAF9F6] text-[#292720] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Connect on Upwork</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {cleanWhatsapp.length >= 7 && (
                <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                      WhatsApp Direct
                    </p>
                    <p className="mt-1 text-sm text-[#777166]">{settings.whatsappNumber}</p>
                  </div>
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#FAF9F6] text-[#292720] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm whitespace-nowrap shrink-0 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#A9B4A1]" aria-hidden="true" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E1D9] p-6 sm:p-8 rounded-sm">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave blank</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Name <span className="text-[#A58B72]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    {...register('name')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Email <span className="text-[#A58B72]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@domain.com"
                    {...register('email')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#292720] mb-1.5">
                  Subject <span className="text-[#A58B72]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="How can PixelForge assist you?"
                  {...register('subject')}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-700">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#292720] mb-1.5">
                  Message <span className="text-[#A58B72]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell us about your project timeline, deliverables, or questions..."
                  {...register('message')}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 text-red-900 text-xs rounded-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {result && result.emailDelivered && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 bg-[#A9B4A1]/20 border border-[#A9B4A1] text-[#292720] text-xs rounded-sm"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Email Message Sent</p>
                    <p className="mt-0.5 text-[#777166]">{result.emailNotice}</p>
                  </div>
                </div>
              )}

              {result && !result.emailDelivered && (
                <div
                  role="status"
                  className="p-4 bg-[#F0EDE6] border border-[#A58B72] text-[#292720] text-xs rounded-sm space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A58B72]" />
                    <div>
                      <p className="font-semibold">
                        Message Logged in PixelForge Portal (Email Transport Pending Setup)
                      </p>
                      <p className="mt-0.5 text-[#777166]">
                        {result.emailNotice} Send directly using your mail app below to ensure
                        instant inbox delivery.
                      </p>
                    </div>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#292720] text-[#FAF9F6] font-medium rounded-sm hover:bg-[#3f3b31] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email Client ({settings.contactEmail})</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] disabled:opacity-60 transition-colors rounded-sm cursor-pointer"
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

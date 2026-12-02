import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Mail, Paperclip, UploadCloud } from 'lucide-react';
import { ServiceItem, SiteSettings, SubmissionResponse } from '../types/api';
import { submitQuoteForm } from '../api/client';
import { useRouter } from '../lib/router';

const quoteSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  companyName: z.string().trim().optional(),
  service: z.string().min(2, 'Please select a service.'),
  description: z
    .string()
    .trim()
    .min(15, 'Please describe your project scope (minimum 15 characters).'),
  budget: z.string().trim().optional(),
  deadline: z.string().trim().optional(),
  website: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf', '.zip', '.csv', '.json', '.txt'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function QuoteSection({
  services,
  settings,
}: {
  services: ServiceItem[];
  settings: SiteSettings;
}) {
  const { preselectedService } = useRouter();
  const [attachment, setAttachment] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmissionResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: '',
      email: '',
      companyName: '',
      service: preselectedService || services[0]?.title || '',
      description: '',
      budget: '',
      deadline: '',
      website: '',
    },
  });

  useEffect(() => {
    if (preselectedService) {
      setValue('service', preselectedService);
    }
  }, [preselectedService, setValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setFileError(
        'Unsupported file type. Allowed: JPG, PNG, WebP, PDF, ZIP, CSV, JSON, or TXT.'
      );
      setAttachment(null);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError('File size must be 5 MB or less.');
      setAttachment(null);
      e.target.value = '';
      return;
    }
    setAttachment(file);
  };

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitError(null);
    setSubmitResult(null);

    if (fileError) return;

    try {
      const formData = new FormData();
      formData.append('fullName', values.fullName);
      formData.append('email', values.email);
      formData.append('companyName', values.companyName || '');
      formData.append('service', values.service);
      formData.append('description', values.description);
      formData.append('budget', values.budget || '');
      formData.append('deadline', values.deadline || '');
      formData.append('website', values.website || '');
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const response = await submitQuoteForm(formData);
      if (!response.ok) {
        setSubmitError(response.error || 'Could not submit your quote request.');
        return;
      }

      setSubmitResult(response);
      if (response.emailDelivered) {
        reset({
          fullName: '',
          email: '',
          companyName: '',
          service: services[0]?.title || '',
          description: '',
          budget: '',
          deadline: '',
          website: '',
        });
        setAttachment(null);
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Network error submitting quote.');
    }
  };

  const currentValues = watch();
  const mailtoHref = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    `[Quote Request] ${currentValues.service || 'PixelForge Service'}`
  )}&body=${encodeURIComponent(
    `Name: ${currentValues.fullName}\nCompany: ${currentValues.companyName || 'N/A'}\nBudget: ${
      currentValues.budget || 'N/A'
    }\nDeadline: ${currentValues.deadline || 'N/A'}\n\nProject Details:\n${
      currentValues.description
    }`
  )}`;

  return (
    <section id="quote" className="bg-[#F0EDE6]/70 py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Project Estimation
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Request a Tailored Scope &amp; Free Quote.
            </h2>
            <p className="mt-4 text-base text-[#777166] leading-relaxed">
              Share your dataset taxonomy, image or SKU volume, and storefront goals. Every brief
              is reviewed personally to prepare an accurate delivery plan and transparent estimate.
            </p>

            <div className="mt-8 bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                  Helpful Details to Include
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[#777166]">
                  <li>· Approximate volume of images or product SKUs</li>
                  <li>· Required export format (COCO JSON, YOLO, Shopify CSV, etc.)</li>
                  <li>· Reference guidelines, taxonomy notes, or sample files</li>
                </ul>
              </div>
              <div className="pt-4 border-t border-[#E5E1D9] text-xs text-[#777166]">
                Accepted attachments: JPG, PNG, WebP, PDF, ZIP, CSV, JSON, TXT (max 5 MB).
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E1D9] p-6 sm:p-8 rounded-sm">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="quote-website">Leave this field empty</label>
                <input
                  id="quote-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="quote-fullName" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Full Name <span className="text-[#A58B72]">*</span>
                  </label>
                  <input
                    id="quote-fullName"
                    type="text"
                    placeholder="Alex Morgan"
                    {...register('fullName')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-email" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Email Address <span className="text-[#A58B72]">*</span>
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    placeholder="you@company.com"
                    {...register('email')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="quote-company" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Company Name <span className="text-[#777166]">(Optional)</span>
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    placeholder="Organization or Store Name"
                    {...register('companyName')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                </div>

                <div>
                  <label htmlFor="quote-service" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Select a Service <span className="text-[#A58B72]">*</span>
                  </label>
                  <select
                    id="quote-service"
                    {...register('service')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  >
                    <optgroup label="AI Image Annotation">
                      {services
                        .filter((s) => s.category === 'ai-annotation')
                        .map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                    </optgroup>
                    <optgroup label="E-commerce Solutions">
                      {services
                        .filter((s) => s.category === 'ecommerce')
                        .map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                    </optgroup>
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-700">{errors.service.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="quote-description" className="block text-xs font-medium text-[#292720] mb-1.5">
                  Project Description <span className="text-[#A58B72]">*</span>
                </label>
                <textarea
                  id="quote-description"
                  rows={4}
                  placeholder="Describe your annotation taxonomy, image/SKU volume, target output format, or store tasks..."
                  {...register('description')}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm resize-y"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-700">{errors.description.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="quote-budget" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Estimated Budget <span className="text-[#777166]">(Optional)</span>
                  </label>
                  <input
                    id="quote-budget"
                    type="text"
                    placeholder="e.g., $250 - $1,000 USD"
                    {...register('budget')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                </div>

                <div>
                  <label htmlFor="quote-deadline" className="block text-xs font-medium text-[#292720] mb-1.5">
                    Expected Deadline <span className="text-[#777166]">(Optional)</span>
                  </label>
                  <input
                    id="quote-deadline"
                    type="text"
                    placeholder="e.g., Within 2 weeks"
                    {...register('deadline')}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-attachment" className="block text-xs font-medium text-[#292720] mb-1.5">
                  File Attachment <span className="text-[#777166]">(Optional · Max 5 MB)</span>
                </label>
                <label
                  htmlFor="quote-attachment"
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-[#FAF9F6] border border-dashed border-[#B9A58E] hover:border-[#A58B72] rounded-sm cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-xs text-[#777166] truncate">
                    {attachment ? (
                      <>
                        <Paperclip className="w-4 h-4 text-[#A58B72] shrink-0" />
                        <span className="text-[#292720] font-medium truncate">
                          {attachment.name} ({Math.round(attachment.size / 1024)} KB)
                        </span>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-4 h-4 text-[#A58B72] shrink-0" />
                        <span>Attach sample images, taxonomy brief, or CSV sheet</span>
                      </>
                    )}
                  </span>
                  <span className="text-xs font-medium text-[#292720] whitespace-nowrap shrink-0">
                    Choose File
                  </span>
                  <input
                    id="quote-attachment"
                    type="file"
                    accept={ALLOWED_EXTENSIONS.join(',')}
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                {fileError && <p className="mt-1 text-xs text-red-700">{fileError}</p>}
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

              {submitResult && submitResult.emailDelivered && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 bg-[#A9B4A1]/20 border border-[#A9B4A1] text-[#292720] text-xs rounded-sm"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#292720]" />
                  <div>
                    <p className="font-semibold">Quote Request Delivered Successfully</p>
                    <p className="mt-0.5 text-[#777166]">{submitResult.emailNotice}</p>
                  </div>
                </div>
              )}

              {submitResult && !submitResult.emailDelivered && (
                <div
                  role="status"
                  className="p-4 bg-[#F0EDE6] border border-[#A58B72] text-[#292720] text-xs rounded-sm space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A58B72]" />
                    <div>
                      <p className="font-semibold">
                        Saved to PixelForge Portal (Email Relay Not Yet Configured)
                      </p>
                      <p className="mt-0.5 text-[#777166]">
                        {submitResult.emailNotice} To ensure immediate email delivery, you can also
                        send this request directly via your email app below.
                      </p>
                    </div>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#292720] text-[#FAF9F6] font-medium rounded-sm hover:bg-[#3f3b31] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Directly to {settings.contactEmail}</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] disabled:opacity-60 transition-colors rounded-sm cursor-pointer"
              >
                {isSubmitting ? 'Submitting Request...' : 'Request a Free Quote'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PublicContentPayload } from '../types/api';
import { updateDocumentSeo, useRouter } from '../lib/router';
import { PortfolioSection } from '../components/PortfolioSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { InteractiveAnnotationShowcase } from '../components/InteractiveAnnotationShowcase';
import { ContactSection } from '../components/ContactSection';
import { QuoteSection } from '../components/QuoteSection';

export function PortfolioPage({ content }: { content: PublicContentPayload }) {
  const { navigate } = useRouter();

  useEffect(() => {
    updateDocumentSeo(
      'Portfolio & Samples – PixelForge',
      'Inspect demonstration samples of PixelForge AI image annotation, object detection, segmentation, and e-commerce product retouching.'
    );
  }, []);

  return (
    <div>
      <div className="bg-[#F0EDE6] border-b border-[#E5E1D9] py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#777166] hover:text-[#292720] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292720]">
            Portfolio &amp; Interactive Specimens
          </h1>
          <p className="mt-3 text-base text-[#777166] max-w-2xl">
            Browse sample deliverables, interactive computer vision layers, and before/after
            product editing comparisons.
          </p>
        </div>
      </div>

      <PortfolioSection items={content.portfolio} />
      <InteractiveAnnotationShowcase services={content.services} />
      <BeforeAfterSlider />
    </div>
  );
}

export function ContactPage({ content }: { content: PublicContentPayload }) {
  const { navigate } = useRouter();

  useEffect(() => {
    updateDocumentSeo(
      'Contact & Request a Quote – PixelForge',
      'Contact PixelForge via email (md.aminulislampinak@gmail.com), Upwork, or submit a free project quote request.'
    );
  }, []);

  return (
    <div>
      <div className="bg-[#F0EDE6] border-b border-[#E5E1D9] py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#777166] hover:text-[#292720] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292720]">
            Contact &amp; Project Quote
          </h1>
          <p className="mt-3 text-base text-[#777166] max-w-2xl">
            Start a conversation directly by email, request a customized project quote, or connect
            on Upwork.
          </p>
        </div>
      </div>

      <ContactSection settings={content.settings} />
      <QuoteSection services={content.services} settings={content.settings} />
    </div>
  );
}

import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PublicContentPayload } from '../types/api';
import { updateDocumentSeo, useRouter } from '../lib/router';
import { AboutSection } from '../components/AboutSection';
import { ProcessSection } from '../components/ProcessSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { UpworkSection } from '../components/UpworkSection';

export function AboutPage({ content }: { content: PublicContentPayload }) {
  const { navigate } = useRouter();

  useEffect(() => {
    updateDocumentSeo(
      'About PixelForge – AI Image Annotation & E-commerce Specialist',
      'Learn about PixelForge mission, vision, quality assurance workflow, and client-focused communication across AI Image Annotation and E-commerce Solutions.'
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
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72]">
            About PixelForge
          </p>
          <h1
            className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#292720] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Precision in Every Pixel. Excellence in Every Project.
          </h1>
          <p className="mt-4 text-base text-[#777166] max-w-2xl leading-relaxed">
            PixelForge provides professional AI Image Annotation and E-commerce solutions, helping
            businesses improve visual data quality, manage online stores, and grow their digital
            presence.
          </p>
        </div>
      </div>

      <AboutSection />
      <WhyChooseSection />
      <ProcessSection />
      <UpworkSection settings={content.settings} />
    </div>
  );
}

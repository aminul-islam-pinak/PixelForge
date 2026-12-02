import React, { useEffect } from 'react';
import { PublicContentPayload } from '../types/api';
import { updateDocumentSeo } from '../lib/router';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { InteractiveAnnotationShowcase } from '../components/InteractiveAnnotationShowcase';
import { PortfolioSection } from '../components/PortfolioSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { ProcessSection } from '../components/ProcessSection';
import { UpworkSection } from '../components/UpworkSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { QuoteSection } from '../components/QuoteSection';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { FaqSection } from '../components/FaqSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage({ content }: { content: PublicContentPayload }) {
  useEffect(() => {
    updateDocumentSeo(
      'PixelForge – AI Image Annotation & E-commerce Solutions',
      'Precision in Every Pixel. PixelForge provides professional AI Image Annotation, Computer Vision labeling, and E-commerce Solutions for global brands.'
    );
  }, []);

  return (
    <>
      <HeroSection />
      <AboutSection compact />
      <ServicesSection services={content.services} portfolio={content.portfolio} />
      <InteractiveAnnotationShowcase services={content.services} />
      <BeforeAfterSlider />
      <PortfolioSection items={content.portfolio} />
      <WhyChooseSection />
      <ProcessSection />
      <UpworkSection settings={content.settings} />
      <TestimonialsSection items={content.testimonials} />
      <QuoteSection services={content.services} settings={content.settings} />
      <BlogPreviewSection posts={content.blogPosts} />
      <FaqSection items={content.faqs} />
      <ContactSection settings={content.settings} />
    </>
  );
}

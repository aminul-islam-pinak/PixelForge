import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../lib/router';
import { SiteSettings } from '../types/api';

const DEFAULT_LINKEDIN_URL = 'https://www.linkedin.com/in/md-aminul-islam-pinak';

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function UpworkMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[19px] h-[19px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  const { navigate } = useRouter();
  const rawLinkedin = (settings.linkedinUrl || DEFAULT_LINKEDIN_URL).trim();
  const linkedinHref = rawLinkedin.startsWith('http')
    ? rawLinkedin
    : `https://${rawLinkedin}`;

  return (
    <footer className="bg-[#F0EDE6] border-t border-[#E5E1D9] text-[#292720]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#E5E1D9]">
          {/* Brand Column + LinkedIn & Upwork Icon Profiles */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-8 flex flex-col justify-between">
            <div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="font-display text-2xl font-semibold tracking-tight text-[#292720] inline-block"
              >
                PIXELFORGE.
              </a>
              <p className="mt-3 text-sm font-medium text-[#292720]">
                {settings.tagline}
              </p>
              <p className="mt-2.5 text-sm text-[#777166] leading-relaxed max-w-sm">
                AI Image Annotation &amp; E-commerce Solutions helping machine learning teams and
                online brands scale with clean, verified deliverables.
              </p>
            </div>

            <div className="mt-6">
              <p className="font-sans text-[11px] font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
                Connect
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] hover:bg-[#FAF9F6] text-[#292720] hover:text-[#A58B72] rounded-sm flex items-center justify-center transition-colors"
                >
                  <LinkedInMark />
                </a>
                <a
                  href={settings.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork Profile"
                  title="Upwork Profile"
                  className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] hover:bg-[#FAF9F6] text-[#292720] hover:text-[#A58B72] rounded-sm flex items-center justify-center transition-colors"
                >
                  <UpworkMark />
                </a>
              </div>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#777166]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  About PixelForge
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/portfolio');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Portfolio Samples
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/blog');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Knowledge Center
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Contact &amp; Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Category A Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-4">
              Category A · AI Annotation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#777166]">
              <li>
                <a
                  href="/services/bounding-box-annotation"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/bounding-box-annotation');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Bounding Box Annotation
                </a>
              </li>
              <li>
                <a
                  href="/services/polygon-annotation"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/polygon-annotation');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Polygon Annotation
                </a>
              </li>
              <li>
                <a
                  href="/services/semantic-segmentation"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/semantic-segmentation');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Semantic Segmentation
                </a>
              </li>
              <li>
                <a
                  href="/services/object-detection-labeling"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/object-detection-labeling');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Object Detection Labeling
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#292720] hover:text-[#A58B72] transition-colors"
                >
                  <span>All AI Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Category B Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-4">
              Category B · E-commerce
            </h3>
            <ul className="space-y-2.5 text-sm text-[#777166]">
              <li>
                <a
                  href="/services/ecommerce-product-listing"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/ecommerce-product-listing');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  E-commerce Product Listing
                </a>
              </li>
              <li>
                <a
                  href="/services/product-image-editing"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/product-image-editing');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Product Image Editing
                </a>
              </li>
              <li>
                <a
                  href="/services/shopify-store-management"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/shopify-store-management');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Shopify Store Management
                </a>
              </li>
              <li>
                <a
                  href="/services/amazon-virtual-assistance"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/amazon-virtual-assistance');
                  }}
                  className="hover:text-[#292720] transition-colors"
                >
                  Amazon Virtual Assistance
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#292720] hover:text-[#A58B72] transition-colors"
                >
                  <span>All E-commerce Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Identity Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#777166]">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <p className="text-[#777166]">
            AI Image Annotation &amp; E-commerce Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}

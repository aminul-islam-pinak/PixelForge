import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { SiteSettings } from '../types/api';

const VERIFIED_SKILLS = [
  'AI Image Annotation',
  'Bounding Box & Polygon Labeling',
  'Semantic & Instance Segmentation',
  'Object Detection & Keypoints',
  'E-commerce Product Listing',
  'Product Image Editing & Background Removal',
  'Shopify Store Management',
  'Amazon Virtual Assistance',
];

export function UpworkSection({ settings }: { settings: SiteSettings }) {
  return (
    <section
      id="upwork"
      className="bg-gradient-to-b from-[#F0EDE6] to-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-6 sm:p-10 lg:p-12 rounded-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Profile Portrait */}
            <div className="lg:col-span-4">
              <div className="bg-[#FAF9F6] border border-[#E5E1D9] p-3 rounded-sm max-w-[340px] mx-auto lg:max-w-none">
                <div className="aspect-square overflow-hidden bg-[#E5DED2]">
                  <img
                    src={settings.freelancerAvatarUrl}
                    alt={`${settings.freelancerName} — ${settings.freelancerTitle}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 flex items-center justify-between text-xs text-[#777166]">
                  <span>{settings.freelancerName}</span>
                  <span>Upwork Specialist</span>
                </div>
              </div>
            </div>

            {/* Verified Profile Info & CTA */}
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
                Featured Upwork Profile
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Partner Directly on Upwork.
              </h2>
              <p className="mt-4 text-base text-[#777166] leading-relaxed max-w-2xl">
                Hire with confidence through Upwork&apos;s milestone and escrow workflow—combining
                clear communication, pilot batch verification, and dependable delivery for AI and
                e-commerce teams worldwide.
              </p>

              <div className="mt-6 pt-6 border-t border-[#E5E1D9]">
                <p className="text-base font-semibold text-[#292720]">
                  {settings.freelancerName}
                </p>
                <p className="text-sm text-[#A58B72] mt-0.5">{settings.freelancerTitle}</p>
                <p className="mt-3 text-sm text-[#777166] leading-relaxed max-w-2xl">
                  {settings.freelancerBio}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#292720] mb-2.5">
                  Core Skills &amp; Expertise
                </p>
                <p className="text-sm text-[#777166] leading-relaxed">
                  {VERIFIED_SKILLS.join(' · ')}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={settings.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72]"
                >
                  <span>View Upwork Profile</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#FAF9F6] text-[#292720] border border-[#E5E1D9] hover:border-[#A58B72] transition-colors rounded-sm whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 text-[#A58B72]" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

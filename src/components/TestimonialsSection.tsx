import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { TestimonialItem } from '../types/api';

const COLLABORATION_PILLARS = [
  {
    id: 'collab-1',
    tag: 'AI & Computer Vision Teams',
    title: 'Zero-Drift Taxonomy & Edge Fidelity',
    summary:
      'Every dataset begins with guideline alignment and pilot review so bounding boxes, polygons, and segmentation masks match your model architecture from frame one.',
    audience: 'ML Engineers · Vision Startups · Research Labs',
  },
  {
    id: 'collab-2',
    tag: 'Shopify & Amazon Brands',
    title: 'Clean Listings & Studio-Grade Visuals',
    summary:
      'Structured SKU variations, normalized supplier data, crisp background removal, and marketplace-compliant main images that keep storefronts cohesive and searchable.',
    audience: 'D2C Founders · Amazon Sellers · Retail Teams',
  },
  {
    id: 'collab-3',
    tag: 'Agency & Ongoing Support',
    title: 'Predictable Turnaround & Direct Access',
    summary:
      'Work directly with your specialist—no layers of handoff—backed by proactive edge-case reporting, NDA confidentiality, and clean batch documentation.',
    audience: 'Digital Agencies · E-commerce Managers',
  },
];

export function TestimonialsSection({ items }: { items: TestimonialItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const verifiedItems = (items || []).filter((item) => !item.isPlaceholder);

  if (verifiedItems.length === 0) {
    return (
      <section className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Client Collaboration Focus
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Built Around How Global Teams Actually Work.
            </h2>
            <p className="mt-3 text-base text-[#777166] leading-relaxed">
              Whether preparing computer vision datasets or managing daily storefront operations,
              every engagement is structured for clarity, confidentiality, and reliable delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLABORATION_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] p-7 rounded-sm flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#A58B72]">
                      {pillar.tag}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#A9B4A1] shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-[#292720] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#777166] leading-relaxed">{pillar.summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E1D9]">
                  <p className="text-xs font-medium text-[#292720]">{pillar.audience}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const prev = () =>
    setActiveIndex((i) => (i - 1 + verifiedItems.length) % verifiedItems.length);
  const next = () => setActiveIndex((i) => (i + 1) % verifiedItems.length);

  return (
    <section className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Client Feedback
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              What Clients Say About Working With PixelForge.
            </h2>
          </div>

          {verifiedItems.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] flex items-center justify-center text-[#292720] rounded-sm cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-mono tabular-nums text-[#777166]">
                {activeIndex + 1} / {verifiedItems.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] flex items-center justify-center text-[#292720] rounded-sm cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {verifiedItems.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`bg-[#FFFFFF] border p-7 rounded-sm flex flex-col justify-between transition-colors cursor-pointer ${
                  isHighlighted ? 'border-[#A58B72]' : 'border-[#E5E1D9] hover:border-[#B9A58E]'
                }`}
              >
                <div>
                  <div className="mb-5">
                    <Quote className="w-5 h-5 text-[#A58B72]" aria-hidden="true" />
                  </div>
                  <p className="text-sm text-[#292720] leading-relaxed">{item.quote}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E1D9] flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F0EDE6] border border-[#E5E1D9] flex items-center justify-center text-xs font-semibold text-[#A58B72] rounded-sm shrink-0">
                    {item.clientName
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#292720]">{item.clientName}</p>
                    <p className="text-xs text-[#777166]">
                      {item.clientRole} · {item.company}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PortfolioCategory, PortfolioItem } from '../types/api';

type PortfolioFilter =
  | 'All'
  | 'Category A · AI Image Annotation'
  | 'Category B · E-commerce Solutions'
  | PortfolioCategory;

const CATEGORY_A_TYPES = new Set<PortfolioCategory>([
  'AI Image Annotation',
  'Object Detection',
  'Image Segmentation',
]);

const CATEGORIES: PortfolioFilter[] = [
  'All',
  'Category A · AI Image Annotation',
  'Category B · E-commerce Solutions',
  'AI Image Annotation',
  'Object Detection',
  'Image Segmentation',
  'E-commerce Product Listing',
  'Product Image Editing',
];

export function PortfolioSection({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<PortfolioFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = items.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Category A · AI Image Annotation') {
      return CATEGORY_A_TYPES.has(item.category);
    }
    if (filter === 'Category B · E-commerce Solutions') {
      return !CATEGORY_A_TYPES.has(item.category);
    }
    return item.category === filter;
  });

  const selectedItem =
    selectedIndex !== null && filtered[selectedIndex] ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filtered.length]);

  return (
    <section id="portfolio" className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Portfolio &amp; Specimens
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Selected Specimens Across AI Vision &amp; E-commerce.
            </h2>
            <p className="mt-3 text-base text-[#777166] leading-relaxed">
              Explore calibrated computer vision annotations and commercial product catalog samples
              illustrating PixelForge formatting, edge fidelity, and delivery standards.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio category filter"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(cat);
                  setSelectedIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#292720] text-[#FAF9F6] border-[#292720]'
                    : 'bg-[#FFFFFF] text-[#777166] border-[#E5E1D9] hover:border-[#A58B72] hover:text-[#292720]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
              className="group bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm overflow-hidden flex flex-col transition-colors"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="relative aspect-[4/3] bg-[#F0EDE6] overflow-hidden cursor-pointer text-left"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 w-9 h-9 bg-[#FFFFFF]/90 border border-[#E5E1D9] flex items-center justify-center text-[#292720] rounded-sm opacity-90 group-hover:opacity-100">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#777166] mb-2">
                    <span className="text-[#A58B72] font-medium">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.sampleLabel}</span>
                  </div>

                  <h3 className="font-sans text-lg font-semibold text-[#292720] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#777166] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E1D9]/80 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#777166] truncate">{item.deliverableFormat}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="font-semibold text-[#292720] hover:text-[#A58B72] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inspect Sample
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox & Project Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#292720]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-[#FAF9F6] border border-[#E5E1D9] max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-sm shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E1D9] bg-[#FFFFFF]">
              <div className="flex items-center gap-2 text-xs text-[#777166]">
                <span className="font-medium text-[#A58B72]">{selectedItem.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.sampleLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close sample modal"
                className="w-9 h-9 flex items-center justify-center border border-[#E5E1D9] bg-[#FAF9F6] text-[#292720] hover:bg-[#F0EDE6] rounded-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-7 space-y-4">
                  <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-2 rounded-sm">
                    <img
                      src={selectedItem.imageUrl}
                      alt={selectedItem.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  {selectedItem.secondaryImageUrl && (
                    <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-2 rounded-sm">
                      <img
                        src={selectedItem.secondaryImageUrl}
                        alt={`${selectedItem.title} original source comparison`}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover"
                      />
                      <p className="pt-2 text-xs text-[#777166]">Original source image before cleanup</p>
                    </div>
                  )}
                </div>

                <div className="md:col-span-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-3xl font-semibold text-[#292720] leading-tight">
                      {selectedItem.title}
                    </h3>
                    <p className="mt-4 text-sm text-[#777166] leading-relaxed">
                      {selectedItem.summary}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#E5E1D9]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                        Deliverable Format
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#292720]">
                        {selectedItem.deliverableFormat}
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                        Focus Areas
                      </p>
                      <p className="mt-1.5 text-sm text-[#292720]">
                        {selectedItem.focusAreas.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {filtered.length > 1 && (
                    <div className="mt-8 pt-5 border-t border-[#E5E1D9] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((prev) =>
                            prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>
                      <span className="text-xs font-mono tabular-nums text-[#777166]">
                        {(selectedIndex ?? 0) + 1} / {filtered.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((prev) =>
                            prev === null ? 0 : (prev + 1) % filtered.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

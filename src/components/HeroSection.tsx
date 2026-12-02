import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../lib/router';

export function HeroSection() {
  const { navigate } = useRouter();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6] to-[#F0EDE6]/65 border-b border-[#E5E1D9]"
    >
      {/* Subtle architectural warm neutral geometric backdrop accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#E5DED2]/45 blur-3xl"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium tracking-wide text-[#A58B72] mb-4">
              AI Image Annotation &amp; E-commerce Solutions
            </p>

            <h1
              className="font-display font-semibold text-[#292720] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 4.4vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Precision in Every Pixel. Built for Scale.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#777166] leading-relaxed max-w-xl">
              Calibrated training datasets for computer vision models alongside structured catalog
              management, studio retouching, and marketplace operations for global e-commerce brands.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/', { sectionId: 'services' })}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72]"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/', { sectionId: 'quote' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#FFFFFF] text-[#292720] border border-[#E5E1D9] hover:border-[#A58B72] hover:bg-[#F0EDE6]/60 transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72]"
              >
                <span>Request a Free Quote</span>
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-10 pt-7 border-t border-[#E5E1D9]"
            >
              <div className="relative overflow-hidden pf-marquee-container">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10"
                />

                <div className="flex w-max pf-hero-ticker-track">
                  {[false, true].map((isDup) => (
                    <div
                      key={isDup ? 'dup' : 'main'}
                      aria-hidden={isDup || undefined}
                      className="flex items-center shrink-0"
                    >
                      {[
                        'Computer Vision Data Labeling',
                        'Bounding Box & Polygon Precision',
                        'Semantic & Instance Segmentation',
                        'Keypoint & Landmark Annotation',
                        'Shopify & Amazon Catalog Support',
                        'Studio Product Retouching',
                        'Hand-Drawn Background Removal',
                        'Structured SKU & Feed Management',
                      ].map((label) => (
                        <button
                          key={`${isDup ? 'dup' : 'main'}-${label}`}
                          type="button"
                          tabIndex={isDup ? -1 : 0}
                          onClick={() => navigate('/', { sectionId: 'services' })}
                          className="inline-flex items-center shrink-0 mr-6 text-xs text-[#777166] hover:text-[#292720] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{label}</span>
                          <span aria-hidden="true" className="ml-6 text-[#B9A58E]">
                            ·
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Focal Carrier */}
          <div className="lg:col-span-6 flex items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full bg-[#FFFFFF] border border-[#E5E1D9] p-3 sm:p-4 rounded-sm shadow-sm flex flex-col"
            >
              <div className="relative overflow-hidden bg-[#F0EDE6] flex-1 min-h-[280px] sm:min-h-[380px]">
                <img
                  src="/src/assets/images/hero_pixelforge_studio_1796183709152.jpg"
                  alt="Minimalist travertine geometric sculptures and optical glass prism representing PixelForge precision studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {/* Subtle architectural annotation vector overlay */}
                <svg
                  viewBox="0 0 800 450"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  {/* Subtle floating bounding box frame around centerpiece prism & stone */}
                  <motion.g
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <rect
                      x="325"
                      y="110"
                      width="155"
                      height="215"
                      fill="none"
                      stroke="#292720"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    <path d="M325,126 L325,110 L341,110" fill="none" stroke="#292720" strokeWidth="2" />
                    <path d="M464,110 L480,110 L480,126" fill="none" stroke="#292720" strokeWidth="2" />
                    <path d="M325,309 L325,325 L341,325" fill="none" stroke="#292720" strokeWidth="2" />
                    <path d="M464,325 L480,325 L480,309" fill="none" stroke="#292720" strokeWidth="2" />
                  </motion.g>

                  <motion.g
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <rect
                      x="456"
                      y="235"
                      width="76"
                      height="118"
                      fill="none"
                      stroke="#A9B4A1"
                      strokeWidth="1.5"
                    />
                    <circle cx="494" cy="294" r="3.5" fill="#A58B72" />
                  </motion.g>
                </svg>
              </div>

              <div className="pt-3 flex items-center justify-between text-xs text-[#777166]">
                <span>Visual Calibration · Spatial Precision</span>
                <span className="font-mono tabular-nums text-[#A58B72]">ROI 01 · 02</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

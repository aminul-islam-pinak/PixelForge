import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FaqItem } from '../types/api';

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string>(items[0]?.id || 'faq-1');

  return (
    <section id="faq" className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Frequently Asked Questions
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Clear Answers Before We Begin.
            </h2>
            <p className="mt-4 text-sm text-[#777166] leading-relaxed">
              Straightforward details on annotation formats, pilot samples, data privacy, and
              Shopify or Amazon store workflows. Reach out anytime if you have custom specs.
            </p>
          </div>

          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E5E1D9] divide-y divide-[#E5E1D9] rounded-sm">
            {items.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72]"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#A58B72]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="font-sans text-sm sm:text-base font-semibold text-[#292720]">
                        {faq.question}
                      </span>
                    </span>
                    <span className="text-[#777166] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pl-12 text-sm text-[#777166] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

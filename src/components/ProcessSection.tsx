import React from 'react';
import { motion } from 'motion/react';

const STEPS = [
  {
    number: '01',
    title: 'Scope & Guidelines',
    description:
      'Align on your annotation taxonomy, target export schemas, marketplace rules, and edge-case tolerances before work begins.',
  },
  {
    number: '02',
    title: 'Pilot & Workflow Setup',
    description:
      'Structure batch naming, run an initial calibration sample if requested, and lock in clear delivery milestones.',
  },
  {
    number: '03',
    title: 'Execution & Multi-Point QA',
    description:
      'Complete production with strict visual accuracy, clean spreadsheet hygiene, and multi-stage manual verification.',
  },
  {
    number: '04',
    title: 'Format-Ready Delivery',
    description:
      'Hand off clean COCO, YOLO, CSV, or high-res media files on schedule with responsive support for any final refinements.',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
            Our Work Process
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            A Disciplined Four-Step Workflow from Brief to Handoff.
          </h2>
        </div>

        <div className="relative">
          {/* Horizontal timeline rule on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-[#E5E1D9]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
                className="relative"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FFFFFF] border border-[#A58B72] text-[#292720] font-mono text-sm font-medium tabular-nums rounded-sm relative z-10">
                  {step.number}
                </div>

                <div className="mt-6 bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm">
                  <h3 className="font-sans text-base font-semibold text-[#292720]">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#777166] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

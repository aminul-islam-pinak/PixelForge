import React from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  HeartHandshake,
  Layers,
  Lock,
  MessageSquare,
  Target,
} from 'lucide-react';

const REASONS = [
  {
    title: 'Pixel-Tight Accuracy',
    description:
      'Annotation boundaries and SKU attribute schemas calibrated strictly to your project guidelines.',
    Icon: Target,
  },
  {
    title: 'Multi-Point QA',
    description:
      'Every deliverable batch passes manual visual and schema verification before export or upload.',
    Icon: CheckCircle2,
  },
  {
    title: 'High-Zoom Precision',
    description:
      'Close-range inspection for complex polygons, glass or fabric cutouts, and parent-child variants.',
    Icon: Eye,
  },
  {
    title: 'Predictable Turnaround',
    description:
      'Realistic milestone planning and reliable delivery aligned with your model or launch schedule.',
    Icon: Clock,
  },
  {
    title: 'Clear Communication',
    description:
      'Proactive progress updates, early edge-case alignment, and responsive global coordination.',
    Icon: MessageSquare,
  },
  {
    title: 'Flexible Engagement',
    description:
      'Seamless support across small pilot calibration batches, bulk cleanups, and ongoing operations.',
    Icon: Layers,
  },
  {
    title: 'Strict Confidentiality',
    description:
      'Disciplined handling of proprietary training imagery, unreleased SKUs, and NDA-protected files.',
    Icon: Lock,
  },
  {
    title: 'Revision Responsiveness',
    description:
      'Dedicated post-delivery follow-through ensuring every file meets your team’s exact expectations.',
    Icon: HeartHandshake,
  },
];

export function WhyChooseSection() {
  return (
    <section className="bg-[#F0EDE6]/60 py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
            Why Choose PixelForge
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Dependable Execution Built for Global Teams.
          </h2>
          <p className="mt-3 text-base text-[#777166] leading-relaxed">
            Whether training computer vision models or scaling a multi-channel catalog, disciplined
            human attention eliminates costly downstream rework.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] p-6 rounded-sm transition-colors duration-200"
            >
              <div className="w-10 h-10 bg-[#FAF9F6] border border-[#E5E1D9] flex items-center justify-center text-[#A58B72] rounded-sm mb-4">
                <Icon className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="font-sans text-base font-semibold text-[#292720]">{title}</h3>
              <p className="mt-2 text-sm text-[#777166] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

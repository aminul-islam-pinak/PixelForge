import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from '../lib/router';

export function AboutSection({ compact = false }: { compact?: boolean }) {
  const { navigate } = useRouter();

  return (
    <section id="about" className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-3 rounded-sm flex-1 flex flex-col">
              <div className="relative overflow-hidden bg-[#F0EDE6] flex-1 min-h-[300px]">
                <img
                  src="/src/assets/images/about_editorial_workspace_1796183710174.jpg"
                  alt="PixelForge editorial workspace showing precision grid diagrams, brass ruler, and linen surfaces"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="pt-3 text-xs text-[#777166]">
                Structured workflow documentation &amp; manual verification standards.
              </p>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              About PixelForge
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Crafted for Accuracy. Structured for Global Teams.
            </h2>
            <p className="mt-5 text-base text-[#777166] leading-relaxed">
              PixelForge unites two detail-critical disciplines under one focused workflow:
              pixel-accurate visual annotation for machine learning teams and dependable catalog,
              retouching, and marketplace support for international e-commerce businesses.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#E5E1D9]">
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#292720]">Our Mission</h3>
                <p className="mt-1.5 text-sm text-[#777166] leading-relaxed">
                  Eliminate messy datasets and catalog bottlenecks so AI engineers and store owners
                  can scale faster with trustworthy visual and product data.
                </p>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#292720]">Our Standard</h3>
                <p className="mt-1.5 text-sm text-[#777166] leading-relaxed">
                  Combine careful human judgment, consistent formatting, and reliable turnaround on
                  both pilot tasks and ongoing production batches.
                </p>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#292720]">
                  Multi-Stage Quality Assurance
                </h3>
                <p className="mt-1.5 text-sm text-[#777166] leading-relaxed">
                  Every frame, bounding box, and SKU upload passes structured manual review against
                  your taxonomy rules and marketplace specifications before handoff.
                </p>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#292720]">
                  Direct Communication
                </h3>
                <p className="mt-1.5 text-sm text-[#777166] leading-relaxed">
                  Clear milestone updates, early edge-case alignment, and responsive coordination
                  directly via email or Upwork across global time zones.
                </p>
              </div>
            </div>

            {compact && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#292720] hover:text-[#A58B72] underline underline-offset-4 cursor-pointer transition-colors"
                >
                  <span>Explore Our Philosophy &amp; Standards</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

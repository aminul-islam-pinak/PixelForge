import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { PortfolioCategory, PortfolioItem, ServiceCategory, ServiceItem } from '../types/api';
import { useRouter } from '../lib/router';
import { ServiceIcon, ServiceMicroIllustration } from './ServiceVisual';

const CATEGORY_A_PORTFOLIO = new Set<PortfolioCategory>([
  'AI Image Annotation',
  'Object Detection',
  'Image Segmentation',
]);

export function ServicesSection({
  services,
  portfolio = [],
}: {
  services: ServiceItem[];
  portfolio?: PortfolioItem[];
}) {
  const { navigate } = useRouter();
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategory>('all');
  const [pausedTracks, setPausedTracks] = useState<Record<'ai' | 'ecom', boolean>>({
    ai: false,
    ecom: false,
  });

  const aiServices = services.filter((s) => s.category === 'ai-annotation');
  const ecomServices = services.filter((s) => s.category === 'ecommerce');

  const aiProjects = portfolio.filter((p) => CATEGORY_A_PORTFOLIO.has(p.category));
  const ecomProjects = portfolio.filter((p) => !CATEGORY_A_PORTFOLIO.has(p.category));

  const showAi = activeCategory === 'all' || activeCategory === 'ai-annotation';
  const showEcom = activeCategory === 'all' || activeCategory === 'ecommerce';

  const togglePause = (key: 'ai' | 'ecom') => {
    setPausedTracks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSampleCard = (project: PortfolioItem, isDuplicate: boolean) => (
    <button
      key={isDuplicate ? `${project.id}-dup` : project.id}
      type="button"
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate || undefined}
      onClick={() => navigate('/', { sectionId: 'portfolio' })}
      className="group w-[290px] sm:w-[320px] shrink-0 mr-5 flex items-start gap-4 p-3.5 bg-[#FAF9F6] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm transition-colors cursor-pointer text-left"
    >
      <div className="w-20 h-16 bg-[#F0EDE6] overflow-hidden rounded-sm shrink-0 border border-[#E5E1D9]">
        <img
          src={project.imageUrl}
          alt={isDuplicate ? '' : project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-[#A58B72] truncate">
          {project.category} · Sample
        </p>
        <h5 className="text-xs font-semibold text-[#292720] leading-snug mt-0.5 line-clamp-2">
          {project.title}
        </h5>
        <p className="text-[11px] text-[#777166] mt-1 truncate">
          {project.deliverableFormat}
        </p>
      </div>
    </button>
  );

  const renderGrid = (
    trackKey: 'ai' | 'ecom',
    items: ServiceItem[],
    sampleProjects: PortfolioItem[],
    groupTitle: string,
    groupSubtitle: string,
    sampleHeading: string,
    direction: 'left' | 'right'
  ) => {
    const isPaused = pausedTracks[trackKey];
    const trackClass =
      direction === 'left' ? 'pf-marquee-track-left' : 'pf-marquee-track-right';

    return (
      <div className="mt-12 first:mt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E5E1D9]">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#292720]">
              {groupTitle}
            </h3>
            <p className="mt-1 text-sm text-[#777166]">{groupSubtitle}</p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#A58B72]">
            {String(items.length).padStart(2, '0')} Specialized Services
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((service, index) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
              className="group bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm p-6 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#F0EDE6] border border-[#E5E1D9] flex items-center justify-center text-[#292720] rounded-sm group-hover:bg-[#E5DED2] transition-colors">
                    <ServiceIcon iconName={service.iconName} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#777166]">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                </div>

                <div className="mb-4 bg-[#FAF9F6] border border-[#E5E1D9]/80 px-2 py-1.5 rounded-sm">
                  <ServiceMicroIllustration slug={service.slug} />
                </div>

                <h4 className="font-sans text-base font-semibold text-[#292720] leading-snug">
                  {service.title}
                </h4>
                <p className="mt-2 text-sm text-[#777166] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E1D9]/80">
                <button
                  type="button"
                  onClick={() => navigate(`/services/${service.slug}`)}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#292720] group-hover:text-[#A58B72] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Auto-Sliding Category Sample Projects Showcase */}
        {sampleProjects.length > 0 && (
          <div className="mt-8 bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E1D9]">
              <div>
                <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#A58B72]">
                  {sampleHeading}
                </p>
                <p className="mt-0.5 text-xs text-[#777166]">
                  Live showcase of {sampleProjects.length} curated specimens · hover any card to pause.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => togglePause(trackKey)}
                  aria-label={isPaused ? `Resume ${sampleHeading}` : `Pause ${sampleHeading}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium bg-[#FAF9F6] border border-[#E5E1D9] hover:border-[#A58B72] text-[#292720] rounded-sm cursor-pointer transition-colors"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/', { sectionId: 'portfolio' })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#292720] hover:text-[#A58B72] whitespace-nowrap cursor-pointer"
                >
                  <span>View Portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative mt-5 overflow-hidden pf-marquee-container">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#FFFFFF] to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FFFFFF] to-transparent z-10"
              />

              <div
                className={`flex w-max ${trackClass}`}
                style={{ animationPlayState: isPaused ? 'paused' : undefined }}
              >
                {sampleProjects.map((project) => renderSampleCard(project, false))}
                {sampleProjects.map((project) => renderSampleCard(project, true))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="services" className="bg-[#F0EDE6]/60 py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Core Capabilities
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Specialized AI Annotation &amp; E-commerce Services.
            </h2>
            <p className="mt-3 text-base text-[#777166] leading-relaxed">
              Every engagement pairs manual visual precision with structured QA checklists and
              clean deliverables ready for your model pipeline or storefront.
            </p>
          </div>

          {/* Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Service category filter"
            className="inline-flex items-center p-1 bg-[#FFFFFF] border border-[#E5E1D9] rounded-sm self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#292720] text-[#FAF9F6]'
                  : 'text-[#777166] hover:text-[#292720]'
              }`}
            >
              All Services ({services.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'ai-annotation'}
              onClick={() => setActiveCategory('ai-annotation')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'ai-annotation'
                  ? 'bg-[#292720] text-[#FAF9F6]'
                  : 'text-[#777166] hover:text-[#292720]'
              }`}
            >
              AI Image Annotation ({aiServices.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'ecommerce'}
              onClick={() => setActiveCategory('ecommerce')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'ecommerce'
                  ? 'bg-[#292720] text-[#FAF9F6]'
                  : 'text-[#777166] hover:text-[#292720]'
              }`}
            >
              E-commerce Solutions ({ecomServices.length})
            </button>
          </div>
        </div>

        {showAi &&
          renderGrid(
            'ai',
            aiServices,
            aiProjects,
            'Category A · AI Image Annotation',
            'Calibrated visual training datasets prepared for computer vision models.',
            'Category A · Featured Sample Projects',
            'left'
          )}

        {showEcom &&
          renderGrid(
            'ecom',
            ecomServices,
            ecomProjects,
            'Category B · E-commerce Solutions',
            'Catalog structuring, visual retouching, and marketplace store operations.',
            'Category B · Featured Sample Projects',
            'right'
          )}
      </div>
    </section>
  );
}

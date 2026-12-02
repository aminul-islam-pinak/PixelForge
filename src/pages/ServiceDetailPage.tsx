import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PublicContentPayload, ServiceItem } from '../types/api';
import { updateDocumentSeo, useRouter } from '../lib/router';
import { ServicesSection } from '../components/ServicesSection';
import { ServiceIcon, ServiceMicroIllustration } from '../components/ServiceVisual';

export function ServicesCatalogPage({ content }: { content: PublicContentPayload }) {
  const { navigate } = useRouter();

  useEffect(() => {
    updateDocumentSeo(
      'Services – PixelForge AI Image Annotation & E-commerce Solutions',
      'Explore all 16 specialized services offered by PixelForge across AI Image Annotation and E-commerce catalog management.'
    );
  }, []);

  return (
    <div>
      <div className="bg-[#F0EDE6] border-b border-[#E5E1D9] py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#777166] hover:text-[#292720] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292720]">
            Services &amp; Capabilities
          </h1>
          <p className="mt-3 text-base text-[#777166] max-w-2xl">
            Detailed overview of every AI Image Annotation and E-commerce solution provided by
            PixelForge.
          </p>
        </div>
      </div>

      <ServicesSection services={content.services} portfolio={content.portfolio} />
    </div>
  );
}

export function ServiceDetailPage({
  slug,
  content,
}: {
  slug: string;
  content: PublicContentPayload;
}) {
  const { navigate } = useRouter();
  const service: ServiceItem | undefined = content.services.find((s) => s.slug === slug);

  useEffect(() => {
    if (service) {
      updateDocumentSeo(
        `${service.title} – PixelForge`,
        service.shortDescription
      );
    } else {
      updateDocumentSeo('Service Not Found – PixelForge', 'Requested PixelForge service.');
    }
  }, [service]);

  if (!service) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#292720]">Service Not Found</h1>
        <p className="mt-3 text-sm text-[#777166]">
          The requested service could not be located in our catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="mt-6 px-6 py-3 text-sm font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
        >
          View All Services
        </button>
      </div>
    );
  }

  const related = content.services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <div>
      <div className="bg-[#F0EDE6] border-b border-[#E5E1D9] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/', { sectionId: 'services' })}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#777166] hover:text-[#292720] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72]">
                {service.categoryLabel}
              </p>
              <h1
                className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#292720] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#777166] leading-relaxed max-w-2xl">
                {service.fullDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/', {
                      sectionId: 'quote',
                      preselectedService: service.title,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm cursor-pointer transition-colors"
                >
                  <span>Request a Quote for {service.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={content.settings.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#FFFFFF] text-[#292720] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm transition-colors"
                >
                  <span>Hire via Upwork</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-[#F0EDE6] border border-[#E5E1D9] flex items-center justify-center rounded-sm text-[#292720]">
                  <ServiceIcon iconName={service.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#A58B72] font-semibold uppercase tracking-wider">
                    Technical Specimen
                  </p>
                  <p className="text-sm font-semibold text-[#292720]">{service.title}</p>
                </div>
              </div>
              <div className="bg-[#FAF9F6] border border-[#E5E1D9] p-4 rounded-sm">
                <ServiceMicroIllustration slug={service.slug} />
              </div>
              <p className="mt-4 text-xs text-[#777166] leading-relaxed">
                <strong className="text-[#292720]">QA Standard:</strong> {service.qaStandard}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-7 rounded-sm">
            <h2 className="font-display text-2xl font-semibold text-[#292720] mb-4">
              Included Deliverables
            </h2>
            <ul className="space-y-3 text-sm text-[#777166]">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A58B72] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-7 rounded-sm">
            <h2 className="font-display text-2xl font-semibold text-[#292720] mb-4">
              Supported Formats &amp; Platforms
            </h2>
            <ul className="space-y-2.5 text-sm text-[#292720]">
              {service.formatsOrPlatforms.map((fmt) => (
                <li key={fmt} className="py-1.5 border-b border-[#E5E1D9]/70 last:border-0">
                  {fmt}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-7 rounded-sm">
            <h2 className="font-display text-2xl font-semibold text-[#292720] mb-4">
              Common Use Cases
            </h2>
            <ul className="space-y-2.5 text-sm text-[#777166]">
              {service.useCases.map((uc) => (
                <li key={uc} className="py-1.5 border-b border-[#E5E1D9]/70 last:border-0">
                  {uc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#E5E1D9]">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#292720] mb-6">
              Related {service.categoryLabel} Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <div
                  key={rel.slug}
                  className="bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] p-6 rounded-sm flex flex-col justify-between transition-colors"
                >
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[#292720]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#777166] leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${rel.slug}`)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#292720] hover:text-[#A58B72] cursor-pointer"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { ArrowUp, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { SiteSettings } from '../types/api';

export function FloatingActions({ settings }: { settings: SiteSettings }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cleanWhatsapp = settings.whatsappNumber.replace(/[^\d]/g, '');

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-30 flex flex-col gap-2"
    >
      <a
        href={`mailto:${settings.contactEmail}`}
        title={`Email ${settings.contactEmail}`}
        aria-label="Send email to PixelForge"
        className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] text-[#292720] rounded-sm shadow-sm flex items-center justify-center transition-colors"
      >
        <Mail className="w-4 h-4 text-[#A58B72]" aria-hidden="true" />
      </a>

      <a
        href={settings.upworkUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="View PixelForge Upwork Profile"
        aria-label="Open Upwork profile in new tab"
        className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] text-[#292720] rounded-sm shadow-sm flex items-center justify-center transition-colors"
      >
        <ExternalLink className="w-4 h-4 text-[#292720]" aria-hidden="true" />
      </a>

      {cleanWhatsapp.length >= 7 && (
        <a
          href={`https://wa.me/${cleanWhatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          aria-label="Open WhatsApp chat"
          className="w-10 h-10 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] text-[#292720] rounded-sm shadow-sm flex items-center justify-center transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#A9B4A1]" aria-hidden="true" />
        </a>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Back to top"
          aria-label="Scroll back to top"
          className="w-10 h-10 bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm shadow-sm flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

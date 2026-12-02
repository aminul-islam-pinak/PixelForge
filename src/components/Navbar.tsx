import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRouter } from '../lib/router';

interface NavLinkItem {
  label: string;
  path: string;
  sectionId?: string;
}

const PRIMARY_NAV: NavLinkItem[] = [
  { label: 'Home', path: '/', sectionId: 'top' },
  { label: 'About', path: '/', sectionId: 'about' },
  { label: 'Services', path: '/', sectionId: 'services' },
  { label: 'Portfolio', path: '/', sectionId: 'portfolio' },
  { label: 'Our Process', path: '/', sectionId: 'process' },
  { label: 'Upwork', path: '/', sectionId: 'upwork' },
  { label: 'FAQ', path: '/', sectionId: 'faq' },
];

export function Navbar() {
  const { pathname, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (pathname !== '/') return;
      const ids = ['top', 'about', 'services', 'portfolio', 'process', 'upwork', 'faq', 'contact'];
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const handleNavClick = (item: NavLinkItem) => {
    setMobileOpen(false);
    if (item.sectionId) {
      if (item.sectionId === 'top' && pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      navigate('/', { sectionId: item.sectionId });
    } else {
      navigate(item.path);
    }
  };

  const isItemActive = (item: NavLinkItem) => {
    if (pathname === '/' && item.sectionId) {
      return activeSection === item.sectionId;
    }
    if (item.path !== '/' && pathname.startsWith(item.path)) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-[#E5E1D9]'
          : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-[#E5E1D9]/70'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="font-display text-2xl font-semibold tracking-tight text-[#292720] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72] rounded-sm"
        >
          PIXELFORGE.
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {PRIMARY_NAV.map((item) => {
            const active = isItemActive(item);
            return (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72] rounded-sm ${
                  active ? 'text-[#292720]' : 'text-[#777166] hover:text-[#292720]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A58B72] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/', { sectionId: 'contact' });
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#292720] border border-[#E5E1D9] bg-[#FFFFFF] rounded-sm hover:bg-[#F0EDE6] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E1D9] bg-[#FAF9F6] px-4 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className="px-3 py-2.5 text-base font-medium text-[#292720] hover:bg-[#F0EDE6] rounded-sm transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                navigate('/blog');
              }}
              className="px-3 py-2.5 text-base font-medium text-[#292720] hover:bg-[#F0EDE6] rounded-sm transition-colors"
            >
              Knowledge Center
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                navigate('/', { sectionId: 'contact' });
              }}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#292720] text-[#FAF9F6] rounded-sm"
            >
              Contact PixelForge
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

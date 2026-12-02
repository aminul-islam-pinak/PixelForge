import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string, opts?: { sectionId?: string; preselectedService?: string }) => void;
  preselectedService: string;
  setPreselectedService: (service: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function updateDocumentSeo(title: string, description: string): void {
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', title);
  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', description);
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');
  const [hash, setHash] = useState(() => window.location.hash || '');
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      setHash(window.location.hash || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const navigate = useCallback(
    (to: string, opts?: { sectionId?: string; preselectedService?: string }) => {
      if (opts?.preselectedService) {
        setPreselectedService(opts.preselectedService);
      }

      const [rawPath, rawHash] = to.split('#');
      const targetPath = rawPath || '/';
      const targetHash = rawHash ? `#${rawHash}` : '';
      const targetUrl = `${targetPath}${targetHash}`;

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setPathname(targetPath);
      setHash(targetHash);

      const sectionToScroll = opts?.sectionId || rawHash;
      if (sectionToScroll) {
        scrollToSection(sectionToScroll);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToSection]
  );

  return (
    <RouterContext.Provider
      value={{
        pathname,
        hash,
        navigate,
        preselectedService,
        setPreselectedService,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

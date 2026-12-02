/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { fetchPublicContent } from './api/client';
import { RouterProvider, useRouter } from './lib/router';
import { PublicContentPayload } from './types/api';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage, ServicesCatalogPage } from './pages/ServiceDetailPage';
import { BlogDetailPage, BlogPage } from './pages/BlogPage';
import { ContactPage, PortfolioPage } from './pages/PortfolioAndContactPages';
import { AdminPage } from './pages/AdminPage';

function AppShell() {
  const { pathname } = useRouter();
  const [content, setContent] = useState<PublicContentPayload | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicContent()
      .then((data) => {
        if (active) setContent(data);
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof Error ? err.message : 'Unable to load PixelForge content.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loadError) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6">
        <div className="max-w-md bg-[#FFFFFF] border border-[#E5E1D9] p-8 rounded-sm text-center">
          <h1 className="font-display text-2xl font-semibold text-[#292720]">
            Connection Interrupted
          </h1>
          <p className="mt-2 text-sm text-[#777166]">{loadError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 px-5 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6">
        <div className="text-center">
          <p className="font-display text-2xl font-semibold text-[#292720]">PIXELFORGE.</p>
          <p className="mt-2 text-xs text-[#777166]">Loading studio experience...</p>
        </div>
      </div>
    );
  }

  let pageView: React.ReactNode;
  if (pathname === '/about') {
    pageView = <AboutPage content={content} />;
  } else if (pathname === '/services') {
    pageView = <ServicesCatalogPage content={content} />;
  } else if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '').replace(/\/$/, '');
    pageView = <ServiceDetailPage slug={slug} content={content} />;
  } else if (pathname === '/portfolio') {
    pageView = <PortfolioPage content={content} />;
  } else if (pathname === '/blog') {
    pageView = <BlogPage content={content} />;
  } else if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '').replace(/\/$/, '');
    pageView = <BlogDetailPage slug={slug} content={content} />;
  } else if (pathname === '/contact') {
    pageView = <ContactPage content={content} />;
  } else if (pathname === '/pixelforge_admin' || pathname === '/pixelforge_admin/' || pathname === '/admin') {
    pageView = <AdminPage content={content} onContentChange={setContent} />;
  } else {
    pageView = <HomePage content={content} />;
  }

  const isAdminRoute =
    pathname === '/pixelforge_admin' || pathname === '/pixelforge_admin/' || pathname === '/admin';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#292720]">
      <Navbar />
      <main className="flex-1">{pageView}</main>
      <Footer settings={content.settings} />
      {!isAdminRoute && <FloatingActions settings={content.settings} />}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

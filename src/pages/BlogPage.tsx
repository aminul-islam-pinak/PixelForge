import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { BlogCategory, BlogPost, PublicContentPayload } from '../types/api';
import { updateDocumentSeo, useRouter } from '../lib/router';

const BLOG_CATEGORIES: Array<'All' | BlogCategory> = [
  'All',
  'AI Image Annotation',
  'Computer Vision',
  'E-commerce Tips',
  'Shopify',
  'Amazon Product Listing',
  'Product Image Optimization',
];

export function BlogPage({ content }: { content: PublicContentPayload }) {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<'All' | BlogCategory>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    updateDocumentSeo(
      'Knowledge Center – PixelForge Blog & Guides',
      'Practical articles on AI Image Annotation, Computer Vision QA, Shopify catalog management, Amazon listings, and product image optimization.'
    );
  }, []);

  const featured = content.blogPosts.find((p) => p.featured) || content.blogPosts[0];
  const filtered = content.blogPosts.filter((post) => {
    const matchesCat = category === 'All' || post.category === category;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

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
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72]">
            Knowledge Center
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#292720]">
            Insights on Visual Data &amp; E-commerce.
          </h1>
          <p className="mt-3 text-base text-[#777166] max-w-2xl">
            Technical guides covering computer vision annotation best practices, Shopify store
            organization, Amazon listing standards, and studio image retouching.
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Featured Article */}
        {featured && category === 'All' && !query && (
          <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-7 sm:p-10 rounded-sm mb-12">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#777166] mb-3">
              <span className="font-semibold text-[#A58B72]">Featured Article</span>
              <span aria-hidden="true">·</span>
              <span>{featured.category}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.readTime}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight max-w-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-base text-[#777166] leading-relaxed max-w-3xl">
              {featured.excerpt}
            </p>
            <button
              type="button"
              onClick={() => navigate(`/blog/${featured.slug}`)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm cursor-pointer transition-colors"
            >
              <span>Read Featured Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#292720] text-[#FAF9F6] border-[#292720]'
                    : 'bg-[#FFFFFF] text-[#777166] border-[#E5E1D9] hover:border-[#A58B72]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#777166] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search Knowledge Center articles"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFFFFF] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-10 text-center rounded-sm">
            <p className="text-sm text-[#777166]">
              No articles matched your current filter or search query.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] p-6 rounded-sm flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#777166] mb-3">
                    <span className="text-[#A58B72] font-medium">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-[#292720] leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#777166] leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E1D9]/80">
                  <button
                    type="button"
                    onClick={() => navigate(`/blog/${post.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#292720] hover:text-[#A58B72] cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function BlogDetailPage({
  slug,
  content,
}: {
  slug: string;
  content: PublicContentPayload;
}) {
  const { navigate } = useRouter();
  const post: BlogPost | undefined = content.blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      updateDocumentSeo(post.seoTitle || `${post.title} | PixelForge`, post.seoDescription);
    } else {
      updateDocumentSeo('Article Not Found | PixelForge', 'Knowledge center article.');
    }
  }, [post]);

  if (!post) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#292720]">Article Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="mt-6 px-6 py-3 text-sm bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
        >
          Return to Knowledge Center
        </button>
      </div>
    );
  }

  return (
    <article className="bg-[#FAF9F6] py-14">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#777166] hover:text-[#292720] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Knowledge Center</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#777166] mb-3">
          <span className="font-semibold text-[#A58B72]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h1
          className="font-display text-3xl sm:text-5xl font-semibold text-[#292720] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          {post.title}
        </h1>

        <p className="mt-5 text-lg text-[#777166] leading-relaxed pb-8 border-b border-[#E5E1D9]">
          {post.excerpt}
        </p>

        <div className="mt-8 space-y-6 text-base text-[#292720] leading-[1.75]">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-12 bg-[#FFFFFF] border border-[#E5E1D9] p-7 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#292720]">
              Need support on a similar workflow?
            </h2>
            <p className="mt-1 text-sm text-[#777166]">
              Share your project goals for a customized quote or Upwork consultation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/', { sectionId: 'quote' })}
            className="px-5 py-3 text-xs font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Free Quote
          </button>
        </div>
      </div>
    </article>
  );
}

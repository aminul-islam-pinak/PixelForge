import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BlogPost } from '../types/api';
import { useRouter } from '../lib/router';

export function BlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  const { navigate } = useRouter();
  const preview = posts.slice(0, 3);

  if (preview.length === 0) return null;

  return (
    <section className="bg-[#F0EDE6]/60 py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Knowledge Center
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Field Notes on Dataset Quality &amp; Store Operations.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#292720] hover:text-[#A58B72] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            <span>Explore All Articles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {preview.map((post) => (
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
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#292720] hover:text-[#A58B72] cursor-pointer transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

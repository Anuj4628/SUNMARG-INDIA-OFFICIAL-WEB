import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Clock, User } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogContentRenderer } from '@/components/blog/BlogContentRenderer';
import { BlogTableOfContents } from '@/components/blog/BlogTableOfContents';
import { BlogShareControls } from '@/components/blog/BlogShareControls';
import { BlogServiceCta } from '@/components/blog/BlogServiceCta';
import {
  formatBlogDate,
  getAdjacentArticles,
  getArticleBySlug,
  getRelatedArticles,
} from '@/data/blog/blogData';
import { phpCmsApi } from '@/services/phpCmsApi';
import { normalizePublicBlog } from '@/utils/normalizeBlog';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { seoConfig } from '@/seo/seoConfig';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/seo/schemas/schemaBuilders';

export function BlogDetailPage() {
  const { slug } = useParams();
  const staticMatch = getArticleBySlug(slug);
  const [article, setArticle] = useState(staticMatch || null);
  const [loadingRemote, setLoadingRemote] = useState(!staticMatch);

  useEffect(() => {
    const initial = getArticleBySlug(slug);
    setArticle(initial || null);
    setLoadingRemote(!initial);

    let active = true;
    phpCmsApi
      .getBlog({ slug, scope: 'public' })
      .then((res) => {
        if (!active) return;
        if (res?.blog) {
          setArticle(normalizePublicBlog(res.blog));
        }
      })
      .catch(() => {
        // Keep static fallback if available
      })
      .finally(() => {
        if (active) setLoadingRemote(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (article && typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'blog_article_view',
        article_slug: article.slug,
        article_category: article.category,
      });
    }
  }, [article]);

  if (loadingRemote && !article) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAF9F5] text-sm font-semibold text-[#0A5424]">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/blog/${article.slug}`;
  const canonicalUrl = seoConfig.buildCanonicalUrl(canonicalPath);
  const relatedArticles = getRelatedArticles(article, 3);
  const { prev, next } = getAdjacentArticles(article.slug);

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.HOME) },
      { name: 'Blog', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.BLOG) },
      { name: article.category, url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.BLOG) },
      { name: article.title, url: canonicalUrl },
    ]),
    {
      ...buildArticleSchema({
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.publishedDate,
        dateModified: article.modifiedDate || article.publishedDate,
        author: {
          '@type': 'Organization',
          name: article.author?.name || 'Sunmarg India Editorial Team',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      }),
    },
    ...(Array.isArray(article.faqs) && article.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0A1F14]">
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={canonicalPath}
        ogType="article"
        ogImage={
          typeof article.featuredImage?.src === 'string' &&
          article.featuredImage.src.startsWith('http')
            ? article.featuredImage.src
            : typeof article.featuredImage?.src === 'string'
              ? `${seoConfig.siteUrl}${article.featuredImage.src}`
              : ''
        }
        schemas={schemas}
      />

      {/* Article Header */}
      <header className="border-b border-[#0A5424]/10 bg-white pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4A6254]">
            <Link to={ROUTE_PATHS.HOME} className="hover:text-[#0A5424] hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
            <Link to={ROUTE_PATHS.BLOG} className="hover:text-[#0A5424] hover:underline">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
            <span className="text-[#0A5424]">{article.category}</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
            <span className="truncate font-semibold text-[#062E14]">{article.title}</span>
          </nav>

          <span className="inline-flex items-center rounded-full bg-[#E6F1EA] px-3.5 py-1 text-xs font-bold tracking-wide text-[#0A5424]">
            {article.category}
          </span>

          <h1 className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.16] tracking-tight text-[#062E14] sm:text-4xl lg:text-[2.7rem]">
            {article.title}
          </h1>

          {/* Meta Row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A5424]/10 pt-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#3D5245] sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#062E14]">
                <User className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
                {article.author?.name}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
                Published {formatBlogDate(article.publishedDate)}
                {article.modifiedDate && article.modifiedDate !== article.publishedDate && (
                  <span className="text-[#4A6254]">
                    {' '}
                    · Updated {formatBlogDate(article.modifiedDate)}
                  </span>
                )}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
                {article.readingTimeMinutes} min read
              </span>
            </div>

            <BlogShareControls title={article.title} url={canonicalUrl} />
          </div>

          {/* Featured Cover Image (LCP — eager loaded) */}
          {article.featuredImage?.src && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#0A5424]/12 bg-[#E6F1EA] shadow-sm">
              <div className="aspect-video w-full">
                <img
                  src={article.featuredImage.src}
                  alt={article.featuredImage.alt || article.title}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Article Body + Sticky TOC */}
      <main className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <BlogTableOfContents items={article.toc} />
              <BlogContentRenderer article={article} />
              <BlogServiceCta category={article.category} articleSlug={article.slug} />

              {/* Previous / Next Article Navigation */}
              <nav
                aria-label="Adjacent articles"
                className="mt-10 grid grid-cols-1 gap-4 border-t border-[#0A5424]/12 pt-8 sm:grid-cols-2 print:hidden"
              >
                {prev ? (
                  <Link
                    to={`/blog/${prev.slug}`}
                    className="group rounded-xl border border-[#0A5424]/15 bg-white p-4 transition-colors hover:border-[#0A5424]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A5424]">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Previous Article
                    </span>
                    <p className="mt-1.5 line-clamp-2 font-display text-sm font-bold text-[#062E14] group-hover:text-[#0A5424]">
                      {prev.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}

                {next && (
                  <Link
                    to={`/blog/${next.slug}`}
                    className="group rounded-xl border border-[#0A5424]/15 bg-white p-4 text-left transition-colors hover:border-[#0A5424] sm:text-right"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A5424]">
                      Next Article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <p className="mt-1.5 line-clamp-2 font-display text-sm font-bold text-[#062E14] group-hover:text-[#0A5424]">
                      {next.title}
                    </p>
                  </Link>
                )}
              </nav>
            </div>

            {/* Desktop Sticky Sidebar TOC */}
            <div className="hidden lg:col-span-4 lg:block">
              <BlogTableOfContents items={article.toc} />
            </div>
          </div>
        </div>
      </main>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-[#0A5424]/10 bg-white py-12 sm:py-16 print:hidden">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#0A5424] uppercase">
                  Keep Reading
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#062E14] sm:text-3xl">
                  Related Guides &amp; Insights
                </h2>
              </div>
              <Link
                to={ROUTE_PATHS.BLOG}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A5424] hover:underline"
              >
                View All 25 Articles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related) => (
                <BlogCard key={related.id} article={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default BlogDetailPage;

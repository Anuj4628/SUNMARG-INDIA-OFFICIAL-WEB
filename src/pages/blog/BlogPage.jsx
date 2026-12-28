import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock, RotateCcw, Search, X } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { BlogCard } from '@/components/blog/BlogCard';
import { BLOG_CATEGORIES } from '@/data/blog/blogCategories';
import {
  blogArticles as staticBlogArticles,
  featuredBlogArticle as staticFeaturedArticle,
  formatBlogDate,
} from '@/data/blog/blogData';
import { phpCmsApi } from '@/services/phpCmsApi';
import { normalizePublicBlog } from '@/utils/normalizeBlog';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { seoConfig } from '@/seo/seoConfig';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/seo/schemas/schemaBuilders';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState(staticBlogArticles);
  const [categories, setCategories] = useState(BLOG_CATEGORIES);

  useEffect(() => {
    let active = true;
    phpCmsApi
      .listBlogs({ scope: 'public' })
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res?.blogs)) {
          setArticles(res.blogs.map(normalizePublicBlog).filter(Boolean));
        }
        if (Array.isArray(res?.categories) && res.categories.length > 0) {
          setCategories([
            'All Articles',
            ...res.categories.map((c) => (typeof c === 'string' ? c : c.name)).filter(Boolean),
          ]);
        }
      })
      .catch(() => {
        // Keep static blogArticles fallback when PHP/SQLite API is unavailable (e.g. Vite dev/prerender)
      });
    return () => {
      active = false;
    };
  }, []);

  const featuredBlogArticle = useMemo(
    () => articles.find((a) => a.featured) || articles[0] || staticFeaturedArticle,
    [articles],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView =
    selectedCategory === 'All Articles' && normalizedQuery.length === 0;

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Articles' ||
        article.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.primaryKeyword,
        ...(article.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [articles, selectedCategory, normalizedQuery]);

  const gridArticles = useMemo(() => {
    if (isDefaultView && featuredBlogArticle) {
      return filteredArticles.filter(
        (article) => article.slug !== featuredBlogArticle.slug
      );
    }
    return filteredArticles;
  }, [filteredArticles, isDefaultView]);

  const resetFilters = () => {
    setSelectedCategory('All Articles');
    setSearchQuery('');
  };

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.HOME) },
      { name: 'Blog', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.BLOG) },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Sunmarg India Digital Insights & Blog',
      description:
        'Practical guides on website development, SEO, domain registration, web hosting, business email, Google Workspace, ISO certification, and digital marketing in India.',
      url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.BLOG),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0A1F14]">
      <SeoHead
        title="Blog & Digital Insights | Websites, SEO, Hosting & Business Growth — SUNMARG INDIA"
        description="Read practical, India-focused guides on website development pricing, SEO, domain registration, web hosting, Google Workspace, ISO certification, and online lead generation."
        path={ROUTE_PATHS.BLOG}
        schemas={schemas}
      />

      {/* Blog Hero */}
      <section className="border-b border-[#0A5424]/10 bg-white pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0A5424]/15 bg-[#E6F1EA]/70 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0A5424] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Digital Insights &amp; Resources
              </div>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#062E14] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
                Insights That Help Your Business Grow
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3D5245] sm:text-[17px]">
                Clear, practical guides on business websites, technical SEO, domain &amp; hosting
                infrastructure, Google Workspace, ISO readiness, and digital marketing for Indian
                businesses.
              </p>
            </div>

            {/* Search Input */}
            <div className="lg:col-span-5">
              <label htmlFor="blog-search" className="sr-only">
                Search blog articles
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0A5424]/70"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles (e.g., website cost, SEO, ISO, hosting)..."
                  className="w-full rounded-full border border-[#0A5424]/20 bg-[#FAF9F5] py-3.5 pr-11 pl-11 text-sm text-[#062E14] placeholder:text-[#5B7264] focus:border-[#0A5424] focus:bg-white focus:ring-2 focus:ring-[#0A5424]/20 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#4A6254] hover:bg-[#E6F1EA] hover:text-[#062E14]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter articles by category"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                    isActive
                      ? 'bg-[#0A5424] text-white shadow-sm shadow-[#0A5424]/20'
                      : 'border border-[#0A5424]/15 bg-[#FAF9F5] text-[#264232] hover:border-[#0A5424]/35 hover:bg-[#E6F1EA]/65 hover:text-[#062E14]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Featured Article (Default View) */}
          {isDefaultView && featuredBlogArticle && (
            <div className="mb-12">
              <p className="mb-4 text-xs font-bold tracking-[0.16em] text-[#0A5424] uppercase">
                Featured Guide
              </p>
              <article className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-[#0A5424]/15 bg-white shadow-[0_12px_36px_-14px_rgba(6,46,20,0.12)] transition-all duration-300 hover:border-[#0A5424]/35 lg:grid-cols-12">
                <div className="relative aspect-video overflow-hidden bg-[#E6F1EA] lg:col-span-7">
                  <img
                    src={featuredBlogArticle.featuredImage.src}
                    alt={featuredBlogArticle.featuredImage.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-[#E6F1EA] px-3 py-1 text-xs font-bold text-[#0A5424]">
                      {featuredBlogArticle.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A6254]">
                      <Clock className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
                      {featuredBlogArticle.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#062E14] transition-colors group-hover:text-[#0A5424] sm:text-3xl">
                    <Link
                      to={`/blog/${featuredBlogArticle.slug}`}
                      className="after:absolute after:inset-0 focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#0A5424]"
                    >
                      {featuredBlogArticle.title}
                    </Link>
                  </h2>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#3D5245] sm:text-base">
                    {featuredBlogArticle.excerpt}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#0A5424]/10 pt-5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#4A6254]">
                      <Calendar className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
                      Updated {formatBlogDate(featuredBlogArticle.modifiedDate)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A5424]">
                      Read Article
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* Results Summary Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#3D5245]">
              Showing{' '}
              <strong className="font-bold text-[#062E14]">{filteredArticles.length}</strong>{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
              {selectedCategory !== 'All Articles' ? ` in ${selectedCategory}` : ''}
              {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ''}
            </p>

            {!isDefaultView && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0A5424]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A5424] transition-colors hover:bg-[#E6F1EA]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Filters
              </button>
            )}
          </div>

          {/* Articles Grid */}
          {gridArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#0A5424]/15 bg-white px-6 py-16 text-center">
              <p className="font-display text-xl font-bold text-[#062E14]">
                No matching articles found
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#3D5245]">
                Try clearing your search terms or switching back to All Articles to browse all 25
                guides.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0A5424] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#063A18]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default BlogPage;

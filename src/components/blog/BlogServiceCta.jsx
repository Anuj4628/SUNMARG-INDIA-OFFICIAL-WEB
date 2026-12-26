import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_SERVICE_MAP } from '@/data/blog/blogCategories';
import { ROUTE_PATHS } from '@/routes/routePaths';

export function BlogServiceCta({ category, articleSlug }) {
  const cta =
    CATEGORY_SERVICE_MAP[category] || CATEGORY_SERVICE_MAP['Website Development'];

  const trackServiceClick = () => {
    if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'blog_service_cta_click',
        article_slug: articleSlug,
        service_path: cta.servicePath,
      });
    }
  };

  return (
    <section className="my-10 rounded-2xl bg-[#0A5424] p-7 text-white shadow-lg shadow-[#062E14]/15 sm:p-9 print:hidden">
      <p className="text-xs font-bold tracking-[0.16em] text-[#A8DFBA] uppercase">
        Sunmarg India — {cta.serviceName}
      </p>
      <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-[28px]">
        {cta.ctaHeading}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E6F1EA] sm:text-base">
        {cta.ctaDescription}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to={cta.servicePath}
          onClick={trackServiceClick}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#062E14] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FAF9F5]"
        >
          {cta.ctaButtonText}
          <ArrowRight className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
        </Link>

        <Link
          to={ROUTE_PATHS.CONTACT}
          className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        >
          Request a Consultation
        </Link>
      </div>
    </section>
  );
}

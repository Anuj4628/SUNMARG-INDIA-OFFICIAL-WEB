import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileQuestion } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { ROUTE_PATHS } from '@/routes/routePaths';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0A1F14]">
      <SeoHead
        title="Page Not Found (404) | SUNMARG INDIA"
        description="The page you are looking for could not be found on Sunmarg India."
        robots="noindex, nofollow"
        path=""
      />

      <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center sm:py-32">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0A5424]/15 bg-[#E6F1EA] text-[#0A5424]">
          <FileQuestion className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-bold tracking-[0.18em] text-[#0A5424] uppercase">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#062E14] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D5245]">
          The page or article URL you requested does not exist or may have moved. Explore our
          services, insights, or return to the homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={ROUTE_PATHS.HOME}
            className="inline-flex items-center gap-2 rounded-full bg-[#0A5424] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#063A18]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to={ROUTE_PATHS.BLOG}
            className="inline-flex items-center gap-2 rounded-full border border-[#0A5424]/25 bg-white px-6 py-3 text-sm font-bold text-[#062E14] transition-colors hover:bg-[#E6F1EA]/60"
          >
            Browse Blog
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default NotFoundPage;

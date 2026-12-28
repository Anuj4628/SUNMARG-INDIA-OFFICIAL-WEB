import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { portfolioProjects } from '@/data/portfolio/portfolioData';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { seoConfig } from '@/seo/seoConfig';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '@/seo/schemas/schemaBuilders';

export function PortfolioDetailPage() {
  const { slug } = useParams();
  const project = portfolioProjects.find((p) => p.id === slug) || null;

  if (!project) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/portfolio/${project.id}`;
  const canonicalUrl = seoConfig.buildCanonicalUrl(canonicalPath);

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.HOME) },
      { name: 'Portfolio', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.PORTFOLIO) },
      { name: project.name, url: canonicalUrl },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.name,
      description: project.alt || project.industry,
      url: canonicalUrl,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#062E14]">
      <SeoHead
        title={`${project.name} | Portfolio — SUNMARG INDIA`}
        description={`${project.name} — ${project.industry}.`}
        path={canonicalPath}
        ogImage={
          typeof project.image === 'string' && project.image.startsWith('http')
            ? project.image
            : typeof project.image === 'string'
              ? `${seoConfig.siteUrl}${project.image}`
              : ''
        }
        schemas={schemas}
      />

      <section className="mx-auto w-[90%] max-w-5xl py-10 sm:py-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4A6254]"
        >
          <Link to={ROUTE_PATHS.HOME} className="hover:text-[#0A5424] hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
          <Link to={ROUTE_PATHS.PORTFOLIO} className="hover:text-[#0A5424] hover:underline">
            Portfolio
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
          <span className="font-semibold text-[#062E14]">{project.name}</span>
        </nav>

        <span className="inline-flex rounded-full bg-[#E6F1EA] px-3.5 py-1 text-xs font-bold text-[#0A5424]">
          {project.category}
        </span>

        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#062E14] sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-2 text-base font-medium text-[#3D5245]">{project.industry}</p>

        <div className="mt-7 overflow-hidden rounded-2xl border border-[#0A5424]/15 bg-white shadow-sm">
          <img
            src={project.image}
            alt={project.alt}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.url &&
            (project.isInternal ? (
              <Link
                to={project.url}
                className="inline-flex items-center gap-2 rounded-full bg-[#0A5424] px-6 py-3 text-sm font-bold text-white hover:bg-[#063A18]"
              >
                Enquire About This Solution
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A5424] px-6 py-3 text-sm font-bold text-white hover:bg-[#063A18]"
              >
                Visit Live Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}

          <Link
            to={ROUTE_PATHS.PORTFOLIO}
            className="inline-flex items-center gap-2 rounded-full border border-[#0A5424]/25 bg-white px-5 py-3 text-sm font-bold text-[#062E14] hover:bg-[#E6F1EA]/60"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default PortfolioDetailPage;

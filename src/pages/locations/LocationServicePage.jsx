import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
} from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { getLocationPageBySlug } from '@/data/locations/maharashtraLocationsData';
import { portfolioProjects } from '@/data/portfolio/portfolioData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { seoConfig } from '@/seo/seoConfig';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

export function LocationServicePage({ slug }) {
  const page = getLocationPageBySlug(slug);

  if (!page) {
    return <NotFoundPage />;
  }

  const canonicalUrl = seoConfig.buildCanonicalUrl(page.path);

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.HOME) },
      { name: 'Services', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.SERVICES) },
      { name: `${page.serviceFocus} — ${page.location}`, url: canonicalUrl },
    ]),
    buildServiceSchema({
      name: `${page.serviceFocus} in ${page.location}`,
      description: page.seoDescription,
      areaServed: page.location,
      url: canonicalUrl,
    }),
  ];

  // Add LocalBusiness schema ONLY when the target city matches our verified South Mumbai / Mumbai office
  if (page.hasPhysicalOffice) {
    schemas.push(
      buildLocalBusinessSchema({
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.contactEmail,
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon',
          addressLocality: 'Mumbai',
          addressRegion: 'MH',
          postalCode: '400004',
          addressCountry: 'IN',
        },
      })
    );
  }

  const featuredSamples = portfolioProjects.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0A1F14]">
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        schemas={schemas}
      />

      {/* Hero Section */}
      <section className="border-b border-[#0A5424]/10 bg-white pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4A6254]"
          >
            <Link to={ROUTE_PATHS.HOME} className="hover:text-[#0A5424] hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
            <Link to={ROUTE_PATHS.SERVICES} className="hover:text-[#0A5424] hover:underline">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A5424]/50" aria-hidden="true" />
            <span className="font-semibold text-[#062E14]">
              {page.serviceFocus} — {page.location}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0A5424]/15 bg-[#E6F1EA]/75 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-[#0A5424] uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {page.eyebrow}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-[#062E14] sm:text-4xl lg:text-[2.75rem]">
                {page.h1}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5245] sm:text-[17px]">
                {page.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A5424] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0A5424]/20 transition-all hover:-translate-y-0.5 hover:bg-[#063A18]"
                >
                  Request a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0A5424]/25 bg-[#FAF9F5] px-5 py-3.5 text-sm font-bold text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]/60"
                >
                  <Phone className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#0A5424]/15 bg-[#E6F1EA] shadow-sm">
                <img
                  src={page.heroImage}
                  alt={page.heroAlt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Business Context & Use Cases */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-[#0A5424] uppercase">
                Regional Focus
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#062E14] sm:text-3xl">
                {page.localContextHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5245]">
                {page.localContextParagraph}
              </p>

              <div className="mt-6 rounded-xl border border-[#0A5424]/15 bg-white p-5">
                <p className="text-xs font-bold tracking-wide text-[#0A5424] uppercase">
                  Core Service &amp; Helpful Reading
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <Link
                    to={page.primaryService.path}
                    className="rounded-full bg-[#0A5424] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#063A18]"
                  >
                    {page.primaryService.label}
                  </Link>
                  {page.relatedServices.map((srv) => (
                    <Link
                      key={srv.path}
                      to={srv.path}
                      className="rounded-full border border-[#0A5424]/20 bg-[#FAF9F5] px-4 py-1.5 text-xs font-semibold text-[#062E14] hover:border-[#0A5424] hover:bg-[#E6F1EA]"
                    >
                      {srv.label}
                    </Link>
                  ))}
                </div>
                {page.relatedBlog && (
                  <p className="mt-4 text-xs text-[#3D5245]">
                    Related guide:{' '}
                    <Link
                      to={page.relatedBlog.path}
                      className="font-semibold text-[#0A5424] underline-offset-2 hover:underline"
                    >
                      {page.relatedBlog.label}
                    </Link>
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-[#0A5424]/12 bg-white p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-[#062E14]">
                  What We Deliver for {page.location} Businesses
                </h3>
                <ul className="mt-4 space-y-3">
                  {page.useCases.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#2E4437]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0A5424]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#0A5424]/12 bg-white p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-[#062E14]">
                  Our Execution Process
                </h3>
                <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm text-[#2E4437]">
                  {page.processSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Portfolio Strip */}
      <section className="border-t border-[#0A5424]/10 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#0A5424] uppercase">
                Verified Client Work
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#062E14] sm:text-3xl">
                Recent Websites Launched by Sunmarg India
              </h2>
            </div>
            <Link
              to={ROUTE_PATHS.PORTFOLIO}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A5424] hover:underline"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSamples.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-xl border border-[#0A5424]/12 bg-[#FAF9F5] transition-all hover:-translate-y-0.5 hover:border-[#0A5424]/30"
              >
                <div className="aspect-[16/10] overflow-hidden bg-white">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-base font-bold text-[#062E14]">{project.name}</p>
                  <p className="text-xs text-[#4A6254]">{project.industry}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#062E14] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-[#0A5424]/12 rounded-2xl border border-[#0A5424]/12 bg-white">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="p-6">
                <h3 className="font-display text-base font-bold text-[#062E14] sm:text-[17px]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D5245]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#0A5424]/10 bg-[#0A5424] py-12 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Ready to grow your business in {page.location}?
            </h2>
            <p className="mt-2 text-sm text-[#E6F1EA] sm:text-base">
              Speak with our South Mumbai team on {siteConfig.contact.phone} or send your
              requirements online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={ROUTE_PATHS.CONTACT}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#062E14] hover:bg-[#FAF9F5]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LocationServicePage;

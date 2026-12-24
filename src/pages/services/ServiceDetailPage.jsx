import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { ServiceVisualModule } from '@/components/services/ServiceVisualModule';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { getServiceBySlug } from '@/data/services/servicesData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

gsap.registerPlugin(ScrollTrigger);

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    window.scrollTo(0, 0);
  }, [slug]);

  useLayoutEffect(() => {
    if (!service) return undefined;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.sd-hero-stagger', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [service, slug]);

  if (!service) {
    return <NotFoundPage />;
  }

  const isGreenBg = service.themeVariant === 'green';
  const heroBg = isGreenBg ? 'bg-[#E6F1EA]' : 'bg-white';
  const explainBg = isGreenBg ? 'bg-white' : 'bg-[#FAF9F5]';
  const benefitsBg = isGreenBg ? 'bg-[#E6F1EA]' : 'bg-white';
  const faqBg = isGreenBg ? 'bg-white' : 'bg-[#FAF9F5]';

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter(Boolean);

  const schemas = [
    buildServiceSchema({
      name: service.name,
      description: service.seo.description,
      url: `${siteConfig.url}/services/${service.slug}`,
      areaServed: 'Mumbai, Maharashtra',
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Services', url: `${siteConfig.url}/services` },
      { name: service.name, url: `${siteConfig.url}/services/${service.slug}` },
    ]),
    buildFaqSchema(service.faqs),
  ];

  return (
    <>
      <SeoHead
        title={service.seo.title}
        description={service.seo.description}
        path={`/services/${service.slug}`}
        schemas={schemas}
      />

      <div ref={pageRef} className="text-[#062E14]">
        {/* 1. SERVICE HERO (Consistent Top-Editorial Alignment) */}
        <section className={`${heroBg} py-12 sm:py-16 lg:py-20`}>
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <nav aria-label="Breadcrumb" className="sd-hero-stagger mb-6">
              <ol className="flex flex-wrap items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#0A5424]/75">
                <li>
                  <Link to={ROUTE_PATHS.HOME} className="hover:text-[#062E14]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={ROUTE_PATHS.SERVICES} className="hover:text-[#062E14]">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#062E14]">{service.name}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-6 space-y-5">
                <span className="sd-hero-stagger inline-block font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  {service.hero.eyebrow}
                </span>
                <h1 className="sd-hero-stagger font-heading text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[58px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  {service.hero.heading}
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="sd-hero-stagger max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  {service.hero.description}
                </p>
                <div className="sd-hero-stagger pt-1">
                  <Link
                    to={ROUTE_PATHS.CONTACT}
                    className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#EA580C]"
                  >
                    <span>Get a Free Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border-[3px] border-[#0A5424]/15 shadow-xl">
                  <img
                    src={service.hero.image}
                    width={1200}
                    height={675}
                    alt={service.hero.alt}
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CLEAR EXPLANATION, WHY NEEDED, HOW SUNMARG HELPS & SUPPORTING VISUAL */}
        <section className={`${explainBg} py-14 sm:py-18 lg:py-20`}>
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="font-heading text-[26px] sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#062E14]">
                    What Is {service.name}?
                  </h2>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.7] text-[#1D3B28]/85 font-medium"
                  >
                    {service.whatIsIt}
                  </p>
                </div>

                <div>
                  <h2 className="font-heading text-[22px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#062E14]">
                    Why Your Business Needs It
                  </h2>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2.5 text-[15.5px] sm:text-[17px] leading-[1.7] text-[#1D3B28]/85 font-medium"
                  >
                    {service.whyNeeded}
                  </p>
                </div>

                <div>
                  <h2 className="font-heading text-[22px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#062E14]">
                    How Sunmarg India Helps
                  </h2>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2.5 text-[15.5px] sm:text-[17px] leading-[1.7] text-[#1D3B28]/85 font-medium"
                  >
                    {service.howWeHelp}
                  </p>
                </div>

                <div className="border-l-[3px] border-[#EA580C] bg-white/80 p-5 shadow-sm">
                  <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#EA580C]">
                    Real-World Example
                  </span>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-1.5 text-[15px] leading-[1.65] text-[#062E14] font-medium"
                  >
                    {service.realWorldExample}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <ServiceVisualModule slug={service.slug} />

                <div className="border-l-[3px] border-[#0A5424] bg-[#094C21] p-7 text-white">
                  <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#86EFAC] mb-4">
                    Why Choose Sunmarg India
                  </h3>
                  <ul className="space-y-3.5">
                    {service.whySunmarg.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#86EFAC] mt-0.5" aria-hidden="true" />
                        <span
                          style={{ fontFamily: 'var(--font-body)' }}
                          className="text-[15px] leading-[1.6] text-emerald-50/90 font-medium"
                        >
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. KEY FEATURES, PRACTICAL BENEFITS & STEP-BY-STEP PROCESS */}
        <section className={`${benefitsBg} py-14 sm:py-18 lg:py-20`}>
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#062E14] mb-6">
                  Key Features
                </h2>
                <div className="space-y-3">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 border border-[#0A5424]/15 bg-[#FAF9F5] p-4"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424]" aria-hidden="true" />
                      <span className="font-heading text-[15px] font-bold text-[#062E14]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#062E14] mb-6">
                  Practical Business Benefits
                </h2>
                <div className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 border border-[#0A5424]/15 bg-[#FAF9F5] p-4"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                      <span className="font-heading text-[15px] font-bold text-[#062E14]">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#062E14] mb-8">
                How the Process Works
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {service.howItWorks.map((item) => (
                  <div
                    key={item.step}
                    className="border-t-[3px] border-[#0A5424] bg-[#FAF9F5] p-6 shadow-sm"
                  >
                    <span className="font-heading text-2xl font-extrabold text-[#0A5424]/40">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-heading text-lg font-extrabold text-[#062E14]">
                      {item.title}
                    </h3>
                    <p
                      style={{ fontFamily: 'var(--font-body)' }}
                      className="mt-2 text-[14.5px] leading-[1.6] text-[#1D3B28]/85 font-medium"
                    >
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. SERVICE FAQS & RELATED SERVICES */}
        <section className={`${faqBg} py-14 sm:py-18 lg:py-20`}>
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#062E14] mb-6">
                Frequently Asked Questions
              </h2>
              <div className="border-b border-[#0A5424]/15">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="border-t border-[#0A5424]/15">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-heading text-[16.5px] font-bold text-[#062E14]">
                          {faq.question}
                        </span>
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#0A5424]/20 transition-transform duration-300 ${
                            isOpen ? 'rotate-45 bg-[#0A5424] text-white' : 'bg-white text-[#0A5424]'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      {isOpen && (
                        <p
                          style={{ fontFamily: 'var(--font-body)' }}
                          className="pb-5 text-[15px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                        >
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-heading text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em] text-[#062E14] mb-6">
                Related Services
              </h2>
              <div className="space-y-3">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="group flex items-center justify-between border border-[#0A5424]/15 bg-white p-5 transition-colors hover:border-[#0A5424] hover:bg-[#094C21] hover:text-white"
                  >
                    <div>
                      <span className="font-heading text-[11px] font-extrabold tracking-[0.16em] text-[#0A5424] group-hover:text-[#86EFAC]">
                        {rel.index}
                      </span>
                      <div className="font-heading text-lg font-bold text-[#062E14] group-hover:text-white">
                        {rel.name}
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#0A5424] group-hover:text-white" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. ENQUIRY CTA */}
        <section className="bg-[#094C21] py-16 sm:py-20 text-white text-center">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.06] tracking-[-0.03em]">
              Let&apos;s Find the Right Digital Solution for Your Business.
            </h2>
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="mx-auto mt-4 max-w-2xl text-[16px] sm:text-[18px] leading-[1.65] text-emerald-50/85 font-medium"
            >
              Tell us about your goals and requirements. Let&apos;s explore how
              Sunmarg India can help your business move forward.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={ROUTE_PATHS.CONTACT}
                className="group inline-flex items-center gap-2.5 bg-white px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#094C21] transition-colors hover:bg-[#EA580C] hover:text-white"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTE_PATHS.CONTACT}
                className="inline-flex items-center gap-2.5 border border-white/30 bg-white/10 px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#094C21]"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

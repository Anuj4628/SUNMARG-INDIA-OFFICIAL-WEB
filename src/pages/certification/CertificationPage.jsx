import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { CertificationCta } from '@/components/certification/CertificationCta';
import { CertificationFaq } from '@/components/certification/CertificationFaq';
import { Footer } from '@/components/home/Footer';
import {
  certificationImages,
  certificationOverviewData,
} from '@/data/certifications/certificationsData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/seo/schemas/schemaBuilders';

gsap.registerPlugin(ScrollTrigger);

const CAT_ICONS = {
  shield: ShieldCheck,
  badge: BadgeCheck,
  file: FileCheck2,
  building: Building2,
  layers: Layers,
  compass: Compass,
};

export function CertificationPage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.cert-hero-stagger', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Certification', url: `${siteConfig.url}/certification` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title={certificationOverviewData.seo.title}
        description={certificationOverviewData.seo.description}
        path={ROUTE_PATHS.CERTIFICATION}
        schemas={schemas}
      />

      <div ref={pageRef} className="text-[#062E14]">
        {/* SECTION 1 – HERO */}
        <section className="bg-[#FAF9F5] py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <nav aria-label="Breadcrumb" className="cert-hero-stagger mb-6">
              <ol className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#0A5424]/75">
                <li>
                  <Link to={ROUTE_PATHS.HOME} className="hover:text-[#062E14]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#062E14]">Certification</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-6 space-y-5">
                <span className="cert-hero-stagger inline-block font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  {certificationOverviewData.hero.eyebrow}
                </span>
                <h1 className="cert-hero-stagger font-heading text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[60px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  {certificationOverviewData.hero.heading}
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="cert-hero-stagger max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  {certificationOverviewData.hero.description}
                </p>
                <div className="cert-hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href={certificationOverviewData.hero.primaryCta.href}
                    className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#EA580C]"
                  >
                    <span>{certificationOverviewData.hero.primaryCta.label}</span>
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  </a>
                  <Link
                    to={certificationOverviewData.hero.secondaryCta.to}
                    className="group inline-flex items-center gap-2.5 border border-[#0A5424]/30 bg-white px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]"
                  >
                    <span>{certificationOverviewData.hero.secondaryCta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative pb-4 pr-4">
                <div
                  className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 bg-[#0A5424]"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden border-[3px] border-white bg-[#063A18] shadow-xl">
                  <img
                    src={certificationImages.overviewHero}
                    width={1280}
                    height={720}
                    alt="Sunmarg India certification consultants reviewing quality compliance plans"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 – INTRODUCTION */}
        <section className="bg-[#E6F1EA] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-5 overflow-hidden border-[2px] border-white shadow-lg">
                <img
                  src={certificationImages.overviewIntro}
                  width={1152}
                  height={864}
                  alt="Corporate environment representing business credibility and standards"
                  loading="lazy"
                  className="h-[260px] sm:h-[340px] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  {certificationOverviewData.intro.eyebrow}
                </span>
                <h2 className="font-heading text-[30px] sm:text-[40px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
                  {certificationOverviewData.intro.heading}
                </h2>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="text-[15.5px] sm:text-[17px] leading-[1.68] text-[#1D3B28]/85 font-medium"
                >
                  {certificationOverviewData.intro.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {certificationOverviewData.intro.benefits.map((b) => (
                    <div key={b.title} className="border-t-[3px] border-[#0A5424] bg-white p-5 shadow-sm">
                      <Award className="h-5 w-5 text-[#0A5424] mb-2.5" aria-hidden="true" />
                      <h3 className="font-heading text-base font-extrabold text-[#062E14]">
                        {b.title}
                      </h3>
                      <p
                        style={{ fontFamily: 'var(--font-body)' }}
                        className="mt-1.5 text-[13.5px] leading-[1.55] text-[#1D3B28]/80 font-medium"
                      >
                        {b.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 – EXPLORE OUR CERTIFICATIONS */}
        <section id="explore-certifications" className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl space-y-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                OUR CERTIFICATION SERVICES
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
                Explore Our Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificationOverviewData.categories.map((cat) => {
                const IconComponent = CAT_ICONS[cat.iconKey] || Award;
                return (
                  <Link
                    key={cat.title}
                    to={cat.to}
                    className="group flex flex-col justify-between overflow-hidden border border-[#0A5424]/15 bg-[#FAF9F5] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0A5424] hover:bg-[#094C21] hover:text-white hover:shadow-xl"
                  >
                    <div>
                      <div className="relative h-56 w-full overflow-hidden bg-white">
                        <img
                          src={cat.image}
                          width={1280}
                          height={720}
                          alt={cat.title}
                          loading="lazy"
                          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 inline-flex h-10 w-10 items-center justify-center bg-[#062E14]/85 text-[#86EFAC]">
                          <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="p-6">
                        <h3 className="font-heading text-xl font-extrabold text-[#062E14] group-hover:text-white">
                          {cat.title}
                        </h3>
                        <p
                          style={{ fontFamily: 'var(--font-body)' }}
                          className="mt-2 text-[14.5px] leading-[1.6] text-[#1D3B28]/85 font-medium group-hover:text-emerald-50/85"
                        >
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-[#0A5424] group-hover:text-[#86EFAC]">
                      <span>Explore More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 – WHY CHOOSE SUNMARG INDIA */}
        <section className="bg-[#094C21] py-16 sm:py-20 text-white">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl space-y-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#86EFAC]">
                WHY CHOOSE SUNMARG INDIA
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                Clear Guidance at Every Step.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {certificationOverviewData.whyChoose.map((item) => (
                <div key={item.number} className="border-t-2 border-[#86EFAC] bg-[#063A18] p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-[#86EFAC]">
                      {item.number}
                    </span>
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#86EFAC]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2 text-[14.5px] leading-[1.6] text-emerald-50/80 font-medium"
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 – OUR CERTIFICATION PROCESS */}
        <section className="bg-[#E6F1EA] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl space-y-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                OUR PROCESS
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
                Six-Step Certification Support
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certificationOverviewData.process.map((item) => (
                <div key={item.step} className="border-l-[3px] border-[#0A5424] bg-white p-6 shadow-sm">
                  <span className="font-heading text-2xl font-extrabold text-[#0A5424]/40">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-extrabold text-[#062E14]">
                    {item.title}
                  </h3>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-1.5 text-[14.5px] leading-[1.6] text-[#1D3B28]/85 font-medium"
                  >
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 – INDUSTRIES WE SERVE */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl space-y-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                INDUSTRIES WE SERVE
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
                Supporting Compliance Across Sectors
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {certificationOverviewData.industries.map((ind) => (
                <div
                  key={ind.title}
                  className="group relative h-52 overflow-hidden bg-[#062E14]"
                >
                  <img
                    src={ind.image}
                    width={1152}
                    height={864}
                    alt={ind.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062E14]/90 via-[#062E14]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-heading text-sm sm:text-base font-extrabold text-white">
                      {ind.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 – FAQ */}
        <CertificationFaq items={certificationOverviewData.faqs} bgClass="bg-[#FAF9F5]" />

        {/* SECTION 8 – FINAL CTA */}
        <CertificationCta
          heading="Ready to Take Your Business to the Next Level?"
          description="Connect with Sunmarg India for structured guidance on ISO standards, CE marking, GST, and MSME Udyam registration."
        />
      </div>

      <Footer />
    </>
  );
}

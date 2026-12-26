import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Cloud,
  Code2,
  Globe,
  Mail,
  Megaphone,
  Server,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { servicesData } from '@/data/services/servicesData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { maharashtraLocationPages } from '@/data/locations/maharashtraLocationsData';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/seo/schemas/schemaBuilders';
import webDevHeroImg from '@/assets/images/services/website-development/website-development-hero.webp';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  globe: Globe,
  server: Server,
  mail: Mail,
  award: Award,
  code: Code2,
  trending: TrendingUp,
  share: Share2,
  cloud: Cloud,
  megaphone: Megaphone,
};

const GRID_SPANS = [
  'lg:col-span-6',
  'lg:col-span-6',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-6',
  'lg:col-span-6',
];

const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Integrated Technology & Marketing',
    description:
      'From domain registration and hosting to website development and SEO, every service works together cleanly.',
  },
  {
    number: '02',
    title: 'South Mumbai & Global Standards',
    description:
      'Based in South Mumbai, we deliver responsive, clean-coded solutions designed for Indian and international buyers.',
  },
  {
    number: '03',
    title: 'Transparent Guidance',
    description:
      'Clear scopes, honest recommendations, and dependable post-launch support without exaggerated promises.',
  },
];

export function ServicesPage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.srv-hero-stagger', {
        y: 22,
        duration: 0.6,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power3.out',
      });
      gsap.from('.srv-grid-card', {
        y: 22,
        duration: 0.55,
        stagger: 0.06,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#services-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Services', url: `${siteConfig.url}/services` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="IT & Digital Marketing Services in Mumbai | Sunmarg India"
        description="Explore all 9 services from Sunmarg India in South Mumbai: Domain Registration, Web Hosting, Email Hosting, ISO Certification support, Website Development, SEO, Social Media, Google Workspace, and Google Ads."
        path={ROUTE_PATHS.SERVICES}
        schemas={schemas}
      />

      <div ref={pageRef} className="text-[#062E14]">
        {/* 1. SERVICES HERO */}
        <section className="bg-[#FAF9F5] py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <nav aria-label="Breadcrumb" className="srv-hero-stagger mb-6">
              <ol className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#0A5424]/75">
                <li>
                  <Link to={ROUTE_PATHS.HOME} className="hover:text-[#062E14]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#062E14]">Services</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-6 space-y-5">
                <div className="srv-hero-stagger inline-flex items-center gap-3">
                  <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
                  <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                    OUR SERVICES
                  </span>
                </div>

                <h1 className="srv-hero-stagger font-heading text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[60px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  Digital Solutions That Power Your Business Forward.
                </h1>

                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="srv-hero-stagger max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  From building your digital identity to expanding your online
                  reach, we provide the technology and strategies businesses need
                  to grow with confidence.
                </p>

                <div className="srv-hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#services-grid"
                    className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#EA580C]"
                  >
                    <span>Explore Our Services</span>
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  </a>

                  <Link
                    to={ROUTE_PATHS.CONTACT}
                    className="group inline-flex items-center gap-2.5 border border-[#0A5424]/30 bg-white px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]"
                  >
                    <span>Talk to Our Team</span>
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
                    src={webDevHeroImg}
                    width={1200}
                    height={675}
                    alt="Sunmarg India UI/UX and web technology workstation"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ASYMMETRIC EDITORIAL SERVICES GRID */}
        <section id="services-grid" className="bg-[#E6F1EA] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
              {servicesData.map((service, idx) => {
                const IconComponent = SERVICE_ICONS[service.iconKey] || Globe;
                const spanClass = GRID_SPANS[idx] || 'lg:col-span-4';

                return (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className={`srv-grid-card group flex flex-col justify-between overflow-hidden border border-[#0A5424]/15 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0A5424] hover:bg-[#094C21] hover:text-white hover:shadow-[0_24px_50px_-16px_rgba(6,46,20,0.3)] ${spanClass}`}
                  >
                    <div>
                      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#062E14]">
                        <img
                          src={service.hero.image}
                          width={1200}
                          height={675}
                          alt={service.hero.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#062E14]/80 text-[#86EFAC] backdrop-blur-sm">
                          <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="absolute top-3 right-3 border border-white/25 bg-[#062E14]/80 px-2.5 py-1 font-heading text-xs font-extrabold tracking-[0.18em] text-white backdrop-blur-sm">
                          {service.index}
                        </span>
                      </div>

                      <div className="p-6 sm:p-7">
                        <h2 className="font-heading text-[21px] sm:text-[23px] font-extrabold tracking-[-0.02em] text-[#062E14] transition-colors group-hover:text-white">
                          {service.name}
                        </h2>
                        <p
                          style={{ fontFamily: 'var(--font-body)' }}
                          className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#1D3B28]/85 font-medium transition-colors group-hover:text-emerald-50/85"
                        >
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 sm:px-7 sm:pb-7 flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-[#0A5424] transition-colors group-hover:text-[#86EFAC]">
                      <span>Explore Service</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. WHY BUSINESSES CHOOSE SUNMARG INDIA */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl space-y-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                WHY SUNMARG INDIA
              </span>
              <h2 className="font-heading text-[30px] sm:text-[40px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
                Reliable Digital Solutions Under One Roof.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_CHOOSE_POINTS.map((item) => (
                <div
                  key={item.number}
                  className="border-t-[3px] border-[#0A5424] bg-[#FAF9F5] p-7"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-heading text-xs font-extrabold tracking-[0.18em] text-[#0A5424]">
                      {item.number}
                    </span>
                    <CheckCircle2 className="h-5 w-5 text-[#0A5424]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-[#062E14]">
                    {item.title}
                  </h3>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2.5 text-[15px] leading-[1.6] text-[#1D3B28]/85 font-medium"
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3.5 REGIONAL SERVICE COVERAGE ACROSS MAHARASHTRA */}
        <section className="border-t border-[#0A5424]/10 bg-[#FAF9F5] py-14 sm:py-16">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
                Regional Coverage
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#062E14]">
                Serving Businesses Across Mumbai &amp; Maharashtra
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#1D3B28]/80">
                From our Girgaon, South Mumbai office, we deliver website development, SEO, and
                digital marketing solutions to businesses across these commercial hubs:
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {maharashtraLocationPages.map((loc) => (
                <Link
                  key={loc.slug}
                  to={loc.path}
                  className="group flex items-center justify-between border border-[#0A5424]/15 bg-white px-4 py-3 text-sm font-bold text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#094C21] hover:text-white"
                >
                  <span>
                    {loc.serviceFocus} — {loc.location}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#0A5424] transition-transform group-hover:translate-x-0.5 group-hover:text-[#86EFAC]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ENQUIRY CTA */}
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

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  Handshake,
  Headphones,
  Phone,
  ShieldCheck,
  Sliders,
  Users,
} from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { ContactInfoCards } from '@/components/contact/ContactInfoCards';
import { OfficeMapPanel } from '@/components/contact/OfficeMapPanel';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactCta } from '@/components/contact/ContactCta';
import { Footer } from '@/components/home/Footer';
import {
  contactHeroData,
  contactSeo,
  whyConnectCards,
} from '@/data/contact/contactData';
import { phpCmsApi } from '@/services/phpCmsApi';
import { siteConfig } from '@/config/site.config';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from '@/seo/schemas/schemaBuilders';

const WHY_ICONS = {
  users: Users,
  sliders: Sliders,
  headphones: Headphones,
  handshake: Handshake,
};

export function ContactPage() {
  const pageRef = useRef(null);
  const [contactSettings, setContactSettings] = useState(null);

  useEffect(() => {
    let active = true;
    phpCmsApi
      .getContactSettings()
      .then((res) => {
        if (active && res?.settings) {
          setContactSettings(res.settings);
        }
      })
      .catch(() => {
        // Fallback to static contactData when PHP API is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.ct-hero-stagger', {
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
    buildLocalBusinessSchema({
      telephone: siteConfig.contact.phone,
      email: 'sunmargind@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon',
        addressLocality: 'Mumbai',
        addressRegion: 'MH',
        postalCode: '400004',
        addressCountry: 'IN',
      },
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Contact Us', url: `${siteConfig.url}/contact` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title={contactSeo.title}
        description={contactSeo.description}
        path={contactSeo.path}
        schemas={schemas}
      />

      <div ref={pageRef} className="text-[#062E14]">
        {/* 1. CONTACT PAGE HERO – Full-Bleed Office Backdrop + Left Floating Royal Green Card */}
        <section className="relative flex min-h-[520px] sm:min-h-[580px] lg:min-h-[calc(100dvh-107px)] items-center overflow-hidden bg-[#0A5424] py-14 sm:py-20">
          {/* Full-Bleed Background Photograph */}
          <img
            src={contactHeroData.image}
            width={1152}
            height={864}
            alt={contactHeroData.alt}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Subtle Royal Green Left-to-Right Editorial Veil */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#052B12]/90 via-[#08451D]/55 to-[#0A5424]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="max-w-[600px] border-l-[3px] border-[#EA580C] bg-[#063A18]/92 p-7 sm:p-10 lg:p-12 text-white backdrop-blur-md shadow-[0_28px_70px_-16px_rgba(0,0,0,0.5)]">
              <div className="ct-hero-stagger mb-4 flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
                <span className="font-heading text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#86EFAC]">
                  {contactHeroData.eyebrow}
                </span>
              </div>

              <h1 className="ct-hero-stagger font-heading text-[32px] sm:text-[42px] lg:text-[48px] xl:text-[52px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                {contactSettings?.contact_heading || contactHeroData.heading}
              </h1>

              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="ct-hero-stagger mt-4 text-[15px] sm:text-[16.5px] leading-[1.65] text-emerald-50/85 font-medium"
              >
                {contactSettings?.contact_description || contactHeroData.description}
              </p>

              <div className="ct-hero-stagger mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={contactHeroData.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-md bg-[#EA580C] px-6 py-3.5 font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-white hover:text-[#063A18]"
                >
                  <span>{contactHeroData.primaryCta.label}</span>
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </a>

                <a
                  href={contactHeroData.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3.5 font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#063A18]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
                  <span>{contactHeroData.secondaryCta.label}</span>
                </a>
              </div>

              <div className="ct-hero-stagger mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-semibold text-emerald-100/80">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                <span>{contactHeroData.trustStatement}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CONTACT INFORMATION CARDS */}
        <ContactInfoCards settings={contactSettings} />

        {/* 3. MAIN CONTACT & ENQUIRY SECTION (MAP + FORM) */}
        <section id="enquiry-section" className="bg-[#FAF9F5] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8">
              <div className="lg:col-span-6">
                <OfficeMapPanel />
              </div>
              <div className="lg:col-span-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHY CONNECT WITH SUNMARG INDIA */}
        <section className="bg-white py-14 sm:py-18">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#062E14]">
                Why Businesses Choose Sunmarg India
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whyConnectCards.map((card) => {
                const IconComponent = WHY_ICONS[card.iconKey] || Users;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-[#0A5424]/15 bg-[#FAF9F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/35"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F1EA] text-[#0A5424] mb-4">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#062E14]">
                      {card.title}
                    </h3>
                    <p
                      style={{ fontFamily: 'var(--font-body)' }}
                      className="mt-2 text-sm leading-[1.6] text-[#1D3B28]/80 font-medium"
                    >
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. SEPARATE REUSABLE CTA */}
        <ContactCta />
      </div>

      {/* 6. SHARED FOOTER */}
      <Footer />
    </>
  );
}

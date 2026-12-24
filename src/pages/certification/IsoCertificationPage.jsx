import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { CertificationCta } from '@/components/certification/CertificationCta';
import { CertificationFaq } from '@/components/certification/CertificationFaq';
import { IsoStandardVisual } from '@/components/certification/IsoStandardVisual';
import { Footer } from '@/components/home/Footer';
import {
  certificationImages,
  isoStandardsList,
} from '@/data/certifications/certificationsData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

const ISO_FAQS = [
  {
    question: 'Does Sunmarg India issue ISO certificates directly?',
    answer:
      'No. Sunmarg India provides ISO preparation, documentation guidance, and coordination. Official certification audits and certificates are issued by independent accredited certification bodies.',
  },
  {
    question: 'Which ISO standard is most common for manufacturing and service businesses?',
    answer:
      'ISO 9001:2015 (Quality Management) is the most widely adopted standard across industries, often paired with ISO 14001 or ISO 45001.',
  },
  {
    question: 'How long does ISO certification preparation take?',
    answer:
      'Preparation timelines depend on your company size and existing documentation, typically ranging from a few weeks to a couple of months.',
  },
];

export function IsoCertificationPage() {
  const schemas = [
    buildServiceSchema({
      name: 'ISO Certification Support',
      description:
        'ISO 9001, 14001, 22000, 27001, 45001, 50001, and 13485 preparation and coordination by Sunmarg India.',
      url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_ISO}`,
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION}` },
      { name: 'ISO Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_ISO}` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="ISO Certification Support in Mumbai | Sunmarg India"
        description="Achieve excellence with ISO 9001:2015, 14001, 22000, 27001, 45001, 50001, and 13485 documentation and audit coordination in South Mumbai."
        path={ROUTE_PATHS.CERTIFICATION_ISO}
        schemas={schemas}
      />

      <div className="text-[#062E14]">
        {/* Hero */}
        <section className="bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#0A5424]/75">
                <li><Link to={ROUTE_PATHS.HOME}>Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to={ROUTE_PATHS.CERTIFICATION}>Certification</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-[#062E14]">ISO Certification</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  ISO CERTIFICATION SUPPORT
                </span>
                <h1 className="font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  Achieve Excellence with ISO Certification
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  Strengthen your business processes, improve quality standards
                  and build international credibility with expert ISO
                  certification guidance.
                </p>
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#EA580C]"
                >
                  <span>Enquire for ISO Support</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border-[3px] border-[#0A5424]/15 shadow-xl">
                  <img
                    src={certificationImages.isoHero}
                    width={1200}
                    height={675}
                    alt="Quality management professionals reviewing ISO documentation"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7 ISO Standard Cards */}
        <section className="bg-[#E6F1EA] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="mb-10 max-w-2xl space-y-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                ISO STANDARDS WE SUPPORT
              </span>
              <h2 className="font-heading text-[30px] sm:text-[40px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
                Comprehensive ISO Standards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isoStandardsList.map((std) => (
                <div
                  key={std.code}
                  className="flex flex-col justify-between border border-[#0A5424]/15 bg-white shadow-sm"
                >
                  <div>
                    <IsoStandardVisual code={std.code} title={std.title} />
                    <div className="p-6 space-y-3">
                      <h3 className="font-heading text-xl font-extrabold text-[#062E14]">
                        {std.code} – {std.title}
                      </h3>
                      <p
                        style={{ fontFamily: 'var(--font-body)' }}
                        className="text-[14.5px] leading-[1.6] text-[#1D3B28]/85 font-medium"
                      >
                        {std.description}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {std.benefits.map((b) => (
                          <li key={b} className="flex items-center gap-2 text-xs font-bold text-[#0A5424]">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      to={ROUTE_PATHS.CONTACT}
                      className="inline-flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-[#0A5424] hover:text-[#EA580C]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why ISO Matters & Process */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#062E14]">
                Why ISO Certification Matters
              </h2>
              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="text-[15.5px] leading-[1.7] text-[#1D3B28]/85 font-medium"
              >
                Beyond meeting buyer and tender prerequisites, implementing an
                ISO management system reduces process errors, clarifies team
                responsibilities, and creates consistent service delivery.
                Sunmarg India assists with documentation and audit readiness;
                official certificates are granted by accredited certification
                bodies.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { step: '01', title: 'Standard & Scope Review', detail: 'Select the right ISO standard and business scope.' },
                { step: '02', title: 'Gap Assessment', detail: 'Identify missing SOPs, records, and process controls.' },
                { step: '03', title: 'Documentation & Training', detail: 'Prepare manuals, checklists, and team awareness.' },
                { step: '04', title: 'Audit Coordination', detail: 'Coordinate assessment with an accredited certification body.' },
              ].map((p) => (
                <div key={p.step} className="border-t-[3px] border-[#0A5424] bg-[#FAF9F5] p-6">
                  <span className="font-heading text-xl font-extrabold text-[#0A5424]/45">
                    {p.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-extrabold text-[#062E14]">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#1D3B28]/80">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CertificationFaq items={ISO_FAQS} bgClass="bg-[#FAF9F5]" />

        <CertificationCta
          heading="Ready to Prepare for ISO Certification?"
          description="Speak with our team to understand documentation requirements and timelines for your organization."
        />
      </div>

      <Footer />
    </>
  );
}

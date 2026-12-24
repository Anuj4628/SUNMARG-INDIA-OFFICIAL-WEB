import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { CertificationCta } from '@/components/certification/CertificationCta';
import { IsoStandardVisual } from '@/components/certification/IsoStandardVisual';
import { Footer } from '@/components/home/Footer';
import {
  certificationImages,
  otherCertificationsList,
} from '@/data/certifications/certificationsData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

export function OtherCertificationsPage() {
  const schemas = [
    buildServiceSchema({
      name: 'Other Industry Certifications',
      description:
        'Support for GMP, PED, ISO 22000, ISO 27001, ISO 45001, ISO 50001, and ISO 13485 compliance.',
      url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_OTHER}`,
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION}` },
      { name: 'Other Certifications', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_OTHER}` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="Other Industry Certifications (GMP, PED, ISO) | Sunmarg India"
        description="Compliance and documentation assistance for GMP, PED, ISO 22000, ISO 27001, ISO 45001, ISO 50001, and ISO 13485 in Mumbai."
        path={ROUTE_PATHS.CERTIFICATION_OTHER}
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
                <li className="text-[#062E14]">Other Certifications</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  SPECIALIZED INDUSTRY COMPLIANCE
                </span>
                <h1 className="font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  Sector-Specific Certifications &amp; Export Compliance
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  From GMP and Pressure Equipment Directive (PED) to food
                  safety, information security, safety, energy, and medical
                  device standards, we help businesses prepare structured
                  compliance documentation.
                </p>
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#EA580C]"
                >
                  <span>Request Compliance Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border-[3px] border-[#0A5424]/15 shadow-xl">
                  <img
                    src={certificationImages.otherHero}
                    width={1152}
                    height={864}
                    alt="Healthcare and pharmaceutical quality compliance environment"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cards Grid */}
        <section className="bg-[#E6F1EA] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCertificationsList.map((cert) => (
                <div
                  key={cert.code}
                  className="flex flex-col justify-between border border-[#0A5424]/15 bg-white shadow-sm"
                >
                  <div>
                    <IsoStandardVisual code={cert.code} title={cert.title} />
                    <div className="p-6 space-y-3">
                      <h2 className="font-heading text-xl font-extrabold text-[#062E14]">
                        {cert.code} – {cert.title}
                      </h2>
                      <p
                        style={{ fontFamily: 'var(--font-body)' }}
                        className="text-[14.5px] leading-[1.6] text-[#1D3B28]/85 font-medium"
                      >
                        {cert.description}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {cert.benefits.map((b) => (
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

        <CertificationCta
          heading="Need Guidance on Industry-Specific Standards?"
          description="Talk to Sunmarg India about GMP, PED, or specialized ISO documentation support for your facility."
        />
      </div>

      <Footer />
    </>
  );
}

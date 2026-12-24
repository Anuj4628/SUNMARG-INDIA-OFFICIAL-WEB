import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { CertificationCta } from '@/components/certification/CertificationCta';
import { CertificationFaq } from '@/components/certification/CertificationFaq';
import { Footer } from '@/components/home/Footer';
import { certificationImages } from '@/data/certifications/certificationsData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

const CE_FAQS = [
  {
    question: 'Does every product require CE marking?',
    answer:
      'No. CE marking applies only to product categories covered by specific European Union directives or regulations (such as machinery, electrical equipment, pressure equipment, or medical devices).',
  },
  {
    question: 'When is a Notified Body required for CE conformity?',
    answer:
      'Depending on the product risk category and applicable EU directive, some products allow manufacturer self-declaration after testing and technical documentation, while higher-risk products require third-party conformity assessment by an authorized Notified Body.',
  },
  {
    question: 'How does Sunmarg India assist with CE certification?',
    answer:
      'We help manufacturers identify applicable directives, organize technical files, coordinate testing requirements, and prepare Declaration of Conformity documentation.',
  },
];

export function CeCertificationPage() {
  const schemas = [
    buildServiceSchema({
      name: 'CE Certification Support',
      description:
        'CE marking guidance, EU directive applicability, technical file preparation, and conformity assessment support.',
      url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_CE}`,
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION}` },
      { name: 'CE Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_CE}` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="CE Certification & Conformity Support | Sunmarg India"
        description="CE marking guidance, technical file documentation, and European market conformity support for Indian manufacturers and exporters."
        path={ROUTE_PATHS.CERTIFICATION_CE}
        schemas={schemas}
      />

      <div className="text-[#062E14]">
        {/* Hero */}
        <section className="bg-[#E6F1EA] py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#0A5424]/75">
                <li><Link to={ROUTE_PATHS.HOME}>Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to={ROUTE_PATHS.CERTIFICATION}>Certification</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-[#062E14]">CE Certification</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  EUROPEAN MARKET CONFORMITY
                </span>
                <h1 className="font-heading text-[34px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  CE Certification – Access the European Market with Confidence
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  Structured guidance on EU directive applicability, technical
                  documentation, and conformity assessment for Indian
                  manufacturers and exporters.
                </p>
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#EA580C]"
                >
                  <span>Consult on CE Marking</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border-[3px] border-white shadow-xl">
                  <img
                    src={certificationImages.ceHero}
                    width={1200}
                    height={675}
                    alt="Industrial manufacturing facility producing precision components for export"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What is CE & Products */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#062E14]">
                What is CE Marking?
              </h2>
              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#1D3B28]/85 font-medium"
              >
                CE marking indicates that a product falling under applicable
                European Union directives meets essential health, safety, and
                environmental protection requirements for placement in the
                European Economic Area (EEA).
              </p>
              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#1D3B28]/85 font-medium"
              >
                Not every product requires CE marking, and conformity pathways
                depend on the directive—some allow self-assessment with a
                complete Technical File, while others require Notified Body
                involvement.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-heading text-[24px] sm:text-[28px] font-extrabold text-[#062E14]">
                Products That May Require CE Marking
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Industrial Machinery',
                  'Electrical & Electronic Equipment',
                  'Pressure Equipment (PED)',
                  'Medical Devices',
                  'Personal Protective Equipment',
                  'Construction Products',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 border border-[#0A5424]/15 bg-[#FAF9F5] p-4">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0A5424]" aria-hidden="true" />
                    <span className="font-heading text-sm font-bold text-[#062E14]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Conformity Process & Essential Documentation */}
        <section className="bg-[#FAF9F5] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#062E14]">
                Conformity Assessment Process
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { step: '01', title: 'Directive Identification', detail: 'Determine which EU directives apply to your product.' },
                  { step: '02', title: 'Standards & Risk Review', detail: 'Identify harmonized EN standards and safety risks.' },
                  { step: '03', title: 'Testing & Notified Body Check', detail: 'Coordinate lab testing or Notified Body review if required.' },
                  { step: '04', title: 'Technical File & Declaration', detail: 'Compile technical documentation and EU Declaration of Conformity.' },
                ].map((item) => (
                  <div key={item.step} className="border-t-[3px] border-[#0A5424] bg-white p-5">
                    <span className="font-heading text-lg font-extrabold text-[#0A5424]/45">{item.step}</span>
                    <h3 className="mt-2 font-heading text-base font-extrabold text-[#062E14]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#1D3B28]/80">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 border-l-[3px] border-[#0A5424] bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <FileText className="h-5 w-5 text-[#0A5424]" aria-hidden="true" />
                <h3 className="font-heading text-lg font-extrabold text-[#062E14]">
                  Essential Documentation
                </h3>
              </div>
              <ul className="space-y-3 text-sm font-medium text-[#1D3B28]/85">
                <li>• Product description, drawings &amp; technical specifications</li>
                <li>• Risk assessment &amp; applicable EN standards checklist</li>
                <li>• Test reports &amp; quality control records</li>
                <li>• User manual &amp; safety instructions</li>
                <li>• EU Declaration of Conformity (DoC)</li>
              </ul>
            </div>
          </div>
        </section>

        <CertificationFaq items={CE_FAQS} bgClass="bg-white" />

        <CertificationCta
          heading="Preparing Products for European Export?"
          description="Discuss directive applicability and technical documentation with our certification support team."
        />
      </div>

      <Footer />
    </>
  );
}

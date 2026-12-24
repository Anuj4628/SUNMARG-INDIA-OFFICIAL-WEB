import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { CertificationCta } from '@/components/certification/CertificationCta';
import { CertificationFaq } from '@/components/certification/CertificationFaq';
import { Footer } from '@/components/home/Footer';
import {
  certificationImages,
  gstDocuments,
} from '@/data/certifications/certificationsData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

const GST_FAQS = [
  {
    question: 'Who needs GST registration in India?',
    answer:
      'Businesses exceeding applicable annual turnover thresholds, inter-state suppliers, e-commerce sellers, and entities voluntarily opting for GST registration.',
  },
  {
    question: 'How long does GST registration take?',
    answer:
      'Once all required documents and Aadhaar/verification steps are completed accurately, GSTIN allotment typically follows portal verification timelines.',
  },
  {
    question: 'Can Sunmarg India assist with document preparation for GST?',
    answer:
      'Yes. We help verify your business address proofs, entity documents, and bank details before filing.',
  },
];

export function GstRegistrationPage() {
  const schemas = [
    buildServiceSchema({
      name: 'GST Registration Support',
      description:
        'GST registration assistance, document verification, and application support for businesses in Mumbai and India.',
      url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_GST}`,
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION}` },
      { name: 'GST Registration', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_GST}` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="GST Registration Services in Mumbai | Sunmarg India"
        description="Simple, organized GST registration and documentation support for businesses, startups, and traders in South Mumbai by Sunmarg India."
        path={ROUTE_PATHS.CERTIFICATION_GST}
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
                <li className="text-[#062E14]">GST Registration</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  TAX &amp; BUSINESS REGISTRATION
                </span>
                <h1 className="font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  GST Registration Made Simple for Your Business
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  Get clear guidance on eligibility, document checklists, and
                  application filing so your business receives its GSTIN
                  smoothly.
                </p>
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#EA580C]"
                >
                  <span>Start GST Registration</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border-[3px] border-[#0A5424]/15 shadow-xl">
                  <img
                    src={certificationImages.gstHero}
                    width={1152}
                    height={864}
                    alt="Modern corporate office supporting GST registration and compliance"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Needs GST & Documents Required */}
        <section className="bg-[#E6F1EA] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#062E14]">
                  Who Needs GST Registration?
                </h2>
                <ul className="space-y-3 text-[15px] font-medium text-[#1D3B28]/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
                    <span>Businesses crossing statutory aggregate turnover limits</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
                    <span>Companies supplying goods or services inter-state</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
                    <span>E-commerce sellers and marketplace vendors</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
                    <span>B2B suppliers needing GST invoicing &amp; input tax credit</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#062E14] mb-6">
                  Documents Required
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {gstDocuments.map((doc) => (
                    <div key={doc.title} className="border border-[#0A5424]/15 bg-white p-5 shadow-sm">
                      <FileText className="h-5 w-5 text-[#0A5424] mb-2.5" aria-hidden="true" />
                      <h3 className="font-heading text-base font-extrabold text-[#062E14]">
                        {doc.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13.5px] leading-[1.55] text-[#1D3B28]/80">
                        {doc.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Process */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
            <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#062E14] mb-8">
              GST Registration Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { step: '01', title: 'Document Checklist', detail: 'Collect PAN, Aadhaar, business proof, and address records.' },
                { step: '02', title: 'Application Filing', detail: 'Prepare and submit GST REG-01 accurately on the portal.' },
                { step: '03', title: 'Verification', detail: 'Complete Aadhaar authentication and ARN tracking.' },
                { step: '04', title: 'GSTIN Allotment', detail: 'Receive GST Registration Certificate upon approval.' },
              ].map((item) => (
                <div key={item.step} className="border-t-[3px] border-[#0A5424] bg-[#FAF9F5] p-6">
                  <span className="font-heading text-2xl font-extrabold text-[#0A5424]/40">{item.step}</span>
                  <h3 className="mt-2 font-heading text-lg font-extrabold text-[#062E14]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#1D3B28]/80">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CertificationFaq items={GST_FAQS} bgClass="bg-[#FAF9F5]" />

        <CertificationCta
          heading="Need Help With GST Registration?"
          description="Share your business structure with our team for a clear document checklist and filing support."
        />
      </div>

      <Footer />
    </>
  );
}

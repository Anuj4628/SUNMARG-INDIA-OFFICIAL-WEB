import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { CertificationCta } from '@/components/certification/CertificationCta';
import { CertificationFaq } from '@/components/certification/CertificationFaq';
import { Footer } from '@/components/home/Footer';
import {
  certificationImages,
  msmeClassification,
} from '@/data/certifications/certificationsData';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from '@/seo/schemas/schemaBuilders';

const MSME_FAQS = [
  {
    question: 'Is Udyam Registration an official government registration?',
    answer:
      'Yes. Udyam Registration is an online registration issued through the official Ministry of MSME portal by the Government of India—not a privately issued certificate.',
  },
  {
    question: 'What information is required for Udyam Registration?',
    answer:
      'Aadhaar number of the proprietor/authorized signatory, PAN details, GSTIN (where applicable), business address, NIC activity code, and bank account details.',
  },
  {
    question: 'Who is eligible for MSME / Udyam Registration?',
    answer:
      'Manufacturing and service enterprises meeting the official Micro, Small, or Medium investment and turnover classification criteria.',
  },
];

export function MsmeRegistrationPage() {
  const schemas = [
    buildServiceSchema({
      name: 'MSME / Udyam Registration Support',
      description:
        'Guided online MSME / Udyam registration assistance for Indian micro, small, and medium enterprises.',
      url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_MSME}`,
    }),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'Certification', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION}` },
      { name: 'MSME Registration', url: `${siteConfig.url}${ROUTE_PATHS.CERTIFICATION_MSME}` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="MSME / Udyam Registration Support in Mumbai | Sunmarg India"
        description="Official MSME / Udyam online registration assistance, classification guidance, and document support for Indian businesses by Sunmarg India."
        path={ROUTE_PATHS.CERTIFICATION_MSME}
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
                <li className="text-[#062E14]">MSME / Udyam Registration</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                  UDYAM REGISTRATION SUPPORT
                </span>
                <h1 className="font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]">
                  Empower Your Business with MSME Registration
                </h1>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                >
                  Udyam Registration is the official online Government of India
                  registration for Micro, Small, and Medium Enterprises. We
                  guide entrepreneurs through accurate filing and NIC code
                  selection.
                </p>
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#EA580C]"
                >
                  <span>Apply for Udyam Support</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border-[3px] border-white shadow-xl">
                  <img
                    src={certificationImages.msmeHero}
                    width={1152}
                    height={864}
                    alt="Indian engineering and small manufacturing enterprise team"
                    loading="eager"
                    fetchPriority="high"
                    className="h-[260px] sm:h-[360px] lg:h-[420px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official MSME Classification */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#062E14]">
                Official MSME Classification
              </h2>
              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="text-[15.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
              >
                Under Government of India Udyam criteria, enterprises are
                classified by composite investment in plant &amp; machinery/equipment
                and annual turnover:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {msmeClassification.map((row) => (
                <div key={row.category} className="border-t-[3px] border-[#0A5424] bg-[#FAF9F5] p-7 shadow-sm">
                  <h3 className="font-heading text-xl font-extrabold text-[#062E14]">
                    {row.category}
                  </h3>
                  <div className="mt-4 space-y-2 text-sm font-medium text-[#1D3B28]/85">
                    <div>
                      <span className="font-bold text-[#0A5424]">Investment: </span>
                      {row.investment}
                    </div>
                    <div>
                      <span className="font-bold text-[#0A5424]">Annual Turnover: </span>
                      {row.turnover}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Process */}
        <section className="bg-[#FAF9F5] py-16 sm:py-20">
          <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#062E14]">
                Benefits of Udyam Registration
              </h2>
              <ul className="space-y-3 text-[15px] font-medium text-[#1D3B28]/85">
                {[
                  'Eligibility for priority-sector lending and MSME banking schemes',
                  'Participation preference in eligible government and PSU tenders',
                  'Protection support against delayed payments under MSMED provisions',
                  'Subsidy and reimbursement eligibility for ISO / patent initiatives where applicable',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#062E14]">
                Udyam Registration Process
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { step: '01', title: 'Aadhaar & PAN Check', detail: 'Verify proprietor or authorized signatory Aadhaar & PAN.' },
                  { step: '02', title: 'NIC Activity Selection', detail: 'Select accurate manufacturing or service NIC codes.' },
                  { step: '03', title: 'Portal Submission', detail: 'Submit investment, turnover, and bank details online.' },
                  { step: '04', title: 'Udyam Certificate', detail: 'Download official Government Udyam Registration Certificate.' },
                ].map((item) => (
                  <div key={item.step} className="border-l-[3px] border-[#0A5424] bg-white p-5">
                    <span className="font-heading text-lg font-extrabold text-[#0A5424]/45">{item.step}</span>
                    <h3 className="mt-1 font-heading text-base font-extrabold text-[#062E14]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#1D3B28]/80">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CertificationFaq items={MSME_FAQS} bgClass="bg-white" />

        <CertificationCta
          heading="Ready to Register Your Enterprise Under Udyam?"
          description="Get straightforward assistance with Aadhaar verification, NIC codes, and Udyam filing."
        />
      </div>

      <Footer />
    </>
  );
}

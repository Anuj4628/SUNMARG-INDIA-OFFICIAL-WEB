import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTE_PATHS } from '@/routes/routePaths';

/**
 * Reusable Certification Enquiry CTA component used independently across all 6 certification pages.
 */
export function CertificationCta({
  heading = 'Ready to Take Your Business to the Next Level?',
  description = 'Discuss your certification or registration requirements with our team and receive clear, step-by-step guidance.',
}) {
  return (
    <section className="bg-[#094C21] py-16 sm:py-20 text-white">
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 border-l-[4px] border-[#86EFAC] bg-[#063A18] p-8 sm:p-12 lg:p-14 shadow-xl">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#86EFAC]">
              CERTIFICATION CONSULTATION
            </span>
            <h2 className="font-heading text-[30px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              {heading}
            </h2>
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-2xl text-[15.5px] sm:text-[17.5px] leading-[1.65] text-emerald-50/85 font-medium"
            >
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
            <Link
              to={ROUTE_PATHS.CONTACT}
              className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#063A18] transition-colors hover:bg-[#EA580C] hover:text-white"
            >
              <span>Get a Free Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              to={ROUTE_PATHS.CONTACT}
              className="inline-flex items-center gap-2.5 border border-white/30 bg-white/10 px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#063A18]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

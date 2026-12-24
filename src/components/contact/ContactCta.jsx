import { ArrowRight, Phone } from 'lucide-react';
import { contactCtaData } from '@/data/contact/contactData';

export function ContactCta() {
  return (
    <section className="bg-[#094C21] py-16 sm:py-20 text-white">
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] text-center">
        <h2 className="mx-auto max-w-3xl font-heading text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.06] tracking-[-0.03em]">
          {contactCtaData.heading}
        </h2>
        <p
          style={{ fontFamily: 'var(--font-body)' }}
          className="mx-auto mt-4 max-w-2xl text-[16px] sm:text-[18px] leading-[1.65] text-emerald-50/85 font-medium"
        >
          {contactCtaData.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#enquiry-section"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#094C21] transition-colors hover:bg-[#EA580C] hover:text-white"
          >
            <span>Get in Touch</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <a
            href="tel:+917021837104"
            className="inline-flex items-center gap-2.5 rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-heading text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#094C21]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Us Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}

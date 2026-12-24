import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { aboutCtaData } from '@/data/about/aboutData';

export function AboutCtaSection() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="bg-[#094C21] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] text-center">
        <h2
          id="about-cta-heading"
          className="mx-auto max-w-3xl font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
        >
          {aboutCtaData.heading}
        </h2>

        <p
          style={{ fontFamily: 'var(--font-body)' }}
          className="mx-auto mt-5 max-w-2xl text-[16px] sm:text-[18px] leading-[1.65] text-emerald-50/85 font-medium"
        >
          {aboutCtaData.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to={aboutCtaData.primaryCta.to}
            className="group inline-flex items-center gap-2.5 bg-white px-7 py-4 font-heading text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#094C21] shadow-lg transition-colors duration-250 hover:bg-[#EA580C] hover:text-white"
          >
            <span>{aboutCtaData.primaryCta.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <Link
            to={aboutCtaData.secondaryCta.to}
            className="inline-flex items-center gap-2.5 border border-white/30 bg-white/10 px-7 py-4 font-heading text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors duration-250 hover:bg-white hover:text-[#094C21]"
          >
            <span>{aboutCtaData.secondaryCta.label}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Cpu,
  Gauge,
  Headphones,
  PenTool,
  SearchCheck,
  Sliders,
} from 'lucide-react';
import {
  whyChooseUsBenefits,
  whyChooseUsHeader,
} from '@/data/home/whyChooseUsData';

gsap.registerPlugin(ScrollTrigger);

const BENEFIT_ICONS = {
  sliders: Sliders,
  cpu: Cpu,
  search: SearchCheck,
  pentool: PenTool,
  gauge: Gauge,
  headphones: Headphones,
};

export function WhyChooseUsSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.wcu-left-stagger', {
        y: 22,
        duration: 0.6,
        stagger: 0.09,
        clearProps: 'transform',
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.wcu-benefit-item', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.wcu-benefits-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.wcu-brand-orbit', {
        rotation: 360,
        duration: 110,
        repeat: -1,
        ease: 'none',
        transformOrigin: 'center center',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-sunmarg-heading"
      className="relative overflow-hidden bg-[#094C21] py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Subtle Architectural Brand-Inspired Concentric Motif */}
      <svg
        className="wcu-brand-orbit pointer-events-none absolute -left-44 -bottom-44 h-[560px] w-[560px] text-white/[0.06]"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.25" strokeDasharray="8 10" />
        <circle cx="200" cy="200" r="138" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="200" y1="15" x2="200" y2="385" stroke="currentColor" strokeWidth="0.75" />
        <line x1="15" y1="200" x2="385" y2="200" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-12 xl:gap-16">
          {/* LEFT SIDE – Main Brand Message */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="wcu-left-stagger inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#86EFAC]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#86EFAC]">
                {whyChooseUsHeader.eyebrow}
              </span>
            </div>

            <h2
              id="why-sunmarg-heading"
              className="wcu-left-stagger font-heading text-[36px] sm:text-[46px] lg:text-[50px] xl:text-[58px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white"
            >
              <span className="block">{whyChooseUsHeader.headingLine1}</span>
              <span className="block mt-1">
                {whyChooseUsHeader.headingLine2Prefix}
                <span className="text-[#86EFAC]">
                  {whyChooseUsHeader.headingLine2Highlight}
                </span>
              </span>
            </h2>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="wcu-left-stagger max-w-md text-[15.5px] sm:text-[17px] leading-[1.68] text-emerald-50/85 font-medium"
            >
              {whyChooseUsHeader.description}
            </p>

            <div className="wcu-left-stagger pt-2">
              <Link
                to={whyChooseUsHeader.cta.to}
                className="group inline-flex items-center gap-3 bg-white px-7 py-4 font-heading text-[13.5px] sm:text-[14.5px] font-extrabold uppercase tracking-[0.12em] text-[#094C21] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.3)] transition-all duration-250 hover:bg-[#86EFAC] hover:text-[#062E14] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#094C21]"
              >
                <span>{whyChooseUsHeader.cta.label}</span>
                <ArrowRight
                  className="h-4.5 w-4.5 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE – 6 Editorial Benefit Items */}
          <div className="wcu-benefits-grid lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 xl:gap-x-12 gap-y-2">
            {whyChooseUsBenefits.map((benefit) => {
              const IconComponent = BENEFIT_ICONS[benefit.iconKey] || Sliders;
              return (
                <article
                  key={benefit.number}
                  className="wcu-benefit-item group border-t border-white/20 py-6 sm:py-7 transition-colors duration-300 hover:border-[#86EFAC]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center bg-[#0D632C] text-[#86EFAC] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#86EFAC] group-hover:text-[#062E14]">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-white/40 transition-colors duration-300 group-hover:text-[#86EFAC]">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-[19px] sm:text-[21px] font-bold tracking-[-0.015em] text-white transition-colors duration-300 group-hover:text-[#ECFDF5]">
                    {benefit.title}
                  </h3>

                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.62] text-emerald-50/80 font-medium"
                  >
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

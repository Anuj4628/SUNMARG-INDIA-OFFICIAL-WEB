import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { industriesData, industriesHeader } from '@/data/home/industriesData';
import { ROUTE_PATHS } from '@/routes/routePaths';

gsap.registerPlugin(ScrollTrigger);

export function IndustriesSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.ind-header', {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.ind-card', {
        y: 24,
        duration: 0.6,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.ind-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.utils.toArray('.ind-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.ind-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="industries-heading"
      className="relative overflow-hidden bg-[#FAF9F5] py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="ind-header inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {industriesHeader.eyebrow}
              </span>
            </div>

            <h2
              id="industries-heading"
              className="ind-header font-heading text-[34px] sm:text-[44px] lg:text-[50px] xl:text-[56px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]"
            >
              {industriesHeader.heading}
            </h2>
          </div>

          <div className="ind-header lg:col-span-5 lg:flex lg:justify-end">
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-lg text-[15.5px] sm:text-[17px] leading-[1.65] text-[#1D3B28]/85 font-medium"
            >
              {industriesHeader.description}
            </p>
          </div>
        </div>

        {/* Asymmetric 6-Industry Editorial Grid */}
        <div className="ind-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {industriesData.map((industry) => (
            <Link
              key={industry.number}
              to={ROUTE_PATHS.SERVICES}
              className={`ind-card group relative flex flex-col justify-between overflow-hidden border border-[#0A5424]/15 bg-[#062E14] shadow-[0_20px_50px_-16px_rgba(6,46,20,0.22)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-14px_rgba(6,46,20,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] ${industry.spanClass}`}
            >
              {/* Parallax Industry Photograph */}
              <img
                src={industry.image}
                width={industry.width}
                height={industry.height}
                alt={industry.title}
                loading="lazy"
                decoding="async"
                className="ind-parallax-img absolute inset-0 h-[112%] w-full -top-[6%] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle Royal Green Editorial Overlay for Readability */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#052912]/90 via-[#052912]/35 to-[#052912]/25 transition-opacity duration-300 group-hover:opacity-95"
                aria-hidden="true"
              />

              {/* Top Row: Industry Number & Arrow */}
              <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                <span className="inline-flex items-center border border-white/25 bg-[#062E14]/65 px-2.5 py-1 font-heading text-xs font-extrabold tracking-[0.18em] text-[#86EFAC] backdrop-blur-sm">
                  {industry.number}
                </span>

                <span
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white group-hover:bg-white group-hover:text-[#062E14]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </span>
              </div>

              {/* Bottom Row: Title & Minimal Description */}
              <div className="relative z-10 p-5 sm:p-7">
                <h3 className="font-heading text-[21px] sm:text-[24px] lg:text-[26px] font-extrabold tracking-[-0.02em] text-white transition-transform duration-300 group-hover:translate-x-1">
                  {industry.title}
                </h3>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="mt-2 max-w-md text-[14px] sm:text-[15px] leading-[1.55] text-emerald-50/85 font-medium"
                >
                  {industry.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { aboutHeroData } from '@/data/about/aboutData';
import slide4Img from '@/assets/images/hero/slide-4.webp';

export function AboutHeroSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.ah-stagger', {
        y: 22,
        duration: 0.6,
        stagger: 0.09,
        clearProps: 'transform',
        ease: 'power3.out',
      });
      gsap.from('.ah-image', {
        scale: 1.05,
        duration: 0.8,
        clearProps: 'transform',
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-[#FAF9F5] py-14 sm:py-18 lg:py-20 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="ah-stagger inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {aboutHeroData.eyebrow}
              </span>
            </div>

            <h1
              id="about-hero-heading"
              className="ah-stagger font-heading text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[62px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#062E14]"
            >
              {aboutHeroData.heading}
            </h1>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="ah-stagger max-w-xl text-[16px] sm:text-[17.5px] lg:text-[18.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
            >
              {aboutHeroData.description}
            </p>

            <div className="ah-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={aboutHeroData.primaryCta.href}
                className="group inline-flex items-center gap-2.5 bg-[#0A5424] px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-colors duration-250 hover:bg-[#EA580C]"
              >
                <span>{aboutHeroData.primaryCta.label}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <Link
                to={aboutHeroData.secondaryCta.to}
                className="group inline-flex items-center gap-2.5 border border-[#0A5424]/30 bg-white px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#062E14] transition-colors duration-250 hover:border-[#0A5424] hover:bg-[#E6F1EA]"
              >
                <span>{aboutHeroData.secondaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Masked & Layered Agency Visual */}
          <div className="lg:col-span-6 relative pb-4 pr-4">
            <div
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 bg-[#0A5424]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden border-[3px] border-white bg-[#063A18] shadow-[0_28px_60px_-16px_rgba(6,46,20,0.3)]">
              <img
                src={slide4Img}
                width={1280}
                height={720}
                alt="Sunmarg India leadership and digital strategy team collaborating in South Mumbai"
                loading="eager"
                fetchPriority="high"
                className="ah-image h-[280px] sm:h-[360px] lg:h-[440px] w-full object-cover"
              />
            </div>

            {/* Floating Location Callout */}
            <div className="absolute bottom-0 left-4 sm:left-6 z-20 inline-flex items-center gap-2.5 border border-[#0A5424]/20 bg-white px-4 py-2.5 shadow-lg">
              <MapPin className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-[#062E14]">
                South Mumbai, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

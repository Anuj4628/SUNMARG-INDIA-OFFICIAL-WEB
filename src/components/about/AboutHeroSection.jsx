import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDown, ArrowRight } from 'lucide-react';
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
        scale: 1.04,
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
      className="relative overflow-hidden bg-[#063A18] py-14 sm:py-18 lg:py-20 text-white"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-8 lg:gap-0">
          {/* Left Column: Oversized Overlapping Typography + Supporting Copy */}
          <div className="lg:col-start-1 lg:col-end-7 lg:row-start-1 relative z-20 space-y-5 sm:space-y-6 lg:pr-6">
            <span className="ah-stagger inline-block font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#86EFAC]">
              {aboutHeroData.eyebrow}
            </span>

            <h1
              id="about-hero-heading"
              className="ah-stagger font-heading text-[48px] sm:text-[68px] lg:text-[84px] xl:text-[102px] font-extrabold leading-[0.92] tracking-[-0.04em] text-white/85"
            >
              <span className="block">About</span>
              <span className="block text-[#86EFAC]/85">Sunmarg.</span>
            </h1>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="ah-stagger max-w-md text-[15.5px] sm:text-[17px] leading-[1.6] text-emerald-50/85 font-medium"
            >
              {aboutHeroData.description}
            </p>

            <div className="ah-stagger flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={aboutHeroData.primaryCta.href}
                className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 font-heading text-xs sm:text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#063A18] transition-colors hover:bg-[#EA580C] hover:text-white"
              >
                <span>{aboutHeroData.primaryCta.label}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <Link
                to={aboutHeroData.secondaryCta.to}
                className="group inline-flex items-center gap-2.5 border border-white/30 bg-white/10 px-6 py-3.5 font-heading text-xs sm:text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#063A18]"
              >
                <span>{aboutHeroData.secondaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Large Editorial Photograph with Bottom-Left Orange Accent Bar */}
          <div className="lg:col-start-5 lg:col-end-13 lg:row-start-1 relative z-10 lg:mt-14">
            <div className="relative overflow-hidden bg-[#052B12] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.45)]">
              <img
                src={slide4Img}
                width={1280}
                height={720}
                alt="Sunmarg India leadership and digital strategy team collaborating in South Mumbai"
                loading="eager"
                fetchPriority="high"
                className="ah-image h-[280px] sm:h-[380px] lg:h-[480px] xl:h-[520px] w-full object-cover"
              />
            </div>

            {/* Signature Orange Vertical Accent Bar at Bottom-Left Edge */}
            <div
              className="pointer-events-none absolute -left-2.5 sm:-left-3.5 bottom-0 h-20 sm:h-28 w-2.5 sm:w-3.5 bg-[#EA580C]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

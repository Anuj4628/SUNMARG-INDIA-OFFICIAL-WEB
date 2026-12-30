import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

function EditorialImage({ image, priority = false, className = '' }) {
  return (
    <img
      src={image.lg}
      srcSet={`${image.sm} 768w, ${image.lg} 1280w`}
      sizes="(max-width: 768px) 100vw, 65vw"
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
    />
  );
}

/**
 * SLIDE 1 – Overlapping Editorial Layout
 * Royal Green canvas, white-framed image on right, deep-green overlapping content panel on left.
 */
export function SlideOneLayout({ slide, reducedMotion }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.s1-image', {
        scale: 1.06,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
      });
      gsap.from('.s1-panel', {
        x: -36,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
      gsap.from('.s1-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        delay: 0.12,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
      {/* Right Large Framed Photograph (Cols 5–12 on desktop, same row as left panel) */}
      <div className="order-1 lg:order-2 lg:col-start-5 lg:col-end-13 lg:row-start-1 relative">
        <div className="s1-image overflow-hidden border-[3px] border-white bg-[#063A18] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]">
          <EditorialImage
            image={slide.image}
            priority
            className="w-full h-[28vh] sm:h-[36vh] lg:h-[58vh] xl:h-[62vh] max-h-[600px] object-cover object-center"
          />
        </div>
      </div>

      {/* Left Overlapping Deep Royal Green Editorial Panel (Cols 1–7 on desktop) */}
      <div className="order-2 lg:order-1 lg:col-start-1 lg:col-end-7 lg:row-start-1 relative z-20 -mt-5 mx-3 sm:mx-6 lg:mx-0 lg:mt-0">
        <div className="s1-panel border-l-[3px] border-white bg-[#063A18] p-5 sm:p-8 lg:p-9 xl:p-11 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.42)]">
          <div className="s1-stagger mb-3 sm:mb-3.5 flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[#FDE68A]" aria-hidden="true" />
            <span className="font-heading text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDE68A]">
              {slide.eyebrow}
            </span>
          </div>

          <h1 className="s1-stagger font-heading text-[28px] sm:text-[38px] lg:text-[44px] xl:text-[52px] 2xl:text-[58px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            <span className="block">{slide.headline.main}</span>
            <span className="block text-[#FDE68A] mt-1">{slide.headline.highlight}</span>
          </h1>

          <p
            style={{ fontFamily: 'var(--font-body)' }}
            className="s1-stagger mt-3.5 sm:mt-4 max-w-lg text-[14.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.58] text-emerald-50/90 font-medium"
          >
            {slide.description}
          </p>

          <div className="s1-stagger mt-5 sm:mt-6">
            <Link
              to={slide.cta.to}
              className="group inline-flex items-center gap-3 bg-white px-6 py-3 sm:px-7 sm:py-3.5 font-heading text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#063A18] shadow-lg transition-all duration-250 hover:bg-[#EA580C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#063A18]"
            >
              <span>{slide.cta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * SLIDE 2 – Full-Width Split Layout (60% Visual Left / 40% Warm White Content Right)
 */
export function SlideTwoLayout({ slide, reducedMotion }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.s2-visual', {
        x: -32,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
      gsap.from('.s2-content', {
        x: 32,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
      gsap.from('.s2-stagger', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.14,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-[3px] border-white/90 bg-[#FAF9F5] shadow-[0_28px_64px_-16px_rgba(0,0,0,0.4)]"
    >
      {/* Left 60% Visual Panel */}
      <div className="s2-visual lg:col-span-7 relative overflow-hidden bg-[#063A18]">
        <EditorialImage
          image={slide.image}
          className="w-full h-[28vh] sm:h-[36vh] lg:h-[60vh] xl:h-[64vh] object-cover"
        />
        {/* Clean architectural service bar pinned at bottom of visual */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/25 bg-[#063A18]/92 px-4 py-3 gap-2">
          {slide.highlights.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#F59E0B]" aria-hidden="true" />
              <span className="font-heading text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.08em] text-white truncate">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right 40% Warm White Editorial Content Panel */}
      <div className="s2-content lg:col-span-5 flex flex-col justify-center bg-[#FAF9F5] p-6 sm:p-9 lg:p-10 xl:p-12 border-t-[4px] lg:border-t-0 lg:border-l-[4px] border-[#EA580C]">
        <div className="s2-stagger mb-4 flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[#0A5424]" aria-hidden="true" />
          <span className="font-heading text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#0A5424]">
            {slide.eyebrow}
          </span>
        </div>

        <h2 className="s2-stagger font-heading text-[30px] sm:text-[40px] lg:text-[44px] xl:text-[54px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-slate-950">
          <span className="block">{slide.headline.main}</span>
          <span className="block text-[#0A5424] mt-1">{slide.headline.highlight}</span>
        </h2>

        <p
          style={{ fontFamily: 'var(--font-body)' }}
          className="s2-stagger mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] lg:text-[16.5px] leading-[1.62] text-slate-600 font-medium"
        >
          {slide.description}
        </p>

        <div className="s2-stagger mt-6 sm:mt-7">
          <Link
            to={slide.cta.to}
            className="group inline-flex items-center gap-3 bg-[#0A5424] px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-all duration-250 hover:bg-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] focus-visible:ring-offset-2"
          >
            <span>{slide.cta.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * SLIDE 3 – Centered Editorial Layout
 * Wide background photography with deep Royal Green architectural veil & oversized centered typography.
 */
export function SlideThreeLayout({ slide, reducedMotion }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.s3-bg', {
        scale: 1.08,
        duration: 1.0,
        ease: 'power2.out',
      });
      gsap.from('.s3-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-[3px] border-white/85 min-h-[460px] sm:min-h-[520px] lg:h-[64vh] xl:h-[68vh] flex items-center justify-center shadow-[0_28px_64px_-16px_rgba(0,0,0,0.45)]"
    >
      {/* Wide Full-Bleed Background Photograph */}
      <EditorialImage
        image={slide.image}
        className="s3-bg absolute inset-0 h-full w-full object-cover"
      />

      {/* Deep Royal Green Editorial Overlay */}
      <div
        className="absolute inset-0 bg-[#053516]/82"
        aria-hidden="true"
      />

      {/* Centered Editorial Content Frame */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-12 text-center">
        <div className="s3-stagger inline-flex items-center gap-3 mb-5">
          <span className="h-[1.5px] w-7 bg-[#FDE68A]" aria-hidden="true" />
          <span className="font-heading text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-[#FDE68A]">
            {slide.eyebrow}
          </span>
          <span className="h-[1.5px] w-7 bg-[#FDE68A]" aria-hidden="true" />
        </div>

        <div className="s3-stagger border-y border-white/25 py-6 sm:py-8">
          <h2 className="font-heading text-[34px] sm:text-[50px] lg:text-[62px] xl:text-[74px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            <span className="text-[#FDE68A] block sm:inline">{slide.headline.highlight} </span>
            <span className="block sm:inline">{slide.headline.main}</span>
          </h2>
        </div>

        <p
          style={{ fontFamily: 'var(--font-body)' }}
          className="s3-stagger mx-auto mt-5 sm:mt-6 max-w-2xl text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.6] text-emerald-50/90 font-medium"
        >
          {slide.description}
        </p>

        <div className="s3-stagger mt-6 sm:mt-8 flex justify-center">
          <Link
            to={slide.cta.to}
            className="group inline-flex items-center gap-3 bg-white px-7 py-3.5 sm:px-8 sm:py-4 font-heading text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#053516] shadow-lg transition-all duration-250 hover:bg-[#EA580C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#053516]"
          >
            <span>{slide.cta.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * SLIDE 4 – Asymmetric Corporate Layout
 * Layered contrasting Warm White & Deep Green blocks, image left, corporate content right.
 */
export function SlideFourLayout({ slide, reducedMotion }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.s4-backing', {
        x: -24,
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
      gsap.from('.s4-image', {
        x: -28,
        opacity: 0,
        duration: 0.65,
        delay: 0.08,
        ease: 'power3.out',
      });
      gsap.from('.s4-panel', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        delay: 0.12,
        ease: 'power3.out',
      });
      gsap.from('.s4-stagger', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8"
    >
      {/* Left: Framed Corporate Photograph with Contrasting Warm White Backing Block */}
      <div className="lg:col-span-6 relative pb-3 pr-3 sm:pb-4 sm:pr-4">
        <div
          className="s4-backing pointer-events-none absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 bg-[#FAF9F5]"
          aria-hidden="true"
        />
        <div className="s4-image relative overflow-hidden border-[3px] border-white bg-[#063A18] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]">
          <EditorialImage
            image={slide.image}
            className="w-full h-[28vh] sm:h-[36vh] lg:h-[58vh] xl:h-[62vh] object-cover"
          />
        </div>
      </div>

      {/* Right: Stepped Deep Green Corporate Block with Top Accent */}
      <div className="lg:col-span-6 lg:pl-4">
        <div className="s4-panel border-t-[4px] border-[#FDE68A] bg-[#053315] p-6 sm:p-9 lg:p-11 xl:p-14 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.42)]">
          <div className="s4-stagger mb-4 flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[#EA580C]" aria-hidden="true" />
            <span className="font-heading text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDE68A]">
              {slide.eyebrow}
            </span>
          </div>

          <h2 className="s4-stagger font-heading text-[30px] sm:text-[42px] lg:text-[48px] xl:text-[56px] 2xl:text-[62px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            <span className="block">{slide.headline.main}</span>
            <span className="block text-[#FDE68A] mt-1">{slide.headline.highlight}</span>
          </h2>

          <p
            style={{ fontFamily: 'var(--font-body)' }}
            className="s4-stagger mt-4 sm:mt-5 max-w-lg text-[14.5px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-emerald-50/90 font-medium"
          >
            {slide.description}
          </p>

          <div className="s4-stagger mt-6 sm:mt-7">
            <Link
              to={slide.cta.to}
              className="group inline-flex items-center gap-3 bg-white px-6 py-3.5 sm:px-7 sm:py-4 font-heading text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#053315] shadow-lg transition-all duration-250 hover:bg-[#EA580C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#053315]"
            >
              <span>{slide.cta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

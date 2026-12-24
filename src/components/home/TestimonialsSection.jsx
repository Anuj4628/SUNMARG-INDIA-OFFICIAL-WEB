import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from 'lucide-react';
import {
  testimonialsData,
  testimonialsHeader,
} from '@/data/home/testimonialsData';

gsap.registerPlugin(ScrollTrigger);

function StarRating() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonialsData.length;
  const featured = testimonialsData[activeIndex];
  const secondaryCards = testimonialsData
    .map((item, idx) => ({ ...item, originalIndex: idx }))
    .filter((_, idx) => idx !== activeIndex)
    .slice(0, 4);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (isPaused || prefersReduced) return undefined;

    const timer = setInterval(goToNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.testi-header', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.testi-card', {
        y: 22,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.testi-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#E6F1EA] py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="testi-header inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {testimonialsHeader.eyebrow}
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="testi-header font-heading text-[34px] sm:text-[44px] lg:text-[50px] xl:text-[54px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#062E14]"
            >
              {testimonialsHeader.heading}
            </h2>
          </div>

          <div className="testi-header lg:col-span-5 lg:flex lg:justify-end">
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-lg text-[15.5px] sm:text-[17px] leading-[1.65] text-[#1D3B28]/85 font-medium"
            >
              {testimonialsHeader.description}
            </p>
          </div>
        </div>

        {/* Desktop & Tablet Asymmetric Layout */}
        <div className="testi-grid hidden sm:grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Large Testimonial Card */}
          <div className="testi-card lg:col-span-5 flex flex-col justify-between border border-[#0A5424]/15 bg-[#094C21] p-7 sm:p-9 lg:p-10 text-white shadow-[0_24px_60px_-16px_rgba(6,46,20,0.3)]">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <StarRating />
                <Quote
                  className="h-9 w-9 text-[#86EFAC]/50 transition-transform duration-500"
                  aria-hidden="true"
                />
              </div>

              <blockquote
                style={{ fontFamily: 'var(--font-body)' }}
                className="text-[18px] sm:text-[20px] xl:text-[22px] leading-[1.62] font-medium text-emerald-50"
              >
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4 border-t border-white/20 pt-6">
              <div>
                <div className="font-heading text-lg font-extrabold tracking-tight text-white">
                  {featured.name}
                </div>
                <div className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#86EFAC] mt-0.5">
                  {featured.business}
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume testimonials rotation' : 'Pause testimonials rotation'}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#094C21] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#094C21] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#094C21] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 4 Supporting Cards (2x2 Grid) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {secondaryCards.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(item.originalIndex)}
                className="testi-card group flex flex-col justify-between border border-[#0A5424]/12 bg-[#FAF9F5] p-6 sm:p-7 text-left shadow-[0_14px_35px_-14px_rgba(6,46,20,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/35 hover:bg-white hover:shadow-[0_22px_45px_-14px_rgba(6,46,20,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <StarRating />
                    <Quote
                      className="h-5 w-5 text-[#0A5424]/25 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#0A5424]/60"
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#1D3B28]/90 font-medium"
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[#0A5424]/10 pt-4">
                  <div className="font-heading text-[15px] font-extrabold text-[#062E14]">
                    {item.name}
                  </div>
                  <div className="font-heading text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0A5424]/75 mt-0.5">
                    {item.business}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Touch-Friendly Horizontal Slider */}
        <div className="sm:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="min-w-[88%] snap-start flex flex-col justify-between border border-[#0A5424]/15 bg-white p-6 shadow-md"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <StarRating />
                  <Quote className="h-5 w-5 text-[#0A5424]/30" aria-hidden="true" />
                </div>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="text-[15px] leading-[1.6] text-[#1D3B28]/90 font-medium"
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-[#0A5424]/10 pt-4">
                <div className="font-heading text-base font-extrabold text-[#062E14]">
                  {item.name}
                </div>
                <div className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#0A5424]/80 mt-0.5">
                  {item.business}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

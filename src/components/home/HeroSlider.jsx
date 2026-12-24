import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_AUTOPLAY_MS, heroSlidesData } from '@/data/home/heroSlidesData';
import {
  SlideFourLayout,
  SlideOneLayout,
  SlideThreeLayout,
  SlideTwoLayout,
} from './HeroSlideLayouts';

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const progressBarRef = useRef(null);
  const touchStartX = useRef(null);

  const totalSlides = heroSlidesData.length;
  const activeSlide = heroSlidesData[activeIndex];
  const totalFormatted = String(totalSlides).padStart(2, '0');

  // Track prefers-reduced-motion dynamically
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  // Automatic slide advancement & GSAP-animated progress indicator (runs without mouse interaction)
  useEffect(() => {
    const barEl = progressBarRef.current;

    if (isPaused || reducedMotion) {
      if (barEl) gsap.killTweensOf(barEl);
      return undefined;
    }

    if (barEl) {
      gsap.fromTo(
        barEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: HERO_AUTOPLAY_MS / 1000,
          ease: 'none',
          transformOrigin: 'left center',
        },
      );
    }

    const timer = setTimeout(goToNext, HERO_AUTOPLAY_MS);
    return () => {
      clearTimeout(timer);
      if (barEl) gsap.killTweensOf(barEl);
    };
  }, [activeIndex, isPaused, reducedMotion, goToNext]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) goToNext();
    else goToPrev();
  };

  const renderActiveSlide = () => {
    switch (activeIndex) {
      case 0:
        return (
          <SlideOneLayout
            key={activeSlide.id}
            slide={activeSlide}
            reducedMotion={reducedMotion}
          />
        );
      case 1:
        return (
          <SlideTwoLayout
            key={activeSlide.id}
            slide={activeSlide}
            reducedMotion={reducedMotion}
          />
        );
      case 2:
        return (
          <SlideThreeLayout
            key={activeSlide.id}
            slide={activeSlide}
            reducedMotion={reducedMotion}
          />
        );
      case 3:
        return (
          <SlideFourLayout
            key={activeSlide.id}
            slide={activeSlide}
            reducedMotion={reducedMotion}
          />
        );
      default:
        return (
          <SlideOneLayout
            key={activeSlide.id}
            slide={activeSlide}
            reducedMotion={reducedMotion}
          />
        );
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="SUNMARG INDIA Featured Solutions"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[calc(100dvh-101px)] lg:h-[calc(100dvh-109px)] flex-col justify-between overflow-hidden bg-[#0A5424] pt-3 pb-2.5 sm:pt-4 sm:pb-3 lg:pt-4 lg:pb-3 focus:outline-none"
    >
      <div className="relative mx-auto flex w-[93%] sm:w-[94%] max-w-[1720px] flex-1 flex-col justify-between">
        {/* Main Editorial Slide Stage */}
        <div aria-live="polite" className="flex flex-1 items-center py-1">
          <div className="w-full">{renderActiveSlide()}</div>
        </div>

        {/* Bottom Editorial Slider Bar (matches reference: 01 / 04 LABEL | Progress Tabs | Pause & Arrows) */}
        <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-3">
          {/* Left: Slide Counter & Active Category */}
          <div className="flex items-center gap-3 font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.16em] text-white">
            <span className="tabular-nums">
              {activeSlide.indexLabel}
              <span className="mx-1.5 text-white/45">/</span>
              <span className="text-white/60">{totalFormatted}</span>
            </span>
            <span className="h-3.5 w-[1px] bg-white/30" aria-hidden="true" />
            <span className="text-[#FDE68A]">{activeSlide.shortLabel}</span>
          </div>

          {/* Center: 4 Clickable Progress Indicators */}
          <div
            className="order-3 lg:order-2 flex w-full lg:w-auto items-center justify-center gap-4 sm:gap-6"
            role="tablist"
            aria-label="Slide selector"
          >
            {heroSlidesData.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${slide.indexLabel}: ${slide.title}`}
                  onClick={() => goToSlide(index)}
                  className="group flex items-center gap-2.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="relative h-[3px] w-10 sm:w-14 overflow-hidden bg-white/25">
                    {isActive && (
                      <span
                        ref={progressBarRef}
                        className="absolute inset-0 origin-left bg-white"
                      />
                    )}
                  </span>
                  <span
                    className={`hidden sm:inline font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-white' : 'text-white/55 group-hover:text-white/90'
                    }`}
                  >
                    {slide.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sharp Square Controls ([ || ], [ < ], [ > ]) */}
          <div className="order-2 lg:order-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slide autoplay' : 'Pause slide autoplay'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border border-white/30 bg-[#063A18]/70 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A5424] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border border-white/30 bg-[#063A18]/70 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A5424] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border border-white/30 bg-[#063A18]/70 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A5424] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

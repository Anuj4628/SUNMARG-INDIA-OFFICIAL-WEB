import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { statsData } from '@/data/home/statsData';
import slide1Bg from '@/assets/images/hero/slide-1.webp';

gsap.registerPlugin(ScrollTrigger);

export function StatsSection() {
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.stat-col', {
        y: 20,
        duration: 0.55,
        stagger: 0.1,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.fromTo(
        '.stats-bg-img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      statsData.forEach((stat, index) => {
        const el = numberRefs.current[index];
        if (!el) return;
        const counter = { val: 0 };

        gsap.to(counter, {
          val: stat.value,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key Company Figures"
      className="relative overflow-hidden bg-[#063A18] py-14 sm:py-16 lg:py-20 text-white"
    >
      {/* Subtle Technology Background Image + Dark Green Overlay */}
      <img
        src={slide1Bg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="stats-bg-img pointer-events-none absolute inset-0 h-[116%] w-full -top-[8%] object-cover opacity-20"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#063A18]/85"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/20">
          {statsData.map((stat, index) => (
            <div
              key={stat.id}
              className="stat-col flex flex-col items-center justify-center px-4 py-6 sm:py-8 text-center"
            >
              <div
                ref={(el) => {
                  numberRefs.current[index] = el;
                }}
                className="font-heading text-[40px] sm:text-[50px] lg:text-[58px] xl:text-[64px] font-extrabold leading-none tracking-[-0.03em] text-white tabular-nums"
              >
                {stat.value}
                {stat.suffix}
              </div>
              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="mt-3 text-[13.5px] sm:text-[15px] lg:text-[16px] font-semibold tracking-wide text-emerald-100/85"
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

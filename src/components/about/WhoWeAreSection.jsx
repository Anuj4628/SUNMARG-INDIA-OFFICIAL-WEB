import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { whoWeAreData } from '@/data/about/aboutData';
import corporateImg from '@/assets/images/industries/corporate.webp';

gsap.registerPlugin(ScrollTrigger);

export function WhoWeAreSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.wwa-reveal', {
        y: 22,
        duration: 0.6,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="who-we-are"
      ref={sectionRef}
      aria-labelledby="who-we-are-heading"
      className="bg-[#E6F1EA] py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          {/* Left: Heading, Location Badge & Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="wwa-reveal inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {whoWeAreData.eyebrow}
              </span>
            </div>

            <h2
              id="who-we-are-heading"
              className="wwa-reveal font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#062E14]"
            >
              {whoWeAreData.heading}
            </h2>

            <div className="wwa-reveal inline-flex items-center gap-2 border-l-[3px] border-[#0A5424] bg-white px-4 py-2.5 shadow-sm">
              <MapPin className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#062E14]">
                {whoWeAreData.locationBadge}
              </span>
            </div>

            <div className="wwa-reveal overflow-hidden border-[2px] border-white shadow-lg">
              <img
                src={corporateImg}
                width={1152}
                height={864}
                alt="Modern corporate workspace of Sunmarg India in South Mumbai"
                loading="lazy"
                className="h-[240px] sm:h-[280px] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial Company Story */}
          <div className="lg:col-span-7 space-y-5 lg:pt-8">
            {whoWeAreData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                style={{ fontFamily: 'var(--font-body)' }}
                className={`wwa-reveal leading-[1.7] font-medium ${
                  idx === 0
                    ? 'text-[18px] sm:text-[20px] lg:text-[22px] text-[#062E14] font-semibold'
                    : 'text-[15.5px] sm:text-[17px] text-[#1D3B28]/85'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

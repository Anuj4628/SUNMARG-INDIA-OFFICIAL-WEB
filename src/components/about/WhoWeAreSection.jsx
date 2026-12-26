import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import { whoWeAreData } from '@/data/about/aboutData';
import corporateImg from '@/assets/images/industries/corporate.webp';
import { ROUTE_PATHS } from '@/routes/routePaths';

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
      className="bg-[#FAF9F5] py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          {/* Left Column: Clean Rounded Photograph */}
          <div className="lg:col-span-5">
            <div className="wwa-reveal overflow-hidden rounded-xl shadow-[0_20px_50px_-15px_rgba(6,46,20,0.2)]">
              <img
                src={corporateImg}
                width={1152}
                height={864}
                alt="Modern corporate workspace of Sunmarg India in South Mumbai"
                loading="lazy"
                className="h-[300px] sm:h-[380px] lg:h-[460px] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Story, Highlights & Dual CTAs */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <span className="wwa-reveal inline-block font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
              {whoWeAreData.eyebrow}
            </span>

            <h2
              id="who-we-are-heading"
              className="wwa-reveal font-heading text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold uppercase leading-[1.06] tracking-[-0.025em] text-[#062E14]"
            >
              {whoWeAreData.heading}
            </h2>

            <div className="space-y-3.5 pt-1">
              {whoWeAreData.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="wwa-reveal text-[15px] sm:text-[16.5px] leading-[1.68] text-[#1D3B28]/85 font-medium"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="wwa-reveal pt-1">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-[#0A5424]">
                {whoWeAreData.locationBadge}
              </span>
            </div>

            {/* Dual CTA Buttons matching reference */}
            <div className="wwa-reveal flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="tel:+917021837104"
                className="inline-flex items-center gap-2 bg-[#0A5424] px-6 py-3.5 font-heading text-xs sm:text-[13.5px] font-extrabold uppercase tracking-[0.1em] text-white shadow-sm transition-colors hover:bg-[#EA580C]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Us +91 70218 37104</span>
              </a>

              <Link
                to={ROUTE_PATHS.CONTACT}
                className="inline-flex items-center gap-2 border border-[#0A5424] bg-white px-6 py-3.5 font-heading text-xs sm:text-[13.5px] font-extrabold uppercase tracking-[0.1em] text-[#0A5424] transition-colors hover:bg-[#0A5424] hover:text-white"
              >
                <span>Get a Free Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

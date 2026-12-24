import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus } from 'lucide-react';
import { faqHeader, faqItems } from '@/data/home/faqData';

gsap.registerPlugin(ScrollTrigger);

export function FaqSection() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.faq-reveal', {
        y: 20,
        duration: 0.55,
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

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[#FAF9F5] py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          {/* Left Column: Heading, Description & Contact CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="faq-reveal inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {faqHeader.eyebrow}
              </span>
            </div>

            <h2
              id="faq-heading"
              className="faq-reveal font-heading text-[34px] sm:text-[44px] lg:text-[48px] xl:text-[54px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#062E14]"
            >
              {faqHeader.heading}
            </h2>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="faq-reveal max-w-md text-[15.5px] sm:text-[17px] leading-[1.65] text-[#1D3B28]/85 font-medium"
            >
              {faqHeader.description}
            </p>

            <div className="faq-reveal pt-2">
              <Link
                to={faqHeader.cta.to}
                className="group inline-flex items-center gap-3 bg-[#0A5424] px-7 py-4 font-heading text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-all duration-250 hover:bg-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] focus-visible:ring-offset-2"
              >
                <span>{faqHeader.cta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Minimal Accordion (One Open at a Time) */}
          <div className="lg:col-span-7 border-b border-[#0A5424]/15">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className="faq-reveal border-t border-[#0A5424]/15"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left transition-colors hover:text-[#0A5424] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424]"
                  >
                    <span className="font-heading text-[16.5px] sm:text-[18.5px] font-bold tracking-[-0.015em] text-[#062E14]">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#0A5424]/20 text-[#0A5424] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 bg-[#0A5424] text-white' : 'bg-white'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 pb-5 sm:pb-6'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        style={{ fontFamily: 'var(--font-body)' }}
                        className="max-w-2xl text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  portfolioSectionHeader,
  projects,
} from '@/data/home/portfolioProjectsData';

gsap.registerPlugin(ScrollTrigger);

const CARD_REST_TILTS = [-1.5, 1.8, -1.2, 1.5];

function BrowserProjectCard({ project, index }) {
  return (
    <div className="group flex flex-col overflow-hidden border-[2px] border-[#0A5424]/20 bg-[#063A18] shadow-[0_32px_70px_-16px_rgba(6,46,20,0.3)] transition-shadow duration-300 hover:shadow-[0_36px_80px_-12px_rgba(6,46,20,0.42)]">
      {/* Subtle Browser-Window Header */}
      <div className="flex items-center justify-between border-b border-white/15 bg-[#052E13] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EA580C]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]/85" />
        </div>
        <span className="font-heading text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/60">
          {String(index + 1).padStart(2, '0')} — {project.category}
        </span>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-heading text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#86EFAC] transition-colors hover:text-white"
        >
          <span>OPEN WEBSITE</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Clickable Website Screenshot (Natural Aspect Ratio) */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} website in a new tab`}
        className="relative block overflow-hidden bg-slate-900"
      >
        <img
          src={project.image}
          width={project.width}
          height={project.height}
          alt={`${project.title} — ${project.category} website preview`}
          loading="lazy"
          decoding="async"
          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>

      {/* Card Footer Bar */}
      <div className="flex items-center justify-between gap-4 border-t border-white/15 bg-[#063A18] px-5 py-3.5">
        <div>
          <h3 className="font-heading text-base sm:text-lg font-extrabold uppercase tracking-[0.04em] text-white">
            {project.title}
          </h3>
          <p
            style={{ fontFamily: 'var(--font-body)' }}
            className="text-xs sm:text-[13px] font-medium text-emerald-50/75"
          >
            {project.category}
          </p>
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 bg-white px-4 py-2 font-heading text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#063A18] transition-colors duration-250 hover:bg-[#EA580C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>OPEN WEBSITE</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function PortfolioShowcaseSection() {
  const sectionRef = useRef(null);
  const counterRef = useRef(null);
  const cardRefs = useRef([]);

  const totalFormatted = String(projects.length).padStart(2, '0');

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const cards = cardRefs.current.filter(Boolean);
      if (!cards.length) return undefined;

      // Initial state: Card 0 centered in viewing area; Cards 1..N waiting at lower-right
      cards.forEach((card, i) => {
        if (i === 0) {
          gsap.set(card, {
            xPercent: 0,
            yPercent: 0,
            rotation: CARD_REST_TILTS[0],
            rotateY: 0,
            scale: 1,
            opacity: 1,
            zIndex: 20,
            pointerEvents: 'auto',
          });
        } else {
          gsap.set(card, {
            xPercent: 85,
            yPercent: 34,
            rotation: 8,
            rotateY: -12,
            scale: 0.86,
            opacity: 0,
            zIndex: 10 + i,
            pointerEvents: 'none',
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${projects.length * 850}`,
          anticipatePin: 1,
          onUpdate: (self) => {
            const activeIdx = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length),
            );
            if (counterRef.current) {
              counterRef.current.textContent = String(activeIdx + 1).padStart(
                2,
                '0',
              );
            }
            cards.forEach((c, idx) => {
              c.style.pointerEvents = idx === activeIdx ? 'auto' : 'none';
              c.style.zIndex = idx === activeIdx ? '30' : String(10 + idx);
            });
          },
        },
      });

      // Curved trajectory transitions between projects
      for (let i = 0; i < cards.length - 1; i += 1) {
        const current = cards[i];
        const next = cards[i + 1];
        const restTilt = CARD_REST_TILTS[(i + 1) % CARD_REST_TILTS.length];

        tl.to(
          current,
          {
            xPercent: -90,
            yPercent: -26,
            rotation: -7,
            rotateY: 10,
            scale: 0.85,
            opacity: 0,
            duration: 1,
            ease: 'power2.inOut',
          },
          i,
        ).to(
          next,
          {
            xPercent: 0,
            yPercent: 0,
            rotation: restTilt,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power2.inOut',
          },
          i,
        );
      }

      // Hold final card briefly before unpinning
      tl.to({}, { duration: 0.35 });

      return () => {
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="portfolio-showcase-heading"
      className="relative overflow-hidden bg-[#E6F1EA] py-14 sm:py-16 lg:py-0 lg:h-screen lg:min-h-[680px] flex items-center text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* LEFT SIDE: Editorial Copy, Dynamic Counter & Scroll Instruction */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {portfolioSectionHeader.eyebrow}
              </span>
            </div>

            <h2
              id="portfolio-showcase-heading"
              className="font-heading text-[34px] sm:text-[44px] lg:text-[48px] xl:text-[56px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#062E14]"
            >
              <span className="block">{portfolioSectionHeader.headingLine1}</span>
              <span className="block text-[#0A5424] mt-1">
                {portfolioSectionHeader.headingLine2}
              </span>
            </h2>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-md text-[15px] sm:text-[16.5px] leading-[1.65] text-[#1D3B28]/85 font-medium"
            >
              {portfolioSectionHeader.description}
            </p>

            {/* Dynamic Project Counter + Scroll Instruction (Desktop) */}
            <div className="hidden lg:flex items-center gap-6 pt-4 border-t border-[#0A5424]/20">
              <div className="font-heading text-lg font-extrabold tracking-[0.14em] tabular-nums text-[#062E14]">
                <span ref={counterRef}>01</span>
                <span className="mx-2 text-[#062E14]/40">/</span>
                <span className="text-[#062E14]/60">{totalFormatted}</span>
              </div>

              <div className="inline-flex items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0A5424]">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
                <span>{portfolioSectionHeader.scrollInstruction}</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (Desktop): Pinned 3D Curved Trajectory Stage */}
          <div
            className="hidden lg:flex lg:col-span-8 relative h-[70vh] items-center justify-center"
            style={{ perspective: '1400px' }}
          >
            {projects.map((project, index) => (
              <div
                key={project.title}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="absolute w-full max-w-[740px] xl:max-w-[820px] will-change-transform"
              >
                <BrowserProjectCard project={project} index={index} />
              </div>
            ))}
          </div>

          {/* MOBILE & TABLET: Clean Touch-Friendly Horizontal Carousel */}
          <div className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="min-w-[88%] sm:min-w-[70%] snap-start"
              >
                <BrowserProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

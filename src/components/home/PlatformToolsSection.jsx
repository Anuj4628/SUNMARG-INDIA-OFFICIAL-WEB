import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  platformToolsCards,
  platformToolsHeader,
} from '@/data/home/platformToolsData';
import { servicesData } from '@/data/services/servicesData';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_META_BY_ID = {
  'website-customization': {
    category: 'Web Engineering',
    image: servicesData.find((s) => s.slug === 'website-development')?.hero?.image,
    bgClass: 'from-[#10291B] via-[#0B1F14] to-[#06130C]',
  },
  'ai-powered-design': {
    category: 'Brand & UI/UX',
    image: servicesData.find((s) => s.slug === 'google-workspace')?.hero?.image,
    bgClass: 'from-[#171B19] via-[#101412] to-[#080B09]',
  },
  'business-email-solutions': {
    category: 'Enterprise Email',
    image: servicesData.find((s) => s.slug === 'email-hosting')?.hero?.image,
    bgClass: 'from-[#0E2219] via-[#0A1912] to-[#050E0A]',
  },
  'domains-and-hosting': {
    category: 'Cloud & Domains',
    image: servicesData.find((s) => s.slug === 'domain-registration')?.hero?.image,
    bgClass: 'from-[#0B2317] via-[#081A11] to-[#040F09]',
  },
  'iso-certification': {
    category: 'Quality & Compliance',
    image: servicesData.find((s) => s.slug === 'iso-certification')?.hero?.image,
    bgClass: 'from-[#10281B] via-[#0B1E14] to-[#06120B]',
  },
  'seo-services': {
    category: 'Organic Growth',
    image: servicesData.find((s) => s.slug === 'seo-services')?.hero?.image,
    bgClass: 'from-[#0F221D] via-[#0A1814] to-[#050D0B]',
  },
  'social-media-marketing': {
    category: 'Brand Reach',
    image: servicesData.find((s) => s.slug === 'social-media-marketing')?.hero?.image,
    bgClass: 'from-[#161A22] via-[#10131A] to-[#080A0E]',
  },
  'google-adwords': {
    category: 'Performance Ads',
    image: servicesData.find((s) => s.slug === 'google-ads')?.hero?.image,
    bgClass: 'from-[#1E1914] via-[#15110E] to-[#0B0907]',
  },
};

const CARD_PAIRS = [];
for (let i = 0; i < platformToolsCards.length; i += 2) {
  CARD_PAIRS.push(platformToolsCards.slice(i, i + 2));
}

function ServiceStageCard({ card, numberLabel, cardRefCallback, imageRefCallback }) {
  const meta = SERVICE_META_BY_ID[card.id] || {};

  return (
    <Link
      ref={cardRefCallback}
      to={card.to}
      className={`group relative flex h-[50vh] min-h-[360px] max-h-[500px] w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br ${meta.bgClass || 'from-[#0B2215] to-[#06130C]'} p-7 sm:p-9 shadow-[0_28px_70px_-20px_rgba(4,24,12,0.55)] transition-colors duration-300 hover:border-[#86EFAC]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424]`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
    >
      {/* Background Service Visual with Parallax */}
      {meta.image && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            ref={imageRefCallback}
            src={meta.image}
            alt=""
            loading="eager"
            decoding="async"
            className="h-[112%] w-full object-cover object-center opacity-35 transition-opacity duration-500 group-hover:opacity-45"
            style={{ willChange: 'transform' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051B0E]/92 via-[#051B0E]/72 to-[#041209]/95" />
        </div>
      )}

      {/* Top Row: Number & Category */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#A8DFBA] backdrop-blur-sm">
          {meta.category || 'Digital Solution'}
        </span>
        <span
          className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white/25 transition-colors duration-300 group-hover:text-[#86EFAC]/70"
          aria-hidden="true"
        >
          {numberLabel}
        </span>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 mt-auto max-w-xl">
        <h3 className="font-heading text-2xl sm:text-3xl lg:text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
          {card.title}
        </h3>
        <p
          style={{ fontFamily: 'var(--font-body)' }}
          className="mt-3 text-sm sm:text-[15.5px] leading-[1.6] text-emerald-50/80 font-medium"
        >
          {card.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
          <span className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-[#86EFAC] transition-colors group-hover:text-white">
            Explore Service
          </span>
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#EA580C] group-hover:bg-[#EA580C]"
            aria-hidden="true"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function PlatformToolsSection() {
  const sectionRef = useRef(null);
  const pairRefs = useRef([]);
  const leftCardRefs = useRef([]);
  const rightCardRefs = useRef([]);
  const imageRefs = useRef([]);
  const progressBarRef = useRef(null);
  const stageNumberRef = useRef(null);
  const stepDotRefs = useRef([]);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const totalPairs = CARD_PAIRS.length;

        // Keep all pair wrappers visible (no visibility:hidden trap);
        // animate cards directly and manage pointerEvents + zIndex cleanly.
        CARD_PAIRS.forEach((_, idx) => {
          const leftCard = leftCardRefs.current[idx];
          const rightCard = rightCardRefs.current[idx];
          const pairWrapper = pairRefs.current[idx];
          if (!leftCard || !rightCard || !pairWrapper) return;

          if (idx === 0) {
            gsap.set(pairWrapper, { zIndex: 20, pointerEvents: 'auto' });
            gsap.set(leftCard, { xPercent: 0, scale: 1, rotation: 0, rotateY: 0, opacity: 1 });
            gsap.set(rightCard, { xPercent: 0, scale: 1, rotation: 0, rotateY: 0, opacity: 1 });
          } else {
            gsap.set(pairWrapper, { zIndex: 10, pointerEvents: 'none' });
            gsap.set(leftCard, { xPercent: -95, scale: 0.88, rotation: -3, rotateY: 12, opacity: 0 });
            gsap.set(rightCard, { xPercent: 95, scale: 0.88, rotation: 3, rotateY: -12, opacity: 0 });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () =>
              `+=${(totalPairs - 1) * 2400 + 1400}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.8,
            anticipatePin: 1,
            refreshPriority: 2,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
              }
              const activeIdx = Math.min(
                totalPairs - 1,
                Math.round(progress * (totalPairs - 1)),
              );
              if (stageNumberRef.current) {
                stageNumberRef.current.textContent = String(activeIdx + 1).padStart(2, '0');
              }
              pairRefs.current.forEach((wrapper, wIdx) => {
                if (!wrapper) return;
                wrapper.style.pointerEvents = wIdx === activeIdx ? 'auto' : 'none';
                wrapper.style.zIndex = wIdx === activeIdx ? '25' : '10';
              });
              stepDotRefs.current.forEach((dot, dIdx) => {
                if (!dot) return;
                if (dIdx === activeIdx) {
                  dot.classList.add('text-[#062E14]', 'font-extrabold', 'scale-110');
                  dot.classList.remove('text-[#0A5424]/45');
                } else {
                  dot.classList.remove('text-[#062E14]', 'font-extrabold', 'scale-110');
                  dot.classList.add('text-[#0A5424]/45');
                }
              });
            },
          },
        });

        // Initial viewing hold + gentle parallax on Pair 0
        const pair0Imgs = [imageRefs.current[0], imageRefs.current[1]].filter(Boolean);
        if (pair0Imgs.length) {
          tl.fromTo(
            pair0Imgs,
            { yPercent: -4 },
            { yPercent: 3, duration: 1.1, ease: 'none', immediateRender: false },
            0,
          );
        } else {
          tl.to({}, { duration: 1.1 }, 0);
        }

        // Transitions between each consecutive pair at deterministic offsets
        for (let i = 0; i < totalPairs - 1; i += 1) {
          const outLeft = leftCardRefs.current[i];
          const outRight = rightCardRefs.current[i];
          const inLeft = leftCardRefs.current[i + 1];
          const inRight = rightCardRefs.current[i + 1];
          const inImgs = [
            imageRefs.current[(i + 1) * 2],
            imageRefs.current[(i + 1) * 2 + 1],
          ].filter(Boolean);

          const startAt = 1.1 + i * 2.9;

          // Outgoing pair slowly exits in opposite directions
          tl.to(
            outLeft,
            {
              xPercent: -105,
              rotation: -3.5,
              rotateY: 14,
              scale: 0.86,
              opacity: 0,
              duration: 1.0,
              ease: 'power2.inOut',
              immediateRender: false,
            },
            startAt,
          );
          tl.to(
            outRight,
            {
              xPercent: 105,
              rotation: 3.5,
              rotateY: -14,
              scale: 0.86,
              opacity: 0,
              duration: 1.0,
              ease: 'power2.inOut',
              immediateRender: false,
            },
            startAt,
          );

          // Incoming pair gradually enters with stagger (overlapping so no blank frame)
          tl.to(
            inLeft,
            {
              xPercent: 0,
              rotation: 0,
              rotateY: 0,
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: 'power3.out',
              immediateRender: false,
            },
            startAt + 0.2,
          );
          tl.to(
            inRight,
            {
              xPercent: 0,
              rotation: 0,
              rotateY: 0,
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: 'power3.out',
              immediateRender: false,
            },
            startAt + 0.32,
          );

          if (inImgs.length) {
            tl.fromTo(
              inImgs,
              { yPercent: -5, scale: 1.06 },
              { yPercent: 4, scale: 1.01, duration: 1.2, ease: 'none', immediateRender: false },
              startAt + 0.2,
            );
          }

          // Extended viewing hold so both cards stay settled before next transition
          tl.to({}, { duration: 1.5 }, startAt + 1.35);
        }

        // Final viewing hold on the last pair before releasing pin
        tl.to({}, { duration: 1.0 }, 1.1 + (totalPairs - 1) * 2.9);
      }, sectionRef);

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.clearTimeout(refreshTimer);
        window.removeEventListener('load', handleLoad);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="platform-tools-heading"
      className="relative overflow-hidden bg-[#EAF4EE] py-12 sm:py-14 md:h-screen md:min-h-[680px] md:pt-24 md:pb-8 text-[#062E14]"
    >
      {/* Subtle Ambient Background Accents */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#0A5424]/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#EA580C]/[0.05] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-full w-[93%] sm:w-[94%] max-w-[1720px] flex-col justify-between">
        {/* Top Section Header (remains visually stable during pinned scroll) */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="inline-block font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0A5424]">
              OUR DIGITAL SOLUTIONS
            </span>
            <h2
              id="platform-tools-heading"
              className="mt-1.5 font-heading text-[26px] sm:text-[34px] lg:text-[40px] xl:text-[44px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#062E14]"
            >
              {platformToolsHeader.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pb-1 lg:pl-8">
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-xl text-[14px] sm:text-[15px] leading-[1.6] text-[#1D3B28]/85 font-medium"
            >
              {platformToolsHeader.description}
            </p>
          </div>
        </div>

        {/* Desktop & Tablet: Pinned 2-Cards-at-a-Time 3D Stage */}
        <div
          className="relative my-4 hidden md:block flex-1 min-h-[370px]"
          style={{ perspective: '1400px' }}
        >
          {CARD_PAIRS.map((pair, pairIdx) => (
            <div
              key={pairIdx}
              ref={(el) => {
                pairRefs.current[pairIdx] = el;
              }}
              className={`grid grid-cols-2 items-center gap-6 lg:gap-8 ${
                pairIdx === 0 ? 'relative' : 'absolute inset-0'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <ServiceStageCard
                card={pair[0]}
                numberLabel={String(pairIdx * 2 + 1).padStart(2, '0')}
                cardRefCallback={(el) => {
                  leftCardRefs.current[pairIdx] = el;
                }}
                imageRefCallback={(el) => {
                  imageRefs.current[pairIdx * 2] = el;
                }}
              />
              {pair[1] && (
                <ServiceStageCard
                  card={pair[1]}
                  numberLabel={String(pairIdx * 2 + 2).padStart(2, '0')}
                  cardRefCallback={(el) => {
                    rightCardRefs.current[pairIdx] = el;
                  }}
                  imageRefCallback={(el) => {
                    imageRefs.current[pairIdx * 2 + 1] = el;
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Mobile: Clean Single-Card Horizontal Snap Stack (no horizontal page overflow) */}
        <div className="my-6 flex md:hidden gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {platformToolsCards.map((card, idx) => (
            <div key={card.id} className="min-w-[86%] snap-start">
              <ServiceStageCard
                card={card}
                numberLabel={String(idx + 1).padStart(2, '0')}
              />
            </div>
          ))}
        </div>

        {/* Bottom Scroll Progress Indicator */}
        <div className="hidden md:flex items-center justify-between gap-6 border-t border-[#0A5424]/15 pt-3.5">
          <div className="flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#0A5424] uppercase">
            <span ref={stageNumberRef} className="font-heading text-sm font-extrabold text-[#062E14]">
              01
            </span>
            <span className="text-[#0A5424]/40">/</span>
            <span>{String(CARD_PAIRS.length).padStart(2, '0')}</span>
          </div>

          <div className="flex flex-1 max-w-md items-center gap-3">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider">
              {CARD_PAIRS.map((_, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    stepDotRefs.current[idx] = el;
                  }}
                  className={`transition-all duration-300 ${
                    idx === 0 ? 'font-extrabold text-[#062E14] scale-110' : 'text-[#0A5424]/45'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              ))}
            </div>
            <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#0A5424]/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#0A5424]"
                style={{ transform: 'scaleX(0.08)' }}
              />
            </div>
          </div>

          <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0A5424]/80">
            SCROLL TO EXPLORE
          </span>
        </div>
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Heart,
  Megaphone,
  MessageCircle,
  Search,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  platformToolsCards,
  platformToolsHeader,
} from '@/data/home/platformToolsData';
import slide2Sm from '@/assets/images/hero/slide-2-sm.webp';

/**
 * Authentic, original Gmail "M" logo with official Google brand colours.
 */
function GmailBrandLogo() {
  return (
    <svg
      viewBox="0 0 48 36"
      className="h-11 w-14 sm:h-12 sm:w-16"
      aria-label="Gmail"
      role="img"
    >
      {/* Left Blue Pillar */}
      <path
        fill="#4285F4"
        d="M3.27 36H11V17.4L0 9.15V32.73C0 34.54 1.47 36 3.27 36z"
      />
      {/* Right Green Pillar */}
      <path
        fill="#34A853"
        d="M37 36h7.73c1.8 0 3.27-1.46 3.27-3.27V9.15L37 17.4V36z"
      />
      {/* Right Yellow Flap */}
      <path
        fill="#FBBC04"
        d="M37 4.91V17.4l11-8.25V4.8c0-4.05-4.62-6.36-7.85-3.93L37 4.91z"
      />
      {/* Center Red V */}
      <path
        fill="#EA4335"
        d="M11 17.4V4.91L24 14.66 37 4.91V17.4L24 27.15 11 17.4z"
      />
      {/* Left Dark Red Flap */}
      <path
        fill="#C5221F"
        d="M0 4.8v4.35l11 8.25V4.91L7.85.87C4.62-1.56 0 .75 0 4.8z"
      />
    </svg>
  );
}

function CardVisual({ id }) {
  switch (id) {
    case 'website-customization':
      return (
        <div
          className="relative mt-auto flex h-[230px] items-center justify-center px-4 pb-8"
          aria-hidden="true"
        >
          {/* Editor Canvas */}
          <div className="relative w-full max-w-[235px] rounded-md border border-white/15 bg-[#3B332F]/90 p-2.5 shadow-2xl">
            {/* Top Toolbar */}
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
              </div>
              {/* Floating Aa + Swatch Toolbar */}
              <div className="-mt-5 -mr-3 flex items-center gap-1.5 rounded bg-[#EAE6DF] px-2 py-1 text-[10px] font-bold text-slate-800 shadow-md">
                <span>Aa</span>
                <span className="h-2.5 w-2.5 rounded-xs bg-[#0A5424]" />
                <span className="h-2.5 w-2.5 rounded-xs bg-[#EA580C]" />
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-800" />
              </div>
            </div>
            {/* Grid Content */}
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-5 h-20 rounded-xs bg-gradient-to-br from-amber-700/70 to-stone-900" />
              <div className="col-span-7 space-y-1.5 pt-1">
                <div className="h-2 w-4/5 rounded-xs bg-white/80" />
                <div className="h-1.5 w-full rounded-xs bg-white/35" />
                <div className="h-1.5 w-3/4 rounded-xs bg-white/35" />
                <div className="mt-2 inline-block rounded-full bg-[#FAF9F5] px-2.5 py-0.5 text-[9px] font-bold text-slate-900">
                  Button
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-powered-design':
      return (
        <div
          className="relative mt-auto flex h-[230px] items-center justify-center px-5 pb-8"
          aria-hidden="true"
        >
          {/* Floating Sphere */}
          <div className="absolute right-8 top-4 h-14 w-14 rounded-full bg-gradient-to-br from-[#FDE68A] via-[#0D6E2E]/70 to-[#0284C7]/70 opacity-85 blur-[0.5px]" />
          {/* Typography Card */}
          <div className="relative z-10 -translate-x-4 -translate-y-3 rounded-md border border-white/15 bg-zinc-900/95 px-4 py-3 shadow-2xl">
            <span className="block text-[8px] font-bold uppercase tracking-widest text-zinc-400">
              Fonts
            </span>
            <span className="block font-heading text-lg font-extrabold text-white">
              Heading
            </span>
            <span className="block text-[9px] text-zinc-400">
              Brand-ready typography
            </span>
          </div>
          {/* Swatch Card */}
          <div className="absolute bottom-9 left-6 z-20 flex items-center gap-2 rounded bg-[#EAE6DF] px-2.5 py-1.5 text-[10px] font-bold text-slate-900 shadow-lg">
            <span>Aa</span>
            <span className="h-3 w-3 bg-[#0A5424]" />
            <span className="h-3 w-3 bg-[#EA580C]" />
            <span className="h-3 w-3 bg-[#F59E0B]" />
          </div>
          {/* Warm Amber Tile */}
          <div className="absolute bottom-7 right-7 h-16 w-16 rounded-md bg-gradient-to-br from-[#EA580C] to-[#7C2D12] opacity-90 shadow-xl" />
        </div>
      );

    case 'business-email-solutions':
      return (
        <div className="relative mt-auto flex h-[230px] items-center justify-center pb-6">
          <div className="relative z-10 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105">
            <GmailBrandLogo />
          </div>
        </div>
      );

    case 'domains-and-hosting':
      return (
        <div
          className="relative mt-auto flex h-[230px] flex-col items-center justify-center px-5 pb-8"
          aria-hidden="true"
        >
          {/* Floating TLD Stack */}
          <div className="mb-2 flex w-full max-w-[230px] justify-end">
            <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold text-white/75 backdrop-blur-sm">
              .org
            </span>
          </div>
          {/* Main Search Pill */}
          <div className="flex w-full max-w-[240px] items-center justify-between rounded-full bg-white/95 p-1.5 pl-3.5 shadow-2xl">
            <div className="flex items-center gap-2 text-slate-800">
              <Search className="h-3.5 w-3.5 text-slate-500" />
              <span className="font-heading text-[12px] font-bold tracking-tight">
                yourbrand
              </span>
            </div>
            <span className="rounded-full bg-[#0A5424] px-3 py-1 font-heading text-[11px] font-bold text-white">
              .com
            </span>
          </div>
          {/* Lower TLD Pills */}
          <div className="mt-2 flex w-full max-w-[230px] flex-col items-end gap-1.5">
            <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold text-white/85 backdrop-blur-sm">
              .in
            </span>
            <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-white/60 backdrop-blur-sm">
              .net
            </span>
          </div>
        </div>
      );

    case 'iso-certification':
      return (
        <div
          className="relative mt-auto flex h-[230px] items-center justify-center px-5 pb-8"
          aria-hidden="true"
        >
          <div className="w-full max-w-[235px] rounded-lg border border-white/15 bg-[#0C2617]/95 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/20 px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                Verified Standard
              </span>
              <Award className="h-5 w-5 text-[#FDE68A]" />
            </div>
            <div className="space-y-1.5">
              <div className="font-heading text-sm font-extrabold text-white">
                ISO 9001 : 2015
              </div>
              <div className="text-[11px] text-white/65">
                Quality Management System
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#0D6E2E] to-[#FDE68A]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'seo-services':
      return (
        <div
          className="relative mt-auto flex h-[230px] items-center justify-center px-5 pb-8"
          aria-hidden="true"
        >
          <div className="w-full max-w-[240px] rounded-lg border border-white/15 bg-[#121D1A]/95 p-3.5 shadow-2xl">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Search Visibility
              </span>
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="rounded bg-white/95 p-2.5 text-slate-900">
              <div className="text-[9.5px] font-semibold text-slate-400">
                yourbusiness.in &rsaquo; services
              </div>
              <div className="font-heading text-[12px] font-bold text-[#0A5424]">
                Top Organic Search Presence
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-3/4 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'social-media-marketing':
      return (
        <div
          className="relative mt-auto flex h-[230px] items-center justify-center px-5 pb-8"
          aria-hidden="true"
        >
          <div className="w-full max-w-[225px] rounded-lg border border-white/15 bg-[#1C1A29]/95 p-3.5 shadow-2xl">
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-gradient-to-br from-[#EA580C] to-[#F59E0B]" />
              <div className="h-2 w-20 rounded bg-white/70" />
            </div>
            <div className="mb-2.5 h-16 rounded bg-gradient-to-r from-[#0284C7]/40 via-[#0D6E2E]/40 to-[#EA580C]/40 border border-white/10" />
            <div className="flex items-center justify-between text-white/75">
              <div className="flex items-center gap-2.5">
                <Heart className="h-3.5 w-3.5 text-[#FB7185]" />
                <MessageCircle className="h-3.5 w-3.5 text-sky-300" />
                <Share2 className="h-3.5 w-3.5 text-emerald-300" />
              </div>
              <span className="font-heading text-[10px] font-bold text-[#FDE68A]">
                Brand Reach
              </span>
            </div>
          </div>
        </div>
      );

    case 'google-adwords':
      return (
        <div
          className="relative mt-auto flex h-[230px] items-center justify-center px-5 pb-8"
          aria-hidden="true"
        >
          <div className="w-full max-w-[235px] rounded-lg border border-white/15 bg-[#1E1712]/95 p-3.5 shadow-2xl">
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded bg-[#EA580C]/25 px-2 py-0.5 font-heading text-[9.5px] font-extrabold uppercase tracking-wider text-[#FDBA74]">
                Sponsored Ad
              </span>
              <Megaphone className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <div className="font-heading text-[12.5px] font-bold text-white mb-2">
              High-Intent Search Campaigns
            </div>
            <svg className="h-10 w-full" viewBox="0 0 120 32" fill="none">
              <path
                d="M4 27 L32 21 L58 23 L86 11 L114 4"
                stroke="#F59E0B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="114" cy="4" r="3" fill="#4ADE80" />
            </svg>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export function PlatformToolsSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [pageIndex, setPageIndex] = useState(0);

  const cardsPerDesktopPage = 4;
  const totalDesktopPages = Math.ceil(platformToolsCards.length / cardsPerDesktopPage);
  const visibleDesktopCards = platformToolsCards.slice(
    pageIndex * cardsPerDesktopPage,
    pageIndex * cardsPerDesktopPage + cardsPerDesktopPage,
  );

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.pt-header', {
        y: 16,
        duration: 0.45,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
      });
      gsap.from('.pt-card', {
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToPage = (nextPage) => {
    const wrapped = (nextPage + totalDesktopPages) % totalDesktopPages;
    setPageIndex(wrapped);

    if (trackRef.current && window.innerWidth < 1024) {
      const targetCard = trackRef.current.children[wrapped * cardsPerDesktopPage];
      if (targetCard) {
        targetCard.scrollIntoView({
          behavior: 'smooth',
          inline: 'start',
          block: 'nearest',
        });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="platform-tools-heading"
      className="w-full bg-[#E6F1EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        {/* Top Row: Large Heading Left + Supporting Text Right */}
        <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 items-start gap-5 lg:gap-10">
          <div className="pt-header lg:col-span-6">
            <h2
              id="platform-tools-heading"
              className="font-heading text-[30px] sm:text-[38px] lg:text-[44px] xl:text-[48px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062E14]"
            >
              {platformToolsHeader.heading}
            </h2>
          </div>

          <div className="pt-header lg:col-span-6 lg:flex lg:justify-end">
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-lg text-[15.5px] sm:text-[17px] leading-[1.6] text-[#1D3B28]/85 font-medium"
            >
              {platformToolsHeader.description}
            </p>
          </div>
        </div>

        {/* Desktop: 4 Cards Per View (2 Pages of 4) | Mobile/Tablet: Smooth Horizontal Track of All 8 */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-5">
          {visibleDesktopCards.map((card) => {
            const isEmailCard = card.id === 'business-email-solutions';
            return (
              <Link
                key={card.id}
                to={card.to}
                className={`pt-card group relative flex flex-col justify-between overflow-hidden rounded-xl h-[460px] xl:h-[480px] shadow-[0_18px_40px_-14px_rgba(6,46,20,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-14px_rgba(6,46,20,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] ${
                  card.id === 'website-customization'
                    ? 'bg-gradient-to-b from-[#2B2523] to-[#1D1918]'
                    : card.id === 'ai-powered-design'
                      ? 'bg-[#090B0A]'
                      : card.id === 'domains-and-hosting'
                        ? 'bg-gradient-to-b from-[#0E1E16] to-[#07110C]'
                        : card.id === 'iso-certification'
                          ? 'bg-gradient-to-b from-[#0B2215] to-[#06130C]'
                          : card.id === 'seo-services'
                            ? 'bg-gradient-to-b from-[#111C19] to-[#080E0C]'
                            : card.id === 'social-media-marketing'
                              ? 'bg-gradient-to-b from-[#181624] to-[#0D0C14]'
                              : card.id === 'google-adwords'
                                ? 'bg-gradient-to-b from-[#211812] to-[#120D09]'
                                : 'bg-[#2C2823]'
                }`}
              >
                {isEmailCard && (
                  <>
                    <img
                      src={slide2Sm}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/65"
                      aria-hidden="true"
                    />
                  </>
                )}

                <div className="relative z-10 p-6 sm:p-7">
                  <h3 className="font-heading text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2.5 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-white/80 font-medium"
                  >
                    {card.description}
                  </p>
                </div>

                <CardVisual id={card.id} />

                <span
                  className="absolute bottom-5 right-5 z-20 inline-flex h-8 w-8 items-center justify-center text-white/85 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div
          ref={trackRef}
          className="flex lg:hidden gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {platformToolsCards.map((card) => {
            const isEmailCard = card.id === 'business-email-solutions';
            return (
              <Link
                key={card.id}
                to={card.to}
                className={`pt-card group relative flex min-w-[82%] sm:min-w-[46%] snap-start flex-col justify-between overflow-hidden rounded-xl h-[430px] sm:h-[450px] shadow-[0_18px_40px_-14px_rgba(6,46,20,0.22)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] ${
                  card.id === 'website-customization'
                    ? 'bg-gradient-to-b from-[#2B2523] to-[#1D1918]'
                    : card.id === 'ai-powered-design'
                      ? 'bg-[#090B0A]'
                      : card.id === 'domains-and-hosting'
                        ? 'bg-gradient-to-b from-[#0E1E16] to-[#07110C]'
                        : card.id === 'iso-certification'
                          ? 'bg-gradient-to-b from-[#0B2215] to-[#06130C]'
                          : card.id === 'seo-services'
                            ? 'bg-gradient-to-b from-[#111C19] to-[#080E0C]'
                            : card.id === 'social-media-marketing'
                              ? 'bg-gradient-to-b from-[#181624] to-[#0D0C14]'
                              : card.id === 'google-adwords'
                                ? 'bg-gradient-to-b from-[#211812] to-[#120D09]'
                                : 'bg-[#2C2823]'
                }`}
              >
                {isEmailCard && (
                  <>
                    <img
                      src={slide2Sm}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-55"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/65"
                      aria-hidden="true"
                    />
                  </>
                )}

                <div className="relative z-10 p-6">
                  <h3 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2.5 text-[13.5px] leading-[1.55] text-white/80 font-medium"
                  >
                    {card.description}
                  </p>
                </div>

                <CardVisual id={card.id} />

                <span
                  className="absolute bottom-5 right-5 z-20 inline-flex h-8 w-8 items-center justify-center text-white/85"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom Controls: Centered Pagination Indicators + Right Prev/Next Arrows */}
        <div className="mt-8 flex items-center justify-between">
          <div className="hidden sm:block w-20" aria-hidden="true" />

          {/* Minimal Pagination Indicators */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Platform tools pagination">
            {Array.from({ length: totalDesktopPages }).map((_, idx) => {
              const isActive = idx === pageIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show service cards group ${idx + 1}`}
                  onClick={() => goToPage(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] ${
                    isActive
                      ? 'w-7 bg-[#0A5424]'
                      : 'w-2 bg-[#0A5424]/25 hover:bg-[#0A5424]/50'
                  }`}
                />
              );
            })}
          </div>

          {/* Previous / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(pageIndex - 1)}
              aria-label="Previous service cards"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A5424]/20 bg-white/80 text-[#062E14] shadow-sm transition-colors hover:border-[#0A5424] hover:bg-[#0A5424] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424]"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToPage(pageIndex + 1)}
              aria-label="Next service cards"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A5424]/20 bg-white/80 text-[#062E14] shadow-sm transition-colors hover:border-[#0A5424] hover:bg-[#0A5424] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424]"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

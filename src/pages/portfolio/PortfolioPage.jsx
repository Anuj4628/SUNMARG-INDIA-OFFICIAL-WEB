import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { Footer } from '@/components/home/Footer';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { seoConfig } from '@/seo/seoConfig';
import { portfolioProjects } from '@/data/portfolio/portfolioData';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '@/seo/schemas/schemaBuilders';

gsap.registerPlugin(ScrollTrigger);

function formatCounter(index, total) {
  return `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

export function PortfolioPage() {
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const total = portfolioProjects.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopOrTablet = window.matchMedia('(min-width: 768px)').matches;

    if (prefersReduced || !isDesktopOrTablet || total <= 1) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray('.pf-chapter');
      if (chapters.length <= 1) return;

      // Hide all chapters except the first so screenshots never overlap
      chapters.forEach((chapter, idx) => {
        const frame = chapter.querySelector('.pf-frame');
        const img = chapter.querySelector('.pf-img');
        const texts = chapter.querySelectorAll('.pf-text');

        if (idx === 0) {
          gsap.set(chapter, { autoAlpha: 1, yPercent: 0, scale: 1, zIndex: 2 });
          gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0%)' });
          gsap.set(img, { scale: 1 });
          gsap.set(texts, { autoAlpha: 1, y: 0 });
        } else {
          gsap.set(chapter, { autoAlpha: 0, yPercent: 0, scale: 1, zIndex: 1 });
          gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0%)' });
          gsap.set(img, { scale: 1.06 });
          gsap.set(texts, { autoAlpha: 0, y: 20 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top+=99',
          end: () => `+=${(chapters.length - 1) * window.innerHeight * 0.95}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      chapters.forEach((chapter, idx) => {
        if (idx === chapters.length - 1) return;
        const nextChapter = chapters[idx + 1];

        const curTexts = chapter.querySelectorAll('.pf-text');
        const nextFrame = nextChapter.querySelector('.pf-frame');
        const nextImg = nextChapter.querySelector('.pf-img');
        const nextTexts = nextChapter.querySelectorAll('.pf-text');

        // Outgoing chapter exits cleanly before incoming chapter reveals
        tl.to(
          curTexts,
          {
            autoAlpha: 0,
            y: -14,
            duration: 0.35,
            stagger: 0.04,
            ease: 'power2.in',
          },
          idx
        )
          .to(
            chapter,
            {
              yPercent: -4,
              scale: 0.96,
              autoAlpha: 0,
              duration: 0.45,
              ease: 'power3.inOut',
            },
            idx + 0.08
          )
          .set(nextChapter, { autoAlpha: 1, zIndex: idx + 3 }, idx + 0.42)
          .to(
            nextFrame,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.55,
              ease: 'power3.inOut',
            },
            idx + 0.42
          )
          .to(
            nextImg,
            {
              scale: 1,
              duration: 0.6,
              ease: 'power3.out',
            },
            idx + 0.42
          )
          .to(
            nextTexts,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.06,
              ease: 'power3.out',
            },
            idx + 0.52
          );
      });
    }, stageRef);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
  }, [total]);

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.HOME) },
      { name: 'Portfolio', url: seoConfig.buildCanonicalUrl(ROUTE_PATHS.PORTFOLIO) },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Web Design & Development Portfolio | Sunmarg India',
      description:
        'Explore live client websites and custom software designed and developed by Sunmarg India.',
      url: `${siteConfig.url}${ROUTE_PATHS.PORTFOLIO}`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#062E14]">
      <SeoHead
        title="Portfolio | Client Websites & Digital Work — Sunmarg India"
        description="Explore live client websites and custom B2B software designed and developed by Sunmarg India across industrial manufacturing, architectural glazing, valves, steel, and financial services."
        path={ROUTE_PATHS.PORTFOLIO}
        schemas={schemas}
      />

      {/* Desktop & Tablet Pinned Editorial Showcase */}
      <section
        ref={stageRef}
        aria-label="Portfolio Showcase"
        className="hidden md:block bg-[#FAF9F5]"
      >
        <div className="mx-auto flex h-[calc(100dvh-107px)] min-h-[560px] w-[88%] max-w-[1440px] flex-col justify-between py-6 lg:py-8">
          {/* Thin Scroll Progress Indicator */}
          <div className="h-[2px] w-full overflow-hidden bg-[#0A5424]/12">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#0A5424] transition-transform duration-75"
            />
          </div>

          {/* Chapter Stage */}
          <div className="relative flex-1 my-4">
            {portfolioProjects.map((project, index) => {
              const TitleTag = index === 0 ? 'h1' : 'h2';

              return (
                <article
                  key={project.id}
                  className="pf-chapter absolute inset-0 flex flex-col justify-between"
                >
                  {/* Separate Editorial Info Header */}
                  <div className="flex items-end justify-between gap-8 pb-4 lg:pb-5">
                    <div className="min-w-0">
                      <div className="pf-text flex items-center gap-3">
                        <span className="font-display text-xs font-bold tracking-[0.18em] text-[#0A5424]">
                          {formatCounter(index, total)}
                        </span>
                        <span className="h-3 w-[1px] bg-[#0A5424]/25" aria-hidden="true" />
                        <span className="text-[11px] font-bold tracking-[0.16em] text-[#4A6254] uppercase">
                          {project.category}
                        </span>
                      </div>

                      <TitleTag className="pf-text mt-2 truncate font-display text-2xl font-extrabold tracking-tight text-[#062E14] lg:text-[2.25rem]">
                        {project.name}
                      </TitleTag>
                      <p className="pf-text mt-0.5 truncate text-sm font-medium text-[#3D5245] lg:text-[15px]">
                        {project.industry}
                      </p>
                    </div>

                    {project.isInternal ? (
                      <Link
                        to={project.url}
                        className="pf-text group inline-flex shrink-0 items-center gap-2.5 text-sm font-bold text-[#062E14] transition-colors hover:text-[#0A5424]"
                      >
                        <span>Explore Project</span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A5424]/20 bg-white text-[#0A5424] transition-all duration-200 group-hover:border-[#0A5424] group-hover:bg-[#0A5424] group-hover:text-white">
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    ) : (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-text group inline-flex shrink-0 items-center gap-2.5 text-sm font-bold text-[#062E14] transition-colors hover:text-[#0A5424]"
                      >
                        <span>Explore Project</span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A5424]/20 bg-white text-[#0A5424] transition-all duration-200 group-hover:border-[#0A5424] group-hover:bg-[#0A5424] group-hover:text-white">
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    )}
                  </div>

                  {/* Website Screenshot Hero Frame */}
                  <div className="pf-frame group relative flex-1 overflow-hidden rounded-2xl border border-[#0A5424]/12 bg-white shadow-[0_20px_55px_-20px_rgba(6,46,20,0.14)]">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="pf-img h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Natural Scroll Showcase */}
      <section aria-label="Portfolio Showcase Mobile" className="px-[5%] py-10 md:hidden">
        <div className="space-y-12">
          {portfolioProjects.map((project, index) => (
            <article key={project.id} className="space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-xs font-bold tracking-[0.16em] text-[#0A5424]">
                      {formatCounter(index, total)}
                    </span>
                    <span className="text-[11px] font-bold tracking-wider text-[#4A6254] uppercase">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="mt-1.5 truncate font-display text-xl font-extrabold text-[#062E14]">
                    {project.name}
                  </h2>
                  <p className="truncate text-xs font-medium text-[#3D5245]">{project.industry}</p>
                </div>

                {project.isInternal ? (
                  <Link
                    to={project.url}
                    aria-label={`Explore ${project.name}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0A5424]/20 bg-white text-[#0A5424]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Explore ${project.name}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0A5424]/20 bg-white text-[#0A5424]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="overflow-hidden rounded-xl border border-[#0A5424]/12 bg-white shadow-sm">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-auto w-full object-contain"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Final Editorial CTA */}
      <section className="border-t border-[#0A5424]/10 bg-white py-20 sm:py-24">
        <div className="mx-auto w-[88%] max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#062E14] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.14]">
            Have an Idea? Let&apos;s Make It Happen.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#3D5245] sm:text-lg">
            From digital experiences to powerful business solutions, let&apos;s create something
            meaningful together.
          </p>
          <div className="mt-8">
            <Link
              to={ROUTE_PATHS.CONTACT}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0A5424] px-7 py-4 text-sm font-bold text-white shadow-md shadow-[#0A5424]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#063A18]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default PortfolioPage;

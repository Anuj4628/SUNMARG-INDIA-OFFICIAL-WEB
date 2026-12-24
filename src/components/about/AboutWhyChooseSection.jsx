import { aboutWhyChooseData } from '@/data/about/aboutData';
import startupsImg from '@/assets/images/industries/startups.webp';

export function AboutWhyChooseSection() {
  return (
    <section
      aria-labelledby="about-why-heading"
      className="bg-[#063A18] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-14">
          {/* Left: Heading & Supporting Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#86EFAC]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#86EFAC]">
                {aboutWhyChooseData.eyebrow}
              </span>
            </div>

            <h2
              id="about-why-heading"
              className="font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
            >
              {aboutWhyChooseData.heading}
            </h2>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-md text-[15.5px] sm:text-[17px] leading-[1.65] text-emerald-50/85 font-medium"
            >
              {aboutWhyChooseData.description}
            </p>

            <div className="overflow-hidden border-[2px] border-white/25">
              <img
                src={startupsImg}
                width={1152}
                height={864}
                alt="Sunmarg India team collaborating on client digital strategy"
                loading="lazy"
                className="h-[240px] sm:h-[280px] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Interactive Numbered Feature List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2">
            {aboutWhyChooseData.items.map((item) => (
              <div
                key={item.number}
                className="group border-t border-white/20 py-6 transition-colors duration-300 hover:border-[#86EFAC]"
              >
                <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-[#86EFAC]">
                  {item.number}
                </span>
                <h3 className="mt-2 font-heading text-[19px] sm:text-[21px] font-bold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-emerald-50/80 font-medium"
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

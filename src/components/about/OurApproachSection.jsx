import { useState } from 'react';
import { ourApproachData } from '@/data/about/aboutData';

export function OurApproachSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      aria-labelledby="our-approach-heading"
      className="bg-[#E6F1EA] py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="mb-12 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
            <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
              {ourApproachData.eyebrow}
            </span>
          </div>

          <h2
            id="our-approach-heading"
            className="font-heading text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#062E14]"
          >
            {ourApproachData.heading}
          </h2>
        </div>

        {/* 5-Stage Horizontal Timeline (Desktop) / Vertical Timeline (Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5">
          {ourApproachData.stages.map((stage, index) => {
            const isActive = index === activeStage;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveStage(index)}
                onMouseEnter={() => setActiveStage(index)}
                className={`group relative flex flex-col justify-between border-l-[3px] lg:border-l-0 lg:border-t-[3px] p-5 sm:p-6 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] ${
                  isActive
                    ? 'border-[#0A5424] bg-white shadow-[0_20px_45px_-16px_rgba(6,46,20,0.2)]'
                    : 'border-[#0A5424]/25 bg-white/60 hover:bg-white/90'
                }`}
              >
                <span
                  className={`font-heading text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors ${
                    isActive ? 'text-[#0A5424]' : 'text-[#0A5424]/35'
                  }`}
                >
                  {stage.number}
                </span>

                <div className="mt-6">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#062E14]">
                    {stage.title}
                  </h3>
                  <p
                    style={{ fontFamily: 'var(--font-body)' }}
                    className="mt-2 text-[14px] sm:text-[14.5px] leading-[1.58] text-[#1D3B28]/85 font-medium"
                  >
                    {stage.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

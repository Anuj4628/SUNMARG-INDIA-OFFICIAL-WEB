import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { whatWeDoData } from '@/data/about/aboutData';

export function WhatWeDoSection() {
  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#0A5424]" aria-hidden="true" />
              <span className="font-heading text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
                {whatWeDoData.eyebrow}
              </span>
            </div>

            <h2
              id="what-we-do-heading"
              className="font-heading text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#062E14]"
            >
              {whatWeDoData.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-lg text-[15.5px] sm:text-[17px] leading-[1.65] text-[#1D3B28]/85 font-medium"
            >
              {whatWeDoData.description}
            </p>
          </div>
        </div>

        {/* Asymmetric 6-Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {whatWeDoData.services.map((service) => (
            <Link
              key={service.number}
              to={service.to}
              className={`group flex flex-col justify-between border border-[#0A5424]/15 bg-[#F4F9F6] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424] hover:bg-[#094C21] hover:text-white ${service.spanClass}`}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-[#0A5424] transition-colors group-hover:text-[#86EFAC]">
                  {service.number}
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-[#0A5424] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="font-heading text-[21px] sm:text-[23px] font-extrabold tracking-[-0.02em] text-[#062E14] transition-colors group-hover:text-white">
                  {service.title}
                </h3>
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#1D3B28]/85 font-medium transition-colors group-hover:text-emerald-50/85"
                >
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Plus } from 'lucide-react';

export function CertificationFaq({ heading = 'Frequently Asked Questions', items = [], bgClass = 'bg-white' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={`${bgClass} py-14 sm:py-18 lg:py-20 text-[#062E14]`}>
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
              GOT QUESTIONS?
            </span>
            <h2 className="font-heading text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]">
              {heading}
            </h2>
          </div>

          <div className="lg:col-span-7 border-b border-[#0A5424]/15">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-t border-[#0A5424]/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-heading text-[16.5px] sm:text-[18px] font-bold text-[#062E14]">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#0A5424]/20 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 bg-[#0A5424] text-white' : 'bg-white text-[#0A5424]'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <p
                      style={{ fontFamily: 'var(--font-body)' }}
                      className="pb-5 text-[15px] leading-[1.65] text-[#1D3B28]/85 font-medium"
                    >
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

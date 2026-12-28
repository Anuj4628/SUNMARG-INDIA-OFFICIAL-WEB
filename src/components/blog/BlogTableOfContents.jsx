import { useState } from 'react';
import { ChevronDown, List } from 'lucide-react';

export function BlogTableOfContents({ items = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!items.length) return null;

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const yOffset = -96;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Collapsible TOC */}
      <div className="mb-8 rounded-2xl border border-[#0A5424]/15 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#062E14]"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
            Table of Contents
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#0A5424] transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav aria-label="Article table of contents" className="border-t border-[#0A5424]/10 px-5 py-4">
            <ul className="space-y-2.5 text-sm">
              {items.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleScrollTo(e, item.id)}
                    className="block text-[#3D5245] transition-colors hover:text-[#0A5424]"
                  >
                    {item.text || item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop Sticky TOC */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-[#0A5424]/12 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#0A5424]/10 pb-3 text-xs font-bold tracking-[0.14em] text-[#0A5424] uppercase">
            <List className="h-4 w-4" aria-hidden="true" />
            On This Page
          </div>
          <nav aria-label="Article table of contents" className="mt-4">
            <ul className="space-y-2.5 text-[13px] leading-snug">
              {items.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-3.5' : ''}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleScrollTo(e, item.id)}
                    className={`block border-l-2 border-transparent py-0.5 pl-2.5 transition-colors hover:border-[#0A5424] hover:text-[#0A5424] ${
                      item.level === 2 ? 'font-semibold text-[#062E14]' : 'text-[#4A6254]'
                    }`}
                  >
                    {item.text || item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

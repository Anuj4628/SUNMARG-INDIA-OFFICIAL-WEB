import { ShieldCheck } from 'lucide-react';

/**
 * Clean, distortion-free architectural visual badge for ISO & industry standards.
 */
export function IsoStandardVisual({ code, title }) {
  return (
    <div className="flex items-center justify-between border-b border-[#0A5424]/12 bg-[#E6F1EA]/70 px-5 py-4">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center bg-[#094C21] text-[#86EFAC]">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <span className="block font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-[#0A5424]">
            {code}
          </span>
          <span className="block font-heading text-[11px] font-bold text-[#1D3B28]/75">
            {title}
          </span>
        </div>
      </div>
      <span className="border border-[#0A5424]/20 bg-white px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-widest text-[#062E14]">
        Standard
      </span>
    </div>
  );
}

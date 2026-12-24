import { ArrowUpRight, MapPin } from 'lucide-react';
import { contactDetails } from '@/data/contact/contactData';

export function OfficeMapPanel() {
  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#0A5424]/15 bg-[#FAF9F5] p-4 sm:p-5">
      <div className="overflow-hidden rounded-xl border border-[#0A5424]/15 bg-slate-100">
        <iframe
          title="Sunmarg India Office Location — Khetwadi, Girgaon, South Mumbai"
          src={contactDetails.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[340px] sm:h-[420px] lg:h-[460px] w-full border-0"
          allowFullScreen
        />
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
        <div className="flex items-start gap-2.5">
          <MapPin className="h-4.5 w-4.5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
          <p
            style={{ fontFamily: 'var(--font-body)' }}
            className="text-xs sm:text-[13.5px] leading-[1.55] text-[#1D3B28]/85 font-medium"
          >
            {contactDetails.address}
          </p>
        </div>

        <a
          href={contactDetails.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0A5424] px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#EA580C]"
        >
          <span>Get Directions</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

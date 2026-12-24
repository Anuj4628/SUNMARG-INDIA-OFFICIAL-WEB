import {
  Calendar,
  CheckCircle2,
  FileText,
  Globe,
  HardDrive,
  Lock,
  Mail,
  Megaphone,
  Search,
  Server,
  Share2,
  ShieldCheck,
  Smartphone,
  Video,
} from 'lucide-react';

/**
 * Service-specific supporting visual module so each of the 9 service pages
 * presents a relevant, authentic visual alongside its photography.
 */
export function ServiceVisualModule({ slug }) {
  switch (slug) {
    case 'domain-registration':
      return (
        <div className="border border-[#0A5424]/15 bg-[#FAF9F5] p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Supported Extensions
            </span>
            <Globe className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {['.com', '.in', '.co.in', '.org', '.net', '.biz'].map((ext) => (
              <div
                key={ext}
                className="flex items-center justify-between border border-[#0A5424]/15 bg-white px-3.5 py-2.5"
              >
                <span className="font-heading text-sm font-extrabold text-[#062E14]">
                  {ext}
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'web-hosting':
      return (
        <div className="border border-[#0A5424]/15 bg-white p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Hosting Architecture
            </span>
            <Server className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'HTTPS / SSL', detail: 'Encrypted connections' },
              { label: 'Backups', detail: 'Scheduled restore points' },
              { label: 'Storage & Bandwidth', detail: 'Right-sized resources' },
              { label: 'Deployment', detail: 'Clean staging & launch' },
            ].map((item) => (
              <div key={item.label} className="bg-[#FAF9F5] p-3.5 border border-[#0A5424]/10">
                <div className="font-heading text-xs font-extrabold text-[#062E14]">
                  {item.label}
                </div>
                <div className="text-xs text-[#1D3B28]/75 mt-0.5">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'email-hosting':
      return (
        <div className="border border-[#0A5424]/15 bg-[#FAF9F5] p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Branded Mailbox Structure
            </span>
            <Mail className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="space-y-2.5">
            {['sales@yourcompany.in', 'info@yourcompany.in', 'support@yourcompany.in'].map(
              (addr) => (
                <div
                  key={addr}
                  className="flex items-center justify-between border border-[#0A5424]/12 bg-white px-4 py-2.5"
                >
                  <span className="font-heading text-sm font-bold text-[#062E14]">
                    {addr}
                  </span>
                  <Lock className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
                </div>
              ),
            )}
          </div>
        </div>
      );

    case 'iso-certification':
      return (
        <div className="border border-[#0A5424]/15 bg-white p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Preparation Checklist
            </span>
            <ShieldCheck className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <ul className="space-y-2.5">
            {[
              'Standard applicability review',
              'Workflow & SOP documentation',
              'Internal readiness review',
              'External accredited audit coordination',
            ].map((step) => (
              <li
                key={step}
                className="flex items-center gap-2.5 bg-[#FAF9F5] px-3.5 py-2.5 text-sm font-medium text-[#062E14]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A5424]" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'website-development':
      return (
        <div className="border border-[#0A5424]/15 bg-[#FAF9F5] p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Multi-Device Engineering
            </span>
            <Smartphone className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {['Desktop UI', 'Tablet Layout', 'Mobile First'].map((label) => (
              <div
                key={label}
                className="border border-[#0A5424]/12 bg-white px-3 py-4"
              >
                <div className="font-heading text-xs font-extrabold text-[#062E14]">
                  {label}
                </div>
                <div className="mt-1 text-[11px] text-[#0A5424] font-semibold">
                  Responsive
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'seo-services':
      return (
        <div className="border border-[#0A5424]/15 bg-white p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Search Visibility Preview
            </span>
            <Search className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="border border-[#0A5424]/15 bg-[#FAF9F5] p-4 space-y-1.5">
            <div className="text-xs text-[#0A5424] font-semibold">
              yourbusiness.in &rsaquo; mumbai-services
            </div>
            <div className="font-heading text-base font-extrabold text-[#062E14]">
              Structured Title, Metadata &amp; Schema Markup
            </div>
            <p className="text-xs text-[#1D3B28]/80">
              Clean technical architecture, local South Mumbai relevance, and
              semantic headings built for organic discovery.
            </p>
          </div>
        </div>
      );

    case 'social-media-marketing':
      return (
        <div className="border border-[#0A5424]/15 bg-[#FAF9F5] p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Monthly Campaign Rhythm
            </span>
            <Share2 className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              'Content Calendar',
              'Branded Creatives',
              'Audience Engagement',
              'Performance Review',
            ].map((item) => (
              <div
                key={item}
                className="border border-[#0A5424]/12 bg-white px-3.5 py-3 font-heading text-xs font-extrabold text-[#062E14]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );

    case 'google-workspace':
      return (
        <div className="border border-[#0A5424]/15 bg-white p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Google Workspace Suite
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
            {[
              { name: 'Gmail', Icon: Mail },
              { name: 'Drive', Icon: HardDrive },
              { name: 'Docs', Icon: FileText },
              { name: 'Meet', Icon: Video },
              { name: 'Calendar', Icon: Calendar },
            ].map(({ name, Icon }) => (
              <div
                key={name}
                className="flex flex-col items-center border border-[#0A5424]/12 bg-[#FAF9F5] py-3 px-2"
              >
                <Icon className="h-4 w-4 text-[#0A5424]" aria-hidden="true" />
                <span className="mt-1.5 font-heading text-[11px] font-bold text-[#062E14]">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'google-ads':
    default:
      return (
        <div className="border border-[#0A5424]/15 bg-[#FAF9F5] p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#0A5424]">
              Campaign Structure
            </span>
            <Megaphone className="h-4.5 w-4.5 text-[#0A5424]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              'Keyword Targeting',
              'Negative Keywords',
              'Budget Controls',
              'Conversion Tracking',
            ].map((item) => (
              <div
                key={item}
                className="border border-[#0A5424]/12 bg-white px-3.5 py-3 font-heading text-xs font-extrabold text-[#062E14]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );
  }
}

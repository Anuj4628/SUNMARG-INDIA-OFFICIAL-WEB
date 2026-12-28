import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ExternalLink, Info, Lightbulb } from 'lucide-react';
import { slugifyHeading } from '@/data/blog/blogData';

function CalloutBlock({ variant = 'note', title, text }) {
  const styles = {
    note: {
      wrapper: 'border-[#0A5424]/25 bg-[#E6F1EA]/55 text-[#062E14]',
      icon: Info,
      iconColor: 'text-[#0A5424]',
    },
    tip: {
      wrapper: 'border-[#0A5424]/25 bg-[#F2F8F4] text-[#062E14]',
      icon: Lightbulb,
      iconColor: 'text-[#0A5424]',
    },
    warning: {
      wrapper: 'border-amber-600/30 bg-amber-50/75 text-amber-950',
      icon: AlertTriangle,
      iconColor: 'text-amber-700',
    },
  };

  const config = styles[variant] || styles.note;
  const Icon = config.icon;

  return (
    <div className={`my-6 rounded-xl border-l-4 p-5 ${config.wrapper}`}>
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config.iconColor}`} aria-hidden="true" />
        <div>
          {title && <p className="font-display text-sm font-bold sm:text-base">{title}</p>}
          <p className="mt-1 text-sm leading-relaxed opacity-90 sm:text-[15px]">{text}</p>
        </div>
      </div>
    </div>
  );
}

export function BlogContentRenderer({ article }) {
  return (
    <div className="space-y-8 text-[16px] leading-[1.78] text-[#24382C] sm:text-[17px]">
      {/* Intro */}
      <p className="text-lg leading-relaxed font-medium text-[#062E14]">{article.intro}</p>

      {/* Sections */}
      {(article.sections || []).map((section) => {
        const sectionId = slugifyHeading(section.heading);
        return (
          <section key={sectionId} className="space-y-4 pt-2">
            <h2
              id={sectionId}
              className="scroll-mt-28 font-display text-2xl font-extrabold tracking-tight text-[#062E14] sm:text-[26px]"
            >
              {section.heading}
            </h2>

            {(section.blocks || []).map((block, index) => {
              if (block.type === 'subheading') {
                const subId = slugifyHeading(block.text);
                return (
                  <h3
                    key={index}
                    id={subId}
                    className="scroll-mt-28 pt-2 font-display text-lg font-bold text-[#0A5424] sm:text-xl"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <p key={index} className="text-[#24382C]">
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'list') {
                return (
                  <ul key={index} className="list-disc space-y-2.5 pl-6 text-[#24382C]">
                    {(block.items || []).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'orderedList') {
                return (
                  <ol key={index} className="list-decimal space-y-2.5 pl-6 text-[#24382C]">
                    {(block.items || []).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ol>
                );
              }

              if (block.type === 'checklist') {
                return (
                  <ul key={index} className="my-4 space-y-2.5">
                    {(block.items || []).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-[#1E3327]">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#0A5424]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'table') {
                return (
                  <div
                    key={index}
                    className="my-6 overflow-x-auto rounded-xl border border-[#0A5424]/15 bg-white shadow-sm"
                  >
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      <thead className="bg-[#0A5424] text-white">
                        <tr>
                          {(block.headers || []).map((header, hIdx) => (
                            <th key={hIdx} className="px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#0A5424]/10">
                        {(block.rows || []).map((row, rIdx) => (
                          <tr key={rIdx} className="even:bg-[#FAF9F5]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top ${
                                  cIdx === 0 ? 'font-semibold text-[#062E14]' : 'text-[#2E4437]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              if (block.type === 'callout') {
                return (
                  <CalloutBlock
                    key={index}
                    variant={block.variant}
                    title={block.title}
                    text={block.text}
                  />
                );
              }

              if (block.type === 'image' && block.src) {
                return (
                  <figure
                    key={index}
                    className="my-6 overflow-hidden rounded-xl border border-[#0A5424]/15 bg-white shadow-sm"
                  >
                    <img
                      src={block.src}
                      alt={block.alt || article.title}
                      loading="lazy"
                      className="w-full object-cover"
                    />
                    {block.caption && (
                      <figcaption className="border-t border-[#0A5424]/10 bg-[#FAF9F5] px-4 py-2.5 text-xs font-medium text-[#4A6254]">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              if (block.type === 'quote' && block.text) {
                return (
                  <blockquote
                    key={index}
                    className="my-6 rounded-r-xl border-l-4 border-[#0A5424] bg-[#E6F1EA]/50 px-5 py-4 text-[#062E14] italic"
                  >
                    <p className="text-[16px] leading-relaxed font-medium">&ldquo;{block.text}&rdquo;</p>
                    {block.author && (
                      <footer className="mt-2 text-xs font-bold tracking-wide text-[#0A5424] not-italic uppercase">
                        &mdash; {block.author}
                      </footer>
                    )}
                  </blockquote>
                );
              }

              if (block.type === 'link' && block.href) {
                const isExternal = /^https?:\/\//i.test(block.href);
                if (isExternal) {
                  return (
                    <p key={index}>
                      <a
                        href={block.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0A5424] underline decoration-[#0A5424]/40 underline-offset-4 hover:text-[#EA580C]"
                      >
                        {block.label || block.href}
                      </a>
                    </p>
                  );
                }
                return (
                  <p key={index}>
                    <Link
                      to={block.href}
                      className="font-semibold text-[#0A5424] underline decoration-[#0A5424]/40 underline-offset-4 hover:text-[#EA580C]"
                    >
                      {block.label || block.href}
                    </Link>
                  </p>
                );
              }

              return null;
            })}
          </section>
        );
      })}

      {/* Conclusion */}
      {article.conclusion && (
        <section className="space-y-3 border-t border-[#0A5424]/12 pt-6">
          <h2
            id="conclusion"
            className="scroll-mt-28 font-display text-2xl font-extrabold tracking-tight text-[#062E14]"
          >
            Conclusion
          </h2>
          <p className="text-[#24382C]">{article.conclusion}</p>
        </section>
      )}

      {/* Contextual Internal Service Links */}
      {Array.isArray(article.internalLinks) && article.internalLinks.length > 0 && (
        <div className="rounded-xl border border-[#0A5424]/15 bg-white p-5">
          <p className="text-xs font-bold tracking-[0.14em] text-[#0A5424] uppercase">
            Helpful Resources on Sunmarg India
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {article.internalLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-flex items-center rounded-full border border-[#0A5424]/20 bg-[#FAF9F5] px-4 py-1.5 text-xs font-semibold text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* FAQs */}
      {Array.isArray(article.faqs) && article.faqs.length > 0 && (
        <section className="space-y-4 border-t border-[#0A5424]/12 pt-6">
          <h2
            id="frequently-asked-questions"
            className="scroll-mt-28 font-display text-2xl font-extrabold tracking-tight text-[#062E14]"
          >
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#0A5424]/12 rounded-xl border border-[#0A5424]/12 bg-white">
            {article.faqs.map((faq, idx) => (
              <div key={idx} className="p-5">
                <h3 className="font-display text-base font-bold text-[#062E14] sm:text-[17px]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D5245] sm:text-[15px]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* External Authoritative References */}
      {Array.isArray(article.references) && article.references.length > 0 && (
        <div className="border-t border-[#0A5424]/12 pt-5 text-xs text-[#4A6254]">
          <p className="font-bold tracking-wide text-[#062E14] uppercase">References & Further Reading</p>
          <ul className="mt-2 space-y-1.5">
            {article.references.map((ref) => (
              <li key={ref.url}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0A5424] underline-offset-2 hover:underline"
                >
                  {ref.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

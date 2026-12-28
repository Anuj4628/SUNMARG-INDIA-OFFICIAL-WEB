import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { formatBlogDate } from '@/data/blog/blogData';

export function BlogCard({ article }) {
  const displayDate = formatBlogDate(article.modifiedDate || article.publishedDate);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#0A5424]/12 bg-white shadow-[0_6px_24px_-10px_rgba(6,46,20,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/30 hover:shadow-[0_18px_38px_-12px_rgba(6,46,20,0.14)]">
      {/* 16:9 Cover Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#E6F1EA]">
        {article.featuredImage?.src ? (
          <img
            src={article.featuredImage.src}
            alt={article.featuredImage.alt || article.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-bold tracking-wider text-[#0A5424]/50 uppercase">
            SUNMARG INDIA
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#E6F1EA] px-3 py-1 text-[11px] font-bold tracking-wide text-[#0A5424]">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A6254]">
            <Clock className="h-3.5 w-3.5 text-[#0A5424]/75" aria-hidden="true" />
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h2 className="mt-4 font-display text-lg font-extrabold leading-snug tracking-tight text-[#062E14] transition-colors duration-200 group-hover:text-[#0A5424] sm:text-[19px]">
          <Link
            to={`/blog/${article.slug}`}
            className="after:absolute after:inset-0 focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#0A5424] focus-visible:after:ring-inset"
          >
            {article.title}
          </Link>
        </h2>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#3D5245]">{article.excerpt}</p>

        <div className="mt-5 flex items-center justify-between border-t border-[#0A5424]/10 pt-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#4A6254]">
            <Calendar className="h-3.5 w-3.5 text-[#0A5424]/75" aria-hidden="true" />
            {displayDate}
          </span>
          <span className="inline-flex items-center gap-1.5 font-bold text-[#0A5424] transition-transform duration-200 group-hover:translate-x-0.5">
            Read Article
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

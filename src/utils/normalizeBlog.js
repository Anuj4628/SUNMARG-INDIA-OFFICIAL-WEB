function toHeadingId(text = '', fallback = 'section') {
  const clean = String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return clean || fallback;
}

/**
 * Normalizes a blog record from either static blogData.js (camelCase)
 * or the PHP/SQLite CMS API (snake_case + nested content) into the shape
 * expected by BlogPage, BlogCard, BlogDetailPage, and BlogContentRenderer.
 */
export function normalizePublicBlog(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const content = raw.content && typeof raw.content === 'object' ? raw.content : {};
  const rawSections = Array.isArray(raw.sections)
    ? raw.sections
    : Array.isArray(content.sections)
      ? content.sections
      : [];

  const sections = rawSections.map((sec, idx) => ({
    ...sec,
    id: sec.id || toHeadingId(sec.heading, `section-${idx + 1}`),
    blocks: (sec.blocks || []).map((b) =>
      b.type === 'link' && !b.href && b.url ? { ...b, href: b.url } : b,
    ),
  }));

  const conclusion = raw.conclusion ?? content.conclusion ?? '';
  const faqs = Array.isArray(raw.faqs)
    ? raw.faqs
    : Array.isArray(content.faqs)
      ? content.faqs
      : [];

  const toc = Array.isArray(raw.toc) && raw.toc.length > 0
    ? raw.toc.map((item) => ({
        ...item,
        text: item.text || item.title || '',
        level: item.level || 2,
      }))
    : [
        ...sections
          .filter((s) => s.heading)
          .map((s) => ({ id: s.id, text: s.heading, level: 2 })),
        ...(conclusion ? [{ id: 'conclusion', text: 'Conclusion', level: 2 }] : []),
        ...(faqs.length > 0
          ? [{ id: 'frequently-asked-questions', text: 'Frequently Asked Questions', level: 2 }]
          : []),
      ];

  const featuredSrc =
    (typeof raw.featuredImage === 'object' ? raw.featuredImage?.src : '') ||
    raw.featured_image ||
    '';
  const featuredAlt =
    (typeof raw.featuredImage === 'object' ? raw.featuredImage?.alt : '') ||
    raw.featured_image_alt ||
    raw.title ||
    'Sunmarg India Blog';

  const authorObj =
    raw.author && typeof raw.author === 'object'
      ? raw.author
      : {
          name: raw.author || 'Sunmarg India Editorial Team',
          role: 'Digital & Business Solutions Team',
        };

  const publishedDate = raw.publishedDate || (raw.published_at ? String(raw.published_at).slice(0, 10) : new Date().toISOString().slice(0, 10));
  const modifiedDate = raw.modifiedDate || (raw.updated_at ? String(raw.updated_at).slice(0, 10) : publishedDate);

  return {
    ...raw,
    featuredImage: {
      src: featuredSrc,
      alt: featuredAlt,
    },
    author: authorObj,
    publishedDate,
    modifiedDate,
    readingTimeMinutes: Number(raw.readingTimeMinutes || raw.reading_time || 5),
    seoTitle: raw.seoTitle || raw.seo_title || raw.title,
    seoDescription: raw.seoDescription || raw.seo_description || raw.excerpt || '',
    primaryKeyword: raw.primaryKeyword || raw.focus_keyword || '',
    intro: raw.intro ?? content.intro ?? '',
    sections,
    conclusion,
    faqs,
    internalLinks: Array.isArray(raw.internalLinks)
      ? raw.internalLinks
      : Array.isArray(content.internalLinks)
        ? content.internalLinks
        : [],
    references: Array.isArray(raw.references)
      ? raw.references
      : Array.isArray(content.references)
        ? content.references
        : [],
    relatedSlugs: Array.isArray(raw.relatedSlugs)
      ? raw.relatedSlugs
      : Array.isArray(content.relatedSlugs)
        ? content.relatedSlugs
        : [],
    toc,
  };
}

import { websiteDevelopmentArticles } from './articles/websiteDevelopmentArticles';
import { seoArticles } from './articles/seoArticles';
import { domainHostingArticles } from './articles/domainHostingArticles';
import { emailWorkspaceArticles } from './articles/emailWorkspaceArticles';
import { isoSocialAdsArticles } from './articles/isoSocialAdsArticles';
import { growthSecurityArticles } from './articles/growthSecurityArticles';
import { maharashtraLocationArticles } from './articles/maharashtraLocationArticles';

export function slugifyHeading(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function calculateReadingTimeMinutes(article) {
  const parts = [article.intro || '', article.conclusion || ''];

  (article.sections || []).forEach((section) => {
    parts.push(section.heading || '');
    (section.blocks || []).forEach((block) => {
      if (block.text) parts.push(block.text);
      if (block.title) parts.push(block.title);
      if (Array.isArray(block.items)) parts.push(block.items.join(' '));
      if (Array.isArray(block.rows)) {
        block.rows.forEach((row) => parts.push(row.join(' ')));
      }
    });
  });

  (article.faqs || []).forEach((faq) => {
    parts.push(faq.question || '', faq.answer || '');
  });

  const wordCount = parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(wordCount / 180));
}

export function extractTableOfContents(article) {
  const items = [];
  (article.sections || []).forEach((section) => {
    if (section.heading) {
      items.push({
        id: slugifyHeading(section.heading),
        text: section.heading,
        level: 2,
      });
    }
    (section.blocks || []).forEach((block) => {
      if (block.type === 'subheading' && block.text) {
        items.push({
          id: slugifyHeading(block.text),
          text: block.text,
          level: 3,
        });
      }
    });
  });

  if (article.conclusion) {
    items.push({ id: 'conclusion', text: 'Conclusion', level: 2 });
  }
  if (Array.isArray(article.faqs) && article.faqs.length > 0) {
    items.push({ id: 'frequently-asked-questions', text: 'Frequently Asked Questions', level: 2 });
  }

  return items;
}

const rawArticles = [
  ...websiteDevelopmentArticles,
  ...seoArticles,
  ...domainHostingArticles,
  ...emailWorkspaceArticles,
  ...isoSocialAdsArticles,
  ...growthSecurityArticles,
  ...maharashtraLocationArticles,
];

export const blogArticles = rawArticles.map((article) => ({
  ...article,
  readingTimeMinutes: calculateReadingTimeMinutes(article),
  toc: extractTableOfContents(article),
}));

export const blogData = blogArticles;

export const featuredBlogArticle =
  blogArticles.find((article) => article.featured) || blogArticles[0];

export function getArticleBySlug(slug) {
  return blogArticles.find((article) => article.slug === slug) || null;
}

export function getRelatedArticles(article, limit = 3) {
  if (!article) return [];

  const explicit = (article.relatedSlugs || [])
    .map((slug) => getArticleBySlug(slug))
    .filter((item) => item && item.slug !== article.slug);

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const sameCategory = blogArticles.filter(
    (item) =>
      item.slug !== article.slug &&
      item.category === article.category &&
      !explicit.some((e) => e.slug === item.slug)
  );

  const fallback = blogArticles.filter(
    (item) =>
      item.slug !== article.slug &&
      !explicit.some((e) => e.slug === item.slug) &&
      !sameCategory.some((c) => c.slug === item.slug)
  );

  return [...explicit, ...sameCategory, ...fallback].slice(0, limit);
}

export function getAdjacentArticles(slug) {
  const index = blogArticles.findIndex((article) => article.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? blogArticles[index - 1] : null,
    next: index < blogArticles.length - 1 ? blogArticles[index + 1] : null,
  };
}

export function formatBlogDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

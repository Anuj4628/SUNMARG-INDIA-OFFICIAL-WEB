import { siteConfig } from '@/config/site.config';

/**
 * JSON-LD Structured Data Schema Builders.
 * Supports: WebSite, Organization, LocalBusiness, Service, BreadcrumbList, FAQPage, Article.
 */
export const buildWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
});

export const buildOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
});

export const buildLocalBusinessSchema = (businessDetails = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.name,
  url: siteConfig.url,
  ...businessDetails,
});

export const buildServiceSchema = (service = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  provider: { '@type': 'Organization', name: siteConfig.name },
  ...service,
});

export const buildBreadcrumbSchema = (items = []) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const buildFaqSchema = (faqs = []) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const buildArticleSchema = (article = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  publisher: { '@type': 'Organization', name: siteConfig.name },
  ...article,
});

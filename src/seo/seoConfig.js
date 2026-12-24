import { siteConfig } from '@/config/site.config';
import { env } from '@/config/env';

/**
 * Central Technical & On-Page SEO Configuration.
 */
export const seoConfig = {
  siteName: siteConfig.name,
  siteUrl: siteConfig.url,
  defaultLocale: siteConfig.defaultLocale,
  robotsDefault: 'index, follow',
  integrations: {
    gscVerificationToken: env.gscVerificationToken,
    ga4MeasurementId: env.ga4MeasurementId,
    gtmContainerId: env.gtmContainerId,
    gbpProfileId: env.gbpProfileId,
  },
  buildCanonicalUrl: (path = '/') => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${siteConfig.url}${cleanPath === '/' ? '' : cleanPath}`;
  },
};

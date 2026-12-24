import { Helmet } from 'react-helmet-async';
import { seoConfig } from '@/seo/seoConfig';

/**
 * Dedicated SEO Head Component (separated from UI components).
 * Renders dynamic title, meta description, canonical URL, Open Graph,
 * Twitter cards, robots directives, and JSON-LD structured data.
 */
export function SeoHead({
  title,
  description,
  path = '/',
  robots = seoConfig.robotsDefault,
  ogType = 'website',
  ogImage = '',
  schemas = [],
}) {
  const canonicalUrl = path ? seoConfig.buildCanonicalUrl(path) : '';

  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {robots && <meta name="robots" content={robots} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {seoConfig.integrations.gscVerificationToken && (
        <meta
          name="google-site-verification"
          content={seoConfig.integrations.gscVerificationToken}
        />
      )}

      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

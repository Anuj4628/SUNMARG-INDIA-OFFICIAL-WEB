import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://sunmargindia.com').replace(/\/$/, '');

export const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  { path: '/certification', changefreq: 'monthly', priority: '0.8' },
  { path: '/portfolio', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', changefreq: 'weekly', priority: '0.9' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  // 9 Services
  { path: '/services/domain-registration', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/web-hosting', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/email-hosting', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/iso-certification', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/website-development', changefreq: 'monthly', priority: '0.9' },
  { path: '/services/seo-services', changefreq: 'monthly', priority: '0.9' },
  { path: '/services/social-media-marketing', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/google-workspace', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/google-ads', changefreq: 'monthly', priority: '0.8' },
  // 5 Certifications
  { path: '/certification/iso-certification', changefreq: 'monthly', priority: '0.7' },
  { path: '/certification/ce-certification', changefreq: 'monthly', priority: '0.7' },
  { path: '/certification/gst-registration', changefreq: 'monthly', priority: '0.7' },
  { path: '/certification/msme-registration', changefreq: 'monthly', priority: '0.7' },
  { path: '/certification/other-certifications', changefreq: 'monthly', priority: '0.7' },
  // 12 Maharashtra Location Pages
  { path: '/website-development-south-mumbai', changefreq: 'monthly', priority: '0.8' },
  { path: '/digital-marketing-services-mumbai', changefreq: 'monthly', priority: '0.8' },
  { path: '/seo-services-mumbai', changefreq: 'monthly', priority: '0.8' },
  { path: '/website-development-thane', changefreq: 'monthly', priority: '0.8' },
  { path: '/seo-services-thane', changefreq: 'monthly', priority: '0.8' },
  { path: '/website-development-pune', changefreq: 'monthly', priority: '0.8' },
  { path: '/seo-services-pune', changefreq: 'monthly', priority: '0.8' },
  { path: '/website-development-navi-mumbai', changefreq: 'monthly', priority: '0.8' },
  { path: '/seo-services-navi-mumbai', changefreq: 'monthly', priority: '0.8' },
  { path: '/website-development-vasai-virar', changefreq: 'monthly', priority: '0.8' },
  { path: '/seo-services-vasai-virar', changefreq: 'monthly', priority: '0.8' },
  { path: '/digital-marketing-services-maharashtra', changefreq: 'monthly', priority: '0.8' },
];

const STATIC_PORTFOLIO_SLUGS = [
  'skytech',
  'quotation-software',
  'industrial-valve',
  'sr-finco',
  'prayag-steel',
  'apollo-forge',
  'vedantara-metal',
  'goga-stainless',
  'rudhira-metal',
  'suraj-pipe-fitting',
  'raymond-ispat',
];

const STATIC_BLOG_SLUGS = [
  { slug: 'website-development-cost-india', lastmod: '2026-12-20' },
  { slug: 'how-to-create-business-website', lastmod: '2026-12-18' },
  { slug: 'website-not-getting-customers', lastmod: '2026-12-16' },
  { slug: 'seo-services-cost-india', lastmod: '2026-12-19' },
  { slug: 'how-to-rank-website-on-google', lastmod: '2026-12-18' },
  { slug: 'website-not-showing-on-google', lastmod: '2026-12-17' },
  { slug: 'local-seo-india', lastmod: '2026-12-19' },
  { slug: 'how-to-choose-domain-name', lastmod: '2026-12-16' },
  { slug: 'what-is-web-hosting', lastmod: '2026-12-17' },
  { slug: 'domain-vs-web-hosting', lastmod: '2026-12-16' },
  { slug: 'professional-business-email-setup', lastmod: '2026-12-18' },
  { slug: 'google-workspace-india', lastmod: '2026-12-20' },
  { slug: 'iso-9001-certification-india', lastmod: '2026-12-20' },
  { slug: 'what-is-iso-certification', lastmod: '2026-12-19' },
  { slug: 'social-media-marketing-cost-india', lastmod: '2026-12-20' },
  { slug: 'google-ads-cost-india', lastmod: '2026-12-21' },
  { slug: 'seo-vs-google-ads', lastmod: '2026-12-21' },
  { slug: 'google-business-profile-setup', lastmod: '2026-12-22' },
  { slug: 'generate-business-leads-online', lastmod: '2026-12-22' },
  { slug: 'website-security-checklist', lastmod: '2026-12-23' },
  { slug: 'choose-website-development-company-mumbai', lastmod: '2026-12-26' },
  { slug: 'seo-services-pune-google-visibility', lastmod: '2026-12-26' },
  { slug: 'digital-marketing-small-businesses-thane', lastmod: '2026-12-26' },
  { slug: 'website-development-seo-navi-mumbai', lastmod: '2026-12-26' },
  { slug: 'online-presence-south-mumbai-vasai-virar', lastmod: '2026-12-26' },
];

function run() {
  const portfolioRoutes = STATIC_PORTFOLIO_SLUGS.map((slug) => ({
    path: `/portfolio/${slug}`,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const blogRoutes = STATIC_BLOG_SLUGS.map((b) => ({
    path: `/blog/${b.slug}`,
    lastmod: b.lastmod,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const allUrls = [...STATIC_ROUTES, ...portfolioRoutes, ...blogRoutes];

  const xmlEntries = allUrls
    .map(
      (u) => `  <url>
    <loc>${SITE_URL}${u.path}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries}\n</urlset>\n`;

  fs.writeFileSync(path.resolve('public/sitemap.xml'), xml, 'utf8');
  console.log(`[sync-sitemap] Generated static public/sitemap.xml (${allUrls.length} URLs).`);
}

run();

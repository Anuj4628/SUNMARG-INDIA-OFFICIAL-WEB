import seoHero from '@/assets/images/services/seo-services/seo-services-hero.webp';
import slide3Img from '@/assets/images/hero/slide-3.webp';
import engineeringImg from '@/assets/images/industries/engineering.webp';
import manufacturingImg from '@/assets/images/industries/manufacturing.webp';

export const seoArticles = [
  {
    id: 'art-05',
    slug: 'seo-services-cost-india',
    featured: false,
    category: 'SEO & Organic Growth',
    title: 'SEO Services Cost in India: Pricing, Deliverables and Benefits',
    seoTitle: 'SEO Services Cost in India: Pricing & Deliverables Guide | SUNMARG INDIA',
    seoDescription:
      'Learn what SEO services cost in India, what monthly retainers actually include, how to spot unrealistic promises, and how to evaluate ROI for your business.',
    primaryKeyword: 'SEO services cost in India',
    secondaryKeywords: [
      'monthly SEO pricing India',
      'SEO agency packages Mumbai',
      'SEO deliverables checklist',
    ],
    searchIntent: 'Commercial investigation',
    tags: ['SEO Pricing', 'Digital Marketing', 'Organic Growth', 'India'],
    publishedDate: '2026-11-29',
    modifiedDate: '2026-12-19',
    author: {
      name: 'Sunmarg India Editorial Team',
      role: 'Digital & Technical SEO Desk',
    },
    featuredImage: {
      src: seoHero,
      alt: 'SEO analytics dashboard displaying organic search performance metrics',
    },
    excerpt:
      'A practical guide to monthly SEO pricing in India, what legitimate agencies actually deliver each month, and how to avoid low-cost spam packages that harm your domain.',
    intro:
      'Search Engine Optimisation pricing in India varies widely—from suspiciously cheap ₹3,000/month packages to comprehensive retainers for competitive national or B2B industries. Because SEO takes consistent engineering, content, and authority work over months, understanding what you are paying for is essential before hiring an agency.',
    sections: [
      {
        heading: 'Typical Monthly SEO Pricing Ranges in India',
        blocks: [
          {
            type: 'table',
            headers: ['SEO Tier', 'Suitable For', 'Typical Monthly Range (INR)'],
            rows: [
              ['Local / Single-City SEO', 'Clinics, local service providers, Mumbai/city-focused businesses', '₹10,000 – ₹22,000 / month'],
              ['Growth / B2B & Multi-Service SEO', 'Manufacturers, consultants, SaaS, regional brands', '₹20,000 – ₹45,000 / month'],
              ['Competitive / E-Commerce SEO', 'Large catalogues, pan-India competitive keywords', '₹45,000 – ₹1,00,000+ / month'],
            ],
          },
        ],
      },
      {
        heading: 'What Legitimate SEO Deliverables Should Include',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Technical audit: crawlability, indexing, canonical tags, Core Web Vitals, broken link fixes',
              'Keyword and search-intent mapping across your core service and product pages',
              'On-page optimisation: titles, meta descriptions, headings, internal linking, schema markup',
              'Helpful content creation: service page improvements and original informational articles',
              'Local SEO & Google Business Profile alignment (where location-relevant)',
              'Transparent monthly reporting via Google Search Console and GA4',
            ],
          },
        ],
      },
      {
        heading: 'Red Flags to Avoid When Comparing SEO Quotes',
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Beware of Guaranteed #1 Ranking Promises',
            text: 'No agency controls Google’s ranking algorithms. Promises of "guaranteed first-page rankings in 15 days" or "500 backlinks for ₹4,000" usually rely on automated spam links that can damage your site’s long-term credibility.',
          },
        ],
      },
    ],
    conclusion:
      'Good SEO is a steady compounding investment in your website’s structure, content quality, and relevance. Choose an agency that explains its deliverables clearly, reports using real Search Console data, and aligns SEO with your business enquiries.',
    faqs: [
      {
        question: 'How long does SEO take to show meaningful results?',
        answer:
          'Technical fixes and local profile improvements can show movement within a few weeks, while competitive organic keyword growth typically takes 3 to 6 months or more depending on competition and site history.',
      },
      {
        question: 'Is SEO a one-time task or an ongoing service?',
        answer:
          'Foundational technical SEO can be set up once, but search competition, content expansion, and algorithm updates make ongoing optimisation valuable for sustained growth.',
      },
    ],
    internalLinks: [
      { label: 'SEO Services', path: '/services/seo-services' },
      { label: 'Website Development Services', path: '/services/website-development' },
    ],
    references: [
      { label: 'Google Search Central — Do You Need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    ],
    relatedSlugs: [
      'how-to-rank-website-on-google',
      'seo-vs-google-ads',
      'local-seo-india',
    ],
  },
  {
    id: 'art-06',
    slug: 'how-to-rank-website-on-google',
    featured: false,
    category: 'SEO & Organic Growth',
    title: 'How to Rank Your Business Website on Google',
    seoTitle: 'How to Rank Your Business Website on Google | SUNMARG INDIA',
    seoDescription:
      'Learn the practical fundamentals of ranking a business website on Google: search intent, technical health, on-page structure, helpful content, and local authority.',
    primaryKeyword: 'how to rank website on Google',
    secondaryKeywords: [
      'improve Google ranking India',
      'on-page SEO best practices',
      'technical SEO checklist',
    ],
    searchIntent: 'Informational / How-to',
    tags: ['Google Ranking', 'SEO Basics', 'On-Page SEO', 'Search Visibility'],
    publishedDate: '2026-12-01',
    modifiedDate: '2026-12-18',
    author: {
      name: 'Sunmarg India Editorial Team',
      role: 'Digital & Technical SEO Desk',
    },
    featuredImage: {
      src: slide3Img,
      alt: 'Digital growth and search visibility strategy presentation',
    },
    excerpt:
      'A clear, no-hype roadmap covering the technical, content, and authority fundamentals that help Indian business websites earn stronger visibility on Google Search.',
    intro:
      'Ranking on Google is not about secret tricks—it is about making your website easy for search engines to crawl and genuinely useful for the person searching. When your pages answer customer questions better and faster than competing sites, search visibility follows naturally over time.',
    sections: [
      {
        heading: '1. Start With Real Customer Search Intent',
        blocks: [
          {
            type: 'paragraph',
            text: 'Map each core service or product to a dedicated page. For example, a manufacturer should not lump five distinct product lines onto one generic page—separate pages let Google match each query to the most relevant result.',
          },
        ],
      },
      {
        heading: '2. Nail Technical Crawlability and Page Experience',
        blocks: [
          {
            type: 'list',
            items: [
              'Ensure important pages are not blocked by robots.txt or accidental noindex tags.',
              'Submit an accurate XML sitemap in Google Search Console.',
              'Use clean, descriptive URLs and consistent canonical tags.',
              'Optimise mobile speed and Core Web Vitals (LCP, CLS, INP).',
            ],
          },
        ],
      },
      {
        heading: '3. Structure Every Page With Clear On-Page SEO',
        blocks: [
          {
            type: 'paragraph',
            text: 'Write a unique, compelling title tag and meta description for every page. Use one clear H1 heading, logical H2/H3 subheadings, descriptive alt text for images, and natural internal links connecting related services and guides.',
          },
        ],
      },
      {
        heading: '4. Build Genuine Authority and Local Signals',
        blocks: [
          {
            type: 'paragraph',
            text: 'Keep your business Name, Address, and Phone (NAP) consistent across your website, Google Business Profile, and reputable industry directories. Publish original, helpful articles that demonstrate real domain expertise.',
          },
        ],
      },
    ],
    conclusion:
      'Consistent technical hygiene, dedicated service pages, helpful content, and authentic local signals form the most reliable path to stronger Google rankings.',
    faqs: [
      {
        question: 'Do meta keywords still help Google rankings?',
        answer:
          'No. Google has not used the meta keywords tag for ranking for many years. Focus instead on clear page titles, helpful headings, and comprehensive on-page content.',
      },
      {
        question: 'How often should I update my website for SEO?',
        answer:
          'Keep core service information accurate whenever offerings change, and publish genuinely helpful guides or case updates regularly rather than posting thin filler text.',
      },
    ],
    internalLinks: [
      { label: 'SEO Services', path: '/services/seo-services' },
      { label: 'Google Business Profile Setup', path: '/blog/google-business-profile-setup' },
    ],
    references: [
      { label: 'Google Search Essentials', url: 'https://developers.google.com/search/docs/essentials' },
    ],
    relatedSlugs: [
      'website-not-showing-on-google',
      'local-seo-india',
      'seo-services-cost-india',
    ],
  },
  {
    id: 'art-07',
    slug: 'website-not-showing-on-google',
    featured: false,
    category: 'SEO & Organic Growth',
    title: 'Why Is My Website Not Showing on Google? Causes and Fixes',
    seoTitle: 'Why Is My Website Not Showing on Google? Causes & Fixes | SUNMARG INDIA',
    seoDescription:
      'Diagnose why your website is missing from Google Search—indexing delays, noindex tags, robots.txt blocks, canonical errors, and JavaScript rendering issues explained.',
    primaryKeyword: 'why is my website not showing on Google',
    secondaryKeywords: [
      'website not indexed by Google',
      'site not appearing in Google search',
    ],
    searchIntent: 'Troubleshooting / Informational',
    tags: ['Indexing', 'Search Console', 'Technical SEO', 'Troubleshooting'],
    publishedDate: '2026-12-03',
    modifiedDate: '2026-12-17',
    author: {
      name: 'Sunmarg India Editorial Team',
      role: 'Digital & Technical SEO Desk',
    },
    featuredImage: {
      src: engineeringImg,
      alt: 'Technical engineer diagnosing website indexing and search crawlability',
    },
    excerpt:
      'If searching your brand name or domain on Google shows nothing, use this practical diagnostic checklist to find and fix indexing, robots.txt, and rendering blocks.',
    intro:
      'Seeing zero results when you search for your own new website can be alarming. First, check whether Google has indexed your pages at all by typing site:yourdomain.com into Google Search. If nothing appears—or only one page shows up—one of these technical causes is usually responsible.',
    sections: [
      {
        heading: '1. The Site Is Too New or Has Not Been Submitted',
        blocks: [
          {
            type: 'paragraph',
            text: 'Google discovers new domains through links and sitemaps. If your site launched recently with no inbound links and no sitemap submitted in Google Search Console, crawling can take days or weeks.',
          },
        ],
      },
      {
        heading: '2. Accidental noindex Tag or robots.txt Block',
        blocks: [
          {
            type: 'paragraph',
            text: 'Developers often block search engines on staging sites and occasionally forget to remove the block at launch. Inspect your page source for <meta name="robots" content="noindex"> and check your /robots.txt file for Disallow: /.',
          },
        ],
      },
      {
        heading: '3. Client-Side JavaScript Rendering Issues',
        blocks: [
          {
            type: 'paragraph',
            text: 'Single-page applications that rely purely on client-side rendering without proper metadata, crawlable links, or prerendering can make it harder for crawlers to discover deep routes.',
          },
        ],
      },
      {
        heading: '4. Step-by-Step Fix Checklist',
        blocks: [
          {
            type: 'orderedList',
            items: [
              'Verify your domain in Google Search Console.',
              'Use the URL Inspection tool on your homepage and key service URLs.',
              'Confirm robots.txt allows crawling and there is no noindex directive.',
              'Submit your XML sitemap (/sitemap.xml) and request indexing for priority pages.',
            ],
          },
        ],
      },
    ],
    conclusion:
      'Most "missing from Google" issues come down to unsubmitted sitemaps, staging blocks left in place, or poor internal linking. A quick Search Console inspection pinpoints the exact cause within minutes.',
    faqs: [
      {
        question: 'How long does Google take to index a new website?',
        answer:
          'After verifying Search Console and submitting a clean sitemap, initial indexing often begins within a few days to two weeks, though full crawling depends on site quality and crawl budget.',
      },
      {
        question: 'My website is indexed, so why is it not on page 1?',
        answer:
          'Indexing means Google knows your page exists; ranking requires relevance, strong content, technical health, and authority compared to competing pages.',
      },
    ],
    internalLinks: [
      { label: 'SEO Services', path: '/services/seo-services' },
      { label: 'How to Rank Your Website on Google', path: '/blog/how-to-rank-website-on-google' },
    ],
    references: [
      { label: 'Google Search Console URL Inspection Tool', url: 'https://support.google.com/webmasters/answer/9012289' },
    ],
    relatedSlugs: [
      'how-to-rank-website-on-google',
      'seo-services-pune-google-visibility',
      'seo-services-cost-india',
    ],
  },
  {
    id: 'art-08',
    slug: 'local-seo-india',
    featured: false,
    category: 'SEO & Organic Growth',
    title: 'Local SEO in India: How to Get More Customers from Google Search',
    seoTitle: 'Local SEO in India: Get More Local Customers from Google | SUNMARG INDIA',
    seoDescription:
      'Master local SEO in India—optimise your Google Business Profile, NAP consistency, local service pages, and customer reviews to attract nearby buyers.',
    primaryKeyword: 'local SEO India',
    secondaryKeywords: [
      'local SEO Mumbai',
      'Google Maps ranking India',
      'near me search optimisation',
    ],
    searchIntent: 'Informational / Commercial',
    tags: ['Local SEO', 'Google Maps', 'Mumbai Business', 'Lead Generation'],
    publishedDate: '2026-12-05',
    modifiedDate: '2026-12-19',
    author: {
      name: 'Sunmarg India Editorial Team',
      role: 'Digital & Technical SEO Desk',
    },
    featuredImage: {
      src: manufacturingImg,
      alt: 'Indian manufacturing facility serving regional and local B2B buyers',
    },
    excerpt:
      'How Indian businesses in cities like Mumbai, Pune, Delhi, and Bengaluru can capture high-intent local searches and Google Maps enquiries.',
    intro:
      'When someone searches for a service provider, clinic, or supplier near their city or industrial hub, Google displays a local Map Pack alongside organic website results. Local SEO helps your business appear accurately in both places when nearby buyers are ready to call or visit.',
    sections: [
      {
        heading: '1. Complete and Verify Your Google Business Profile',
        blocks: [
          {
            type: 'paragraph',
            text: 'Your Google Business Profile (GBP) is the cornerstone of local visibility. Choose the most accurate primary category, add your real office address, working phone number, business hours, and genuine photos of your office or products.',
          },
        ],
      },
      {
        heading: '2. Maintain Strict NAP Consistency',
        blocks: [
          {
            type: 'paragraph',
            text: 'Your Business Name, Address, and Phone number (NAP) should match cleanly across your website footer, contact page, Google Business Profile, and Indian business directories. Avoid conflicting old numbers or abbreviated addresses.',
          },
        ],
      },
      {
        heading: '3. Build Location-Relevant Content Without Keyword Stuffing',
        blocks: [
          {
            type: 'list',
            items: [
              'Mention the cities and regions you genuinely serve naturally on your service and contact pages.',
              'Embed LocalBusiness JSON-LD structured data only with verified address and contact details.',
              'Encourage satisfied clients to leave honest, specific Google reviews and reply to them professionally.',
            ],
          },
        ],
      },
    ],
    conclusion:
      'Local SEO rewards accuracy, consistency, and genuine customer trust. Combining a well-maintained Google Business Profile with clear local signals on your website drives high-intent calls and directions.',
    faqs: [
      {
        question: 'Can a B2B manufacturer benefit from local SEO?',
        answer:
          'Yes. Procurement teams frequently search by industrial area or city (such as South Mumbai, Chakan, or Peenya) to find reliable local suppliers and fabricators.',
      },
      {
        question: 'Should I create 50 fake city pages for every town in India?',
        answer:
          'No. Thin doorway pages with swapped city names violate search spam policies. Focus on locations where you genuinely operate or deliver.',
      },
    ],
    internalLinks: [
      { label: 'SEO Services', path: '/services/seo-services' },
      { label: 'Google Business Profile Setup Guide', path: '/blog/google-business-profile-setup' },
    ],
    references: [
      { label: 'Google — Improve Your Local Ranking', url: 'https://support.google.com/business/answer/7091' },
    ],
    relatedSlugs: [
      'google-business-profile-setup',
      'how-to-rank-website-on-google',
      'generate-business-leads-online',
    ],
  },
];

import slide1Lg from '@/assets/images/hero/slide-1.webp';
import slide1Sm from '@/assets/images/hero/slide-1-sm.webp';
import slide2Lg from '@/assets/images/hero/slide-2.webp';
import slide2Sm from '@/assets/images/hero/slide-2-sm.webp';
import slide3Lg from '@/assets/images/hero/slide-3.webp';
import slide3Sm from '@/assets/images/hero/slide-3-sm.webp';
import slide4Lg from '@/assets/images/hero/slide-4.webp';
import slide4Sm from '@/assets/images/hero/slide-4-sm.webp';
import { ROUTE_PATHS } from '@/routes/routePaths';

export const HERO_AUTOPLAY_MS = 5500;

export const heroSlidesData = [
  {
    id: 'website-development',
    indexLabel: '01',
    shortLabel: 'WEBSITES',
    eyebrow: '01 — WEBSITE DEVELOPMENT',
    title: 'Websites That Build Your Business.',
    headline: {
      main: 'WEBSITES THAT',
      highlight: 'BUILD YOUR BUSINESS.',
    },
    description:
      'Custom corporate websites, product catalogues and responsive digital platforms engineered to establish trust and convert visitors into valuable enquiries.',
    cta: {
      label: 'EXPLORE WEBSITES',
      to: '/services/website-development',
    },
    image: {
      lg: slide1Lg,
      sm: slide1Sm,
      width: 1280,
      height: 720,
      alt: 'Modern sunlit creative studio workspace featuring a large desktop monitor displaying a clean corporate website layout',
    },
  },
  {
    id: 'digital-foundation',
    indexLabel: '02',
    shortLabel: 'FOUNDATION',
    eyebrow: '02 — DIGITAL FOUNDATION',
    title: 'Everything Your Business Needs to Go Digital.',
    headline: {
      main: 'EVERYTHING TO',
      highlight: 'GO DIGITAL.',
    },
    highlights: [
      'Domain Registration',
      'Web Hosting',
      'Business Email',
      'Google Workspace',
    ],
    description:
      'Secure your domain name, power your website with dependable hosting and equip your team with branded business email and Google Workspace.',
    cta: {
      label: 'EXPLORE SOLUTIONS',
      to: ROUTE_PATHS.SERVICES,
    },
    image: {
      lg: slide2Lg,
      sm: slide2Sm,
      width: 1280,
      height: 720,
      alt: 'Business owner working on a sleek aluminum laptop at a sunlit modern office desk',
    },
  },
  {
    id: 'digital-growth',
    indexLabel: '03',
    shortLabel: 'GROWTH',
    eyebrow: '03 — GROWTH & VISIBILITY',
    title: 'Be Seen. Grow Your Business.',
    headline: {
      highlight: 'BE SEEN.',
      main: 'GROW YOUR BUSINESS.',
    },
    description:
      'Reach high-intent customers with strategic SEO, Social Media Marketing and targeted Google Ads built for sustained business visibility.',
    cta: {
      label: 'GROW YOUR BUSINESS',
      to: '/services/seo-services',
    },
    image: {
      lg: slide3Lg,
      sm: slide3Sm,
      width: 1280,
      height: 720,
      alt: 'Marketing strategist reviewing digital growth analytics on a widescreen monitor in a modern glass corporate office',
    },
  },
  {
    id: 'iso-certification',
    indexLabel: '04',
    shortLabel: 'CERTIFICATION',
    eyebrow: '04 — ISO CERTIFICATION & TRUST',
    title: 'Credibility That Opens Global Doors.',
    headline: {
      main: 'CREDIBILITY THAT',
      highlight: 'OPENS DOORS.',
    },
    description:
      'Strengthen corporate governance, qualify for enterprise opportunities and demonstrate verified quality standards with trusted ISO Certification guidance.',
    cta: {
      label: 'VIEW CERTIFICATIONS',
      to: ROUTE_PATHS.CERTIFICATION,
    },
    image: {
      lg: slide4Lg,
      sm: slide4Sm,
      width: 1280,
      height: 720,
      alt: 'Corporate leadership and quality consulting team reviewing ISO certification plans in a sunlit modern boardroom',
    },
  },
];

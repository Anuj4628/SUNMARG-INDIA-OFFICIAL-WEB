import { ROUTE_PATHS } from '@/routes/routePaths';

export const MAIN_NAV_LINKS = [
  { label: 'Home', path: ROUTE_PATHS.HOME },
  { label: 'About Us', path: ROUTE_PATHS.ABOUT },
  { label: 'Services', path: ROUTE_PATHS.SERVICES, dropdownKey: 'services' },
  {
    label: 'Certification',
    path: ROUTE_PATHS.CERTIFICATION,
    dropdownKey: 'certification',
  },
  { label: 'Portfolio', path: ROUTE_PATHS.PORTFOLIO },
  { label: 'Blog', path: ROUTE_PATHS.BLOG },
  { label: 'Contact Us', path: ROUTE_PATHS.CONTACT },
];

export const NAVBAR_SERVICES = [
  {
    name: 'Domain Registration',
    slug: 'domain-registration',
    path: '/services/domain-registration',
    iconKey: 'globe',
  },
  {
    name: 'Web Hosting',
    slug: 'web-hosting',
    path: '/services/web-hosting',
    iconKey: 'server',
  },
  {
    name: 'Email Hosting',
    slug: 'email-hosting',
    path: '/services/email-hosting',
    iconKey: 'mail',
  },
  {
    name: 'ISO Certification',
    slug: 'iso-certification',
    path: '/services/iso-certification',
    iconKey: 'award',
  },
  {
    name: 'Website Development',
    slug: 'website-development',
    path: '/services/website-development',
    iconKey: 'code',
  },
  {
    name: 'SEO Services',
    slug: 'seo-services',
    path: '/services/seo-services',
    iconKey: 'trending',
  },
  {
    name: 'Social Media Marketing',
    slug: 'social-media-marketing',
    path: '/services/social-media-marketing',
    iconKey: 'share',
  },
  {
    name: 'Google Workspace',
    slug: 'google-workspace',
    path: '/services/google-workspace',
    iconKey: 'cloud',
  },
  {
    name: 'Google AdWords',
    slug: 'google-ads',
    path: '/services/google-ads',
    iconKey: 'megaphone',
  },
];

export const NAVBAR_CERTIFICATIONS = [
  {
    name: 'Certification Overview',
    description: 'Explore all certification & registration services',
    path: ROUTE_PATHS.CERTIFICATION,
    iconKey: 'award',
  },
  {
    name: 'ISO Certification',
    description: 'ISO 9001, 14001, 22000, 27001, 45001, 50001 & 13485',
    path: ROUTE_PATHS.CERTIFICATION_ISO,
    iconKey: 'shield',
  },
  {
    name: 'CE Certification',
    description: 'European market conformity & CE marking guidance',
    path: ROUTE_PATHS.CERTIFICATION_CE,
    iconKey: 'badge',
  },
  {
    name: 'GST Registration',
    description: 'Business GST registration & documentation support',
    path: ROUTE_PATHS.CERTIFICATION_GST,
    iconKey: 'file',
  },
  {
    name: 'MSME / Udyam Registration',
    description: 'Online government Udyam registration for MSMEs',
    path: ROUTE_PATHS.CERTIFICATION_MSME,
    iconKey: 'building',
  },
  {
    name: 'Other Certifications',
    description: 'GMP, PED & specialized industry compliance support',
    path: ROUTE_PATHS.CERTIFICATION_OTHER,
    iconKey: 'layers',
  },
];

import { env } from './env';

/**
 * Central site configuration for SUNMARG INDIA.
 * Fill verified business details only when officially provided.
 */
export const siteConfig = {
  name: env.siteName,
  domain: 'sunmargindia.com',
  url: env.siteUrl,
  defaultLocale: 'en_IN',
  targetLocations: ['Mumbai, Maharashtra', 'South Mumbai'],
  contact: {
    email: 'info@sunmargindia.com',
    contactEmail: 'sunmargind@gmail.com',
    phone: '+91 70218 37104',
    supportPhone: '+91 93242 32130',
    whatsapp: 'https://wa.me/917021837104',
    address:
      'Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon, Mumbai, Maharashtra – 400004',
  },
  socialLinks: {
    linkedin: '',
    instagram: '',
    facebook: '',
    x: '',
  },
};

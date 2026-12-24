import contactHeroImg from '@/assets/images/contact/contact-hero.webp';
import { siteConfig } from '@/config/site.config';

const ENCODED_ADDRESS = encodeURIComponent(
  'Sunmarg India, Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon, Mumbai, Maharashtra 400004',
);

export const contactSeo = {
  title: 'Contact Sunmarg India | IT & Digital Agency in South Mumbai',
  description:
    'Get in touch with Sunmarg India in Girgaon, South Mumbai for website development, SEO, digital marketing, domain & hosting, ISO & CE certification, GST, and MSME registration.',
  path: '/contact',
};

export const contactHeroData = {
  eyebrow: 'GET IN TOUCH WITH US',
  heading: "Let's Start a Conversation",
  description:
    'Have a project in mind or looking for the right business solutions? Our team is here to understand your requirements and help you move forward with confidence.',
  trustStatement: "We're here to help you find the right solutions for your business.",
  primaryCta: { label: 'Send an Enquiry', href: '#enquiry-section' },
  secondaryCta: { label: 'Call Our Team', href: 'tel:+917021837104' },
  image: contactHeroImg,
  alt: 'Sunmarg India customer support executive assisting a client over the phone in a modern office',
};

export const contactDetails = {
  heading: "We'd Love to Hear From You",
  subtitle:
    'Reach out to us through any of the following channels. Our team will be happy to assist you.',
  address:
    'Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon, Mumbai, Maharashtra – 400004.',
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${ENCODED_ADDRESS}`,
  mapEmbedUrl: `https://maps.google.com/maps?q=${ENCODED_ADDRESS}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  phones: [
    { display: '+91 7021837104', href: 'tel:+917021837104' },
    { display: '+91 93242 32130', href: 'tel:+919324232130' },
  ],
  email: 'sunmargind@gmail.com',
  whatsapp: siteConfig.contact.whatsapp,
  /**
   * Configurable Business Hours: add verified schedule rows here when ready.
   * Example: { day: 'Monday – Saturday', time: '10:00 AM – 6:30 PM' }
   */
  businessHours: [],
};

export const enquiryServices = [
  'Website Design & Development',
  'Digital Marketing',
  'SEO Services',
  'Domain & Hosting',
  'ISO Certification',
  'CE Certification',
  'GST Registration',
  'MSME Registration',
  'Other Services',
];

export const whyConnectCards = [
  {
    title: 'Expert Professional Team',
    description:
      'Work directly with experienced web developers, SEO specialists, and compliance consultants.',
    iconKey: 'users',
  },
  {
    title: 'Customized Business Solutions',
    description:
      'Every website, marketing campaign, and registration plan is tailored to your goals.',
    iconKey: 'sliders',
  },
  {
    title: 'Reliable Support',
    description:
      'Responsive communication before, during, and after your project launch.',
    iconKey: 'headphones',
  },
  {
    title: 'Client-Focused Approach',
    description:
      'Clear timelines, honest advice, and long-term partnership mindset.',
    iconKey: 'handshake',
  },
];

export const contactCtaData = {
  heading: "Have a Project in Mind? Let's Make It Happen.",
  description:
    "Whether you need a new website, digital growth or professional certification assistance, we're ready to help your business move forward.",
};

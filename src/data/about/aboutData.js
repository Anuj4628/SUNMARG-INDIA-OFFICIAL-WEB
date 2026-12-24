import { ROUTE_PATHS } from '@/routes/routePaths';

export const aboutSeo = {
  title: 'About Sunmarg India | IT and Digital Marketing Agency in South Mumbai',
  description:
    'Sunmarg India is a leading IT and Digital Marketing Agency in South Mumbai offering website development, SEO services, domain & web hosting, and cloud solutions.',
  path: ROUTE_PATHS.ABOUT,
};

export const aboutHeroData = {
  eyebrow: 'GET TO KNOW SUNMARG INDIA',
  heading: 'Building Digital Experiences That Move Businesses Forward.',
  description:
    'We are your trusted technology partner, helping startups and established businesses build a stronger digital presence through innovative IT solutions and result-driven strategies.',
  primaryCta: { label: 'Explore Our Journey', href: '#who-we-are' },
  secondaryCta: { label: "Let's Work Together", to: ROUTE_PATHS.CONTACT },
};

export const whoWeAreData = {
  eyebrow: 'WHO WE ARE',
  heading: 'Your Partner in the Digital World.',
  locationBadge: 'PROUDLY BASED IN SOUTH MUMBAI, INDIA.',
  paragraphs: [
    'Sunmarg India is a leading IT and Digital Marketing Agency in South Mumbai, serving as a trusted technology partner for startups and enterprises.',
    'We specialize in helping businesses scale their digital presence with reliable, innovative and results-driven solutions.',
    'With years of expertise and a customer-centric approach, we deliver high-quality IT services designed to help businesses grow, connect and compete in the digital landscape.',
    'From professional website development and advanced SEO to dynamic digital marketing and secure cloud solutions, we bring technology and strategy together to create meaningful business outcomes.',
  ],
};

export const missionVisionData = {
  mission: {
    eyebrow: 'OUR MISSION',
    text: 'To empower businesses with innovative, reliable and effective digital solutions that simplify growth, strengthen online presence and create lasting value.',
  },
  vision: {
    eyebrow: 'OUR VISION',
    text: 'To become a trusted technology partner for businesses by delivering exceptional digital experiences, forward-thinking solutions and meaningful innovation.',
  },
};

export const whatWeDoData = {
  eyebrow: 'OUR EXPERTISE',
  heading: 'Everything Your Business Needs to Grow Digitally.',
  description:
    'From building your online identity to strengthening your digital visibility, we provide integrated solutions that support every stage of your business journey.',
  services: [
    {
      number: '01',
      title: 'Website Development',
      description:
        'Professional, responsive and modern websites built to represent your brand and convert visitors into customers.',
      to: '/services/website-development',
      spanClass: 'lg:col-span-7',
    },
    {
      number: '02',
      title: 'Search Engine Optimization',
      description:
        'Advanced SEO strategies designed to improve Google rankings, increase organic visibility and attract relevant traffic.',
      to: '/services/seo-services',
      spanClass: 'lg:col-span-5',
    },
    {
      number: '03',
      title: 'Digital Marketing',
      description:
        'Strategic digital campaigns that help businesses reach their target audience and grow online.',
      to: '/services/social-media-marketing',
      spanClass: 'lg:col-span-4',
    },
    {
      number: '04',
      title: 'Domain Registration & Web Hosting',
      description:
        'Reliable domain and hosting solutions to establish and maintain your online presence.',
      to: '/services/domain-registration',
      spanClass: 'lg:col-span-8',
    },
    {
      number: '05',
      title: 'Business Email & Google Workspace',
      description:
        'Professional business communication and productivity solutions.',
      to: '/services/google-workspace',
      spanClass: 'lg:col-span-6',
    },
    {
      number: '06',
      title: 'Cloud & IT Solutions',
      description:
        'Reliable technology solutions that support business operations and digital growth.',
      to: '/services/web-hosting',
      spanClass: 'lg:col-span-6',
    },
  ],
};

export const aboutWhyChooseData = {
  eyebrow: 'WHY BUSINESSES CHOOSE US',
  heading: 'More Than Services. A Technology Partnership.',
  description:
    'We combine technical expertise, creative thinking and a customer-first approach to deliver digital solutions that make a meaningful difference.',
  items: [
    {
      number: '01',
      title: 'Customer-Centric Approach',
      description:
        'Every solution begins with understanding your business goals.',
    },
    {
      number: '02',
      title: 'Quality-Driven Development',
      description:
        'We focus on performance, functionality and professional design.',
    },
    {
      number: '03',
      title: 'Advanced SEO Expertise',
      description:
        'Our SEO strategies focus on improving search visibility and attracting relevant organic traffic.',
    },
    {
      number: '04',
      title: 'Reliable Technology Solutions',
      description:
        'We provide dependable digital infrastructure and IT services.',
    },
    {
      number: '05',
      title: 'Transparent Communication',
      description:
        'We value clear communication and long-term business relationships.',
    },
    {
      number: '06',
      title: 'Growth-Focused Thinking',
      description:
        'We build solutions with your future business growth in mind.',
    },
  ],
};

export const ourApproachData = {
  eyebrow: 'HOW WE WORK',
  heading: 'From Your Vision to a Powerful Digital Reality.',
  stages: [
    {
      number: '01',
      title: 'Discover',
      description: 'Understand your business, audience and objectives.',
    },
    {
      number: '02',
      title: 'Strategize',
      description: 'Plan the right technology, design and digital strategy.',
    },
    {
      number: '03',
      title: 'Design',
      description: 'Create engaging and user-focused digital experiences.',
    },
    {
      number: '04',
      title: 'Develop',
      description:
        'Build responsive, reliable and performance-focused solutions.',
    },
    {
      number: '05',
      title: 'Launch & Grow',
      description:
        'Launch your digital presence and support its continued improvement.',
    },
  ],
};

export const aboutCtaData = {
  heading: 'Your Next Digital Chapter Starts Here.',
  description:
    "Whether you're launching a new business or taking an established brand to the next level, let's create something meaningful together.",
  primaryCta: { label: 'Start Your Project', to: ROUTE_PATHS.CONTACT },
  secondaryCta: { label: 'Contact Our Team', to: ROUTE_PATHS.CONTACT },
};

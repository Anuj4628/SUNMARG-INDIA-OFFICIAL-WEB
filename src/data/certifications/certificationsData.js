import isoCertImg from '@/assets/images/certifications/iso-certification.webp';
import ceCertImg from '@/assets/images/certifications/ce-certification.webp';
import msmeCertImg from '@/assets/images/certifications/msme-registration.webp';
import gstCertImg from '@/assets/images/certifications/gst-registration.webp';
import manufacturingImg from '@/assets/images/industries/manufacturing.webp';
import corporateImg from '@/assets/images/industries/corporate.webp';
import engineeringImg from '@/assets/images/industries/engineering.webp';
import healthcareImg from '@/assets/images/industries/healthcare.webp';
import startupsImg from '@/assets/images/industries/startups.webp';
import realEstateImg from '@/assets/images/industries/real-estate.webp';
import slide4Img from '@/assets/images/hero/slide-4.webp';
import { ROUTE_PATHS } from '@/routes/routePaths';

export const certificationImages = {
  overviewHero: slide4Img,
  overviewIntro: corporateImg,
  isoHero: isoCertImg,
  ceHero: ceCertImg,
  gstHero: gstCertImg,
  msmeHero: msmeCertImg,
  otherHero: healthcareImg,
  industryManufacturing: manufacturingImg,
  industryEngineering: engineeringImg,
  industryHealthcare: healthcareImg,
  industryStartups: startupsImg,
  industryCorporate: corporateImg,
  industryRealEstate: realEstateImg,
};

export const certificationOverviewData = {
  seo: {
    title: 'Business Certifications & Registrations in Mumbai | Sunmarg India',
    description:
      'Explore ISO Certification support, CE Marking guidance, GST Registration, MSME / Udyam Registration, and industry compliance consultancy in South Mumbai by Sunmarg India.',
  },
  hero: {
    eyebrow: 'CERTIFICATION & COMPLIANCE CONSULTANCY',
    heading: 'Elevate Your Standards with Expert Certifications',
    description:
      'Sunmarg India guides manufacturers, exporters, startups, and service enterprises through documentation, readiness preparation, and regulatory registrations with clarity and professionalism.',
    primaryCta: { label: 'Explore Certifications', href: '#explore-certifications' },
    secondaryCta: { label: 'Talk to Our Experts', to: ROUTE_PATHS.CONTACT },
  },
  intro: {
    eyebrow: 'WHY CERTIFICATIONS MATTER',
    heading: 'Build Trust. Meet Standards. Grow Globally.',
    description:
      'Structured certifications and government registrations help businesses strengthen internal operations, meet buyer and tender criteria, and demonstrate reliability across domestic and international markets.',
    benefits: [
      {
        title: 'Global Recognition',
        description: 'Align processes with internationally understood quality and safety frameworks.',
      },
      {
        title: 'Regulatory Compliance',
        description: 'Maintain organized tax, MSME, and sector-specific statutory documentation.',
      },
      {
        title: 'Business Credibility',
        description: 'Give enterprise buyers, importers, and partners measurable confidence.',
      },
    ],
  },
  categories: [
    {
      title: 'ISO Certification',
      description:
        'Preparation, documentation, and audit coordination for ISO 9001, 14001, 22000, 27001, 45001, 50001, and 13485.',
      to: ROUTE_PATHS.CERTIFICATION_ISO,
      image: isoCertImg,
      iconKey: 'shield',
    },
    {
      title: 'CE Certification',
      description:
        'Conformity assessment guidance and technical file preparation for European market access.',
      to: ROUTE_PATHS.CERTIFICATION_CE,
      image: ceCertImg,
      iconKey: 'badge',
    },
    {
      title: 'GST Registration',
      description:
        'End-to-end documentation and filing support for Goods & Services Tax registration.',
      to: ROUTE_PATHS.CERTIFICATION_GST,
      image: gstCertImg,
      iconKey: 'file',
    },
    {
      title: 'MSME Registration',
      description:
        'Guided online Udyam Registration for micro, small, and medium enterprises in India.',
      to: ROUTE_PATHS.CERTIFICATION_MSME,
      image: msmeCertImg,
      iconKey: 'building',
    },
    {
      title: 'Other Industry Certifications',
      description:
        'Support for GMP, PED, and specialized quality and safety compliance frameworks.',
      to: ROUTE_PATHS.CERTIFICATION_OTHER,
      image: healthcareImg,
      iconKey: 'layers',
    },
    {
      title: 'Certification Consultation',
      description:
        'Personalized assessment to identify which standards and registrations fit your business.',
      to: ROUTE_PATHS.CONTACT,
      image: startupsImg,
      iconKey: 'compass',
    },
  ],
  whyChoose: [
    {
      number: '01',
      title: 'Expert Guidance',
      description: 'Clear explanations of applicable standards without confusing jargon.',
    },
    {
      number: '02',
      title: 'Hassle-Free Documentation',
      description: 'Structured checklists and support for organizing SOPs, manuals, and records.',
    },
    {
      number: '03',
      title: 'Professional Consultation',
      description: 'Tailored recommendations aligned with your industry and target markets.',
    },
    {
      number: '04',
      title: 'End-to-End Assistance',
      description: 'Support from initial gap review through audit or filing coordination.',
    },
  ],
  process: [
    { step: '01', title: 'Initial Consultation', detail: 'Understand your business model, products, and target markets.' },
    { step: '02', title: 'Requirement Analysis', detail: 'Identify the applicable standards or statutory registrations.' },
    { step: '03', title: 'Documentation', detail: 'Organize quality manuals, SOPs, and required supporting records.' },
    { step: '04', title: 'Implementation Support', detail: 'Align daily workflows with practical compliance requirements.' },
    { step: '05', title: 'Audit / Assessment Coordination', detail: 'Coordinate smoothly with accredited bodies or portals.' },
    { step: '06', title: 'Certification Assistance', detail: 'Follow through until completion and ongoing compliance clarity.' },
  ],
  industries: [
    { title: 'Manufacturing', image: manufacturingImg },
    { title: 'Engineering', image: engineeringImg },
    { title: 'Healthcare', image: healthcareImg },
    { title: 'Food & Beverage', image: startupsImg },
    { title: 'IT & Technology', image: corporateImg },
    { title: 'Trading & Export', image: realEstateImg },
  ],
  faqs: [
    {
      question: 'Does Sunmarg India issue ISO or CE certificates directly?',
      answer:
        'No. Sunmarg India provides consultancy, documentation support, and coordination. Official ISO certificates are issued by independent accredited certification bodies, and government registrations like GST and Udyam are issued through official government portals.',
    },
    {
      question: 'How do I know which certification my business needs?',
      answer:
        'During an initial consultation, we review your industry, buyer requirements, and export plans to recommend only the standards and registrations relevant to your goals.',
    },
    {
      question: 'Do you assist businesses outside Mumbai?',
      answer:
        'Yes. While we are based in South Mumbai, we support businesses across Maharashtra and India.',
    },
  ],
};

export const isoStandardsList = [
  {
    code: 'ISO 9001:2015',
    title: 'Quality Management',
    description:
      'The globally recognized framework for consistent product and service quality, customer focus, and continual process improvement.',
    benefits: ['Consistent quality delivery', 'Stronger tender eligibility', 'Clearer internal workflows'],
  },
  {
    code: 'ISO 14001:2015',
    title: 'Environmental Management',
    description:
      'Helps organizations manage environmental responsibilities systematically, reduce waste, and meet sustainability expectations.',
    benefits: ['Structured environmental compliance', 'Resource & waste efficiency', 'Stronger ESG credibility'],
  },
  {
    code: 'ISO 22000:2018',
    title: 'Food Safety Management',
    description:
      'Integrates food safety hazard control across the food supply chain from processing and packaging to distribution.',
    benefits: ['Safer food handling practices', 'Retail & export readiness', 'Traceable hygiene controls'],
  },
  {
    code: 'ISO 27001',
    title: 'Information Security Management',
    description:
      'Provides a systematic approach to protecting sensitive company data, client records, and IT infrastructure.',
    benefits: ['Structured data protection', 'Enterprise client confidence', 'Risk-based security controls'],
  },
  {
    code: 'ISO 45001',
    title: 'Occupational Health & Safety',
    description:
      'Supports safer workplaces by identifying operational hazards, reducing workplace risks, and improving safety culture.',
    benefits: ['Safer industrial operations', 'Reduced workplace incidents', 'Stronger contractor compliance'],
  },
  {
    code: 'ISO 50001',
    title: 'Energy Management',
    description:
      'Equips energy-intensive facilities with a structured framework to monitor, optimize, and reduce energy consumption.',
    benefits: ['Lower operational energy waste', 'Measurable efficiency tracking', 'Sustainability alignment'],
  },
  {
    code: 'ISO 13485',
    title: 'Medical Devices Quality Management',
    description:
      'Defines strict quality management requirements for organizations involved in medical device design, production, or distribution.',
    benefits: ['Regulatory alignment', 'Traceable production records', 'Healthcare buyer trust'],
  },
];

export const gstDocuments = [
  { title: 'PAN Card', detail: 'PAN of the business entity, proprietor, or partners/directors.' },
  { title: 'Identity & Address Proof', detail: 'Aadhaar, passport, or voter ID with recent photograph.' },
  { title: 'Business Registration Proof', detail: 'Partnership deed, incorporation certificate, or shop act.' },
  { title: 'Principal Place of Business', detail: 'Electricity bill, property tax receipt, or rent agreement + NOC.' },
  { title: 'Bank Account Details', detail: 'Cancelled cheque or recent bank statement showing account details.' },
  { title: 'Authorized Signatory', detail: 'Board resolution or letter of authorization where applicable.' },
];

export const msmeClassification = [
  {
    category: 'Micro Enterprise',
    investment: 'Up to ₹1 Crore',
    turnover: 'Up to ₹5 Crore',
  },
  {
    category: 'Small Enterprise',
    investment: 'Up to ₹10 Crore',
    turnover: 'Up to ₹50 Crore',
  },
  {
    category: 'Medium Enterprise',
    investment: 'Up to ₹50 Crore',
    turnover: 'Up to ₹250 Crore',
  },
];

export const otherCertificationsList = [
  {
    code: 'GMP',
    title: 'Good Manufacturing Practice',
    description:
      'Supports hygiene, facility control, and batch traceability across pharmaceuticals, cosmetics, and food production.',
    benefits: ['Cleaner production controls', 'Consistent batch quality', 'Export & buyer readiness'],
  },
  {
    code: 'PED',
    title: 'Pressure Equipment Directive',
    description:
      'Supports European compliance readiness for manufacturers of pressure vessels, piping, valves, and industrial fittings.',
    benefits: ['EU industrial market access', 'Technical file preparation', 'Safety conformity alignment'],
  },
  {
    code: 'ISO 22000',
    title: 'Food Safety Management',
    description:
      'Comprehensive food safety management guidance for processors, cold chains, and food-grade packaging units.',
    benefits: ['HACCP-aligned controls', 'Supply chain traceability', 'Retailer confidence'],
  },
  {
    code: 'ISO 27001',
    title: 'Information Security',
    description:
      'Structured information security management preparation for IT, SaaS, fintech, and B2B service providers.',
    benefits: ['Client data governance', 'Vendor security readiness', 'Risk management framework'],
  },
  {
    code: 'ISO 45001',
    title: 'Occupational Health & Safety',
    description:
      'Workplace safety and hazard prevention frameworks for factories, engineering sites, and logistics hubs.',
    benefits: ['Proactive hazard control', 'Safer site operations', 'Tender safety compliance'],
  },
  {
    code: 'ISO 50001',
    title: 'Energy Management',
    description:
      'Helps industrial plants track energy performance indicators and reduce avoidable utility costs.',
    benefits: ['Energy efficiency tracking', 'Lower carbon footprint', 'Operational cost discipline'],
  },
  {
    code: 'ISO 13485',
    title: 'Medical Devices Quality',
    description:
      'Quality management readiness for medical device manufacturers, component suppliers, and distributors.',
    benefits: ['Strict quality traceability', 'Healthcare compliance', 'Audit readiness'],
  },
];

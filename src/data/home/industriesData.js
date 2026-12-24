import manufacturingImg from '@/assets/images/industries/manufacturing.webp';
import healthcareImg from '@/assets/images/industries/healthcare.webp';
import engineeringImg from '@/assets/images/industries/engineering.webp';
import realEstateImg from '@/assets/images/industries/real-estate.webp';
import corporateImg from '@/assets/images/industries/corporate.webp';
import startupsImg from '@/assets/images/industries/startups.webp';

export const industriesHeader = {
  eyebrow: 'INDUSTRIES WE SERVE',
  heading: 'Empowering Businesses Across Industries.',
  description:
    'Every industry has unique challenges. We deliver tailored digital experiences and technology solutions that help businesses build their presence and move forward.',
};

export const industriesData = [
  {
    number: '01',
    title: 'Manufacturing & Industries',
    description:
      'Industrial websites, product catalogues and digital business solutions.',
    image: manufacturingImg,
    width: 1200,
    height: 675,
    spanClass: 'lg:col-span-7 h-[300px] sm:h-[340px] lg:h-[420px]',
  },
  {
    number: '02',
    title: 'Healthcare & Pharma',
    description:
      'Professional healthcare websites and digital brand experiences.',
    image: healthcareImg,
    width: 1152,
    height: 864,
    spanClass: 'lg:col-span-5 h-[300px] sm:h-[340px] lg:h-[420px]',
  },
  {
    number: '03',
    title: 'Engineering',
    description:
      'Modern websites for engineering companies, manufacturers and technical businesses.',
    image: engineeringImg,
    width: 1152,
    height: 864,
    spanClass: 'lg:col-span-4 h-[300px] sm:h-[340px] lg:h-[380px]',
  },
  {
    number: '04',
    title: 'Real Estate',
    description:
      'Elegant property websites and digital experiences for real estate businesses.',
    image: realEstateImg,
    width: 1200,
    height: 675,
    spanClass: 'lg:col-span-8 h-[300px] sm:h-[340px] lg:h-[380px]',
  },
  {
    number: '05',
    title: 'Corporate Businesses',
    description:
      'Professional corporate websites that strengthen brand identity and credibility.',
    image: corporateImg,
    width: 1152,
    height: 864,
    spanClass: 'lg:col-span-6 h-[300px] sm:h-[340px] lg:h-[360px]',
  },
  {
    number: '06',
    title: 'Startups',
    description:
      'Creative, scalable digital experiences for emerging businesses.',
    image: startupsImg,
    width: 1152,
    height: 864,
    spanClass: 'lg:col-span-6 h-[300px] sm:h-[340px] lg:h-[360px]',
  },
];

import { SeoHead } from '@/components/seo/SeoHead';
import { HeroSlider } from '@/components/home/HeroSlider';
import { PlatformToolsSection } from '@/components/home/PlatformToolsSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { PortfolioShowcaseSection } from '@/components/home/PortfolioShowcaseSection';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { StatsSection } from '@/components/home/StatsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { Footer } from '@/components/home/Footer';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';
import {
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from '@/seo/schemas/schemaBuilders';

export function HomePage() {
  const schemas = [
    buildWebsiteSchema(),
    {
      ...buildOrganizationSchema(),
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
    },
    buildLocalBusinessSchema({
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.contactEmail,
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Office No. 5, 1st Floor, Manibai Bldg, 3rd Khetwadi, Cross Lane, Charni Road East, Khetwadi, Girgaon',
        addressLocality: 'Mumbai',
        addressRegion: 'MH',
        postalCode: '400004',
        addressCountry: 'IN',
      },
    }),
  ];

  return (
    <>
      <SeoHead
        title="SUNMARG INDIA | Website Development, SEO, Hosting & Digital Solutions in Mumbai"
        description="Sunmarg India is an IT and digital solutions agency in South Mumbai offering website development, SEO services, domain registration, web hosting, business email, Google Workspace, Google Ads, and ISO certification assistance."
        path={ROUTE_PATHS.HOME}
        schemas={schemas}
      />
      <HeroSlider />
      <PlatformToolsSection />
      <WhyChooseUsSection />
      <PortfolioShowcaseSection />
      <IndustriesSection />
      <StatsSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </>
  );
}

import { SeoHead } from '@/components/seo/SeoHead';
import { AboutHeroSection } from '@/components/about/AboutHeroSection';
import { WhoWeAreSection } from '@/components/about/WhoWeAreSection';
import { MissionVisionSection } from '@/components/about/MissionVisionSection';
import { WhatWeDoSection } from '@/components/about/WhatWeDoSection';
import { AboutWhyChooseSection } from '@/components/about/AboutWhyChooseSection';
import { OurApproachSection } from '@/components/about/OurApproachSection';
import { AboutCtaSection } from '@/components/about/AboutCtaSection';
import { Footer } from '@/components/home/Footer';
import { aboutSeo } from '@/data/about/aboutData';
import { siteConfig } from '@/config/site.config';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '@/seo/schemas/schemaBuilders';

export function AboutPage() {
  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteConfig.url },
      { name: 'About Us', url: `${siteConfig.url}/about` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title={aboutSeo.title}
        description={aboutSeo.description}
        path={aboutSeo.path}
        schemas={schemas}
      />
      <AboutHeroSection />
      <WhoWeAreSection />
      <MissionVisionSection />
      <WhatWeDoSection />
      <AboutWhyChooseSection />
      <OurApproachSection />
      <AboutCtaSection />
      <Footer />
    </>
  );
}

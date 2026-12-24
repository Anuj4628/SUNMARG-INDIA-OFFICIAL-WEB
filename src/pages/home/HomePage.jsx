import { HeroSlider } from '@/components/home/HeroSlider';
import { PlatformToolsSection } from '@/components/home/PlatformToolsSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { PortfolioShowcaseSection } from '@/components/home/PortfolioShowcaseSection';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { StatsSection } from '@/components/home/StatsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { Footer } from '@/components/home/Footer';

export function HomePage() {
  return (
    <>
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

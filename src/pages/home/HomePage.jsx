import { AmbassadorMessageSection } from "../../components/sections/home/AmbassadorMessageSection";
import { CTASection } from "../../components/sections/home/CTASection";
import { EventsSection } from "../../components/sections/home/EventsSection";
import { FinalCTASection } from "../../components/sections/home/FinalCTASection";
import { HaitiSection } from "../../components/sections/home/HaitiSection";
import { HeroSection } from "../../components/sections/home/HeroSection";
import { NewsSection } from "../../components/sections/home/NewsSection";
import { QuickAccessSection } from "../../components/sections/home/QuickAccessSection";
import { RelationsSection } from "../../components/sections/home/RelationsSection";
import { ServicesSection } from "../../components/sections/home/ServicesSection";

export const Home = () => {
  return (
    <>
      <HeroSection />
      <QuickAccessSection />
      <AmbassadorMessageSection />
      {/* <ServicesSection /> */}
      <HaitiSection />
      <RelationsSection />
      <NewsSection />
      <EventsSection />
      {/* <CTASection /> */}
      <FinalCTASection />
    </>
  );
};

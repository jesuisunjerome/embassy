import { HaitiCTASection } from "../../components/sections/haiti/HaitiCTASection ";
import { HaitiCultureSection } from "../../components/sections/haiti/HaitiCultureSection";
import { HaitiDestinationsSection } from "../../components/sections/haiti/HaitiDestinationsSection";
import { HaitiGallerySection } from "../../components/sections/haiti/HaitiGallerySection";
import { HaitiHeroSection } from "../../components/sections/haiti/HaitiHeroSection";
import { HaitiHistorySection } from "../../components/sections/haiti/HaitiHistorySection";
import { HaitiIntroSection } from "../../components/sections/haiti/HaitiIntroSection";
import { HaitiInvestmentSection } from "../../components/sections/haiti/HaitiInvestmentSection";
import { HaitiPillarsSection } from "../../components/sections/haiti/HaitiPillarsSection";
import { HaitiStatsSection } from "../../components/sections/haiti/HaitiStatsSection";
import { HaitiWhySection } from "../../components/sections/haiti/HaitiWhySection";

export const HaitiPage = () => {
  return (
    <>
      <HaitiHeroSection />
      {/* <HaitiIntroSection /> */}
      <HaitiPillarsSection />
      <HaitiHistorySection />
      <HaitiCultureSection />
      <HaitiDestinationsSection />
      <HaitiStatsSection />
      <HaitiInvestmentSection />
      <HaitiGallerySection />
      <HaitiWhySection />
      <HaitiCTASection />
    </>
  );
};

import { RelationsCooperationSection } from "../../components/sections/relations/RelationsCooperationSection";
import { RelationsCTASection } from "../../components/sections/relations/RelationsCTASection";
import { RelationsCultureSection } from "../../components/sections/relations/RelationsCultureSection";
import { RelationsEconomicSection } from "../../components/sections/relations/RelationsEconomicSection";
import { RelationsEducationSection } from "../../components/sections/relations/RelationsEducationSection";
import { RelationsGallerySection } from "../../components/sections/relations/RelationsGallerySection";
import { RelationsHeroSection } from "../../components/sections/relations/RelationsHeroSection";
import { RelationsPartnersSection } from "../../components/sections/relations/RelationsPartnersSection";
import { RelationsStatsSection } from "../../components/sections/relations/RelationsStatsSection";
import { RelationsTestimonialsSection } from "../../components/sections/relations/RelationsTestimonialsSection";
import { RelationsTimelineSection } from "../../components/sections/relations/RelationsTimelineSection";

export const RelationsHaitiMexiquePage = () => {
  return (
    <>
      <RelationsHeroSection />
      <RelationsTimelineSection />
      <RelationsCooperationSection />
      <RelationsCultureSection />
      <RelationsEducationSection />
      <RelationsEconomicSection />
      <RelationsStatsSection />
      <RelationsGallerySection />
      <RelationsTestimonialsSection />
      <RelationsPartnersSection />
      <RelationsCTASection />
    </>
  );
};

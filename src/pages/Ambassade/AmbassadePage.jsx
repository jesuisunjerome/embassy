import { AmbassadeHeroSection } from "../../components/sections/ambassade/AmbassadeHeroSection";
import { ConsularMapSection } from "../../components/sections/shared/ConsularMapSection";
import { ContactInfoSection } from "../../components/sections/shared/ContactInfoSection";
import { DiplomaticRelationsSection } from "../../components/sections/ambassade/DiplomaticRelationsSection";
import { EmbassyStatsSection } from "../../components/sections/ambassade/EmbassyStatsSection";
import { MissionVisionSection } from "../../components/sections/ambassade/MissionVisionSection";
import { OrganisationSection } from "../../components/sections/ambassade/OrganisationSection";
import { OrgChartSection } from "../../components/sections/ambassade/OrgChartSection";
import { RoleSection } from "../../components/sections/ambassade/RoleSection";
// import { AmbassadorMessageSection } from "../../components/sections/home/AmbassadorMessageSection";
import { PresidencySection } from "../../components/sections/ambassade/PresidencySection";

export const AmbassadePage = () => {
  return (
    <>
      <AmbassadeHeroSection />
      {/* <AmbassadorMessageSection /> */}
      <PresidencySection />
      <MissionVisionSection />
      <RoleSection />
      <EmbassyStatsSection />
      <OrganisationSection />
      <OrgChartSection />
      <DiplomaticRelationsSection />
      <ContactInfoSection />
      {/* <ConsularMapSection /> */}
    </>
  );
};

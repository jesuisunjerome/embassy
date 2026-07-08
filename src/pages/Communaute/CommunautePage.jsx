import { AssociationsSection } from "../../components/sections/communaute/AssociationsSection";
import { CommunauteHeroSection } from "../../components/sections/communaute/CommunauteHeroSection";
import { CommunityCTASection } from "../../components/sections/communaute/CommunityCTASection";
import { CommunityFacesSection } from "../../components/sections/communaute/CommunityFacesSection";
import { CommunityLifeGallerySection } from "../../components/sections/communaute/CommunityLifeGallerySection";
import { CommunityOverviewSection } from "../../components/sections/communaute/CommunityOverviewSection";
import { CultureHeritageSection } from "../../components/sections/communaute/CultureHeritageSection";
import { EmergencySupportSection } from "../../components/sections/communaute/EmergencySupportSection";
import { HowToParticipateSection } from "../../components/sections/communaute/HowToParticipateSection";
import { MentorshipSection } from "../../components/sections/communaute/MentorshipSection";
import { ResourcesSection } from "../../components/sections/communaute/ResourcesSection";
import { StudentsSection } from "../../components/sections/communaute/StudentsSection";
import { SuccessStoriesSection } from "../../components/sections/communaute/SuccessStoriesSection";

export const CommunautePage = () => {
  return (
    <>
      <CommunauteHeroSection />
      <CommunityOverviewSection />
      <StudentsSection />
      <AssociationsSection />
      <ResourcesSection />
      <EmergencySupportSection />
      <MentorshipSection />
      <SuccessStoriesSection />
      <CommunityLifeGallerySection />
      <CommunityFacesSection />
      <CultureHeritageSection />
      <HowToParticipateSection />
      <CommunityCTASection />
    </>
  );
};

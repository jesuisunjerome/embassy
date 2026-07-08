import { ActualitesCTASection } from "../../components/sections/actualite/ActualitesCTASection";
import { ActualitesHeroSection } from "../../components/sections/actualite/ActualitesHeroSection";
import { ConsularNewsSection } from "../../components/sections/actualite/ConsularNewsSection";
import { EventsSection } from "../../components/sections/actualite/EventsSection";
import { ImportantAlertsSection } from "../../components/sections/actualite/ImportantAlertsSection";
import { LatestNewsSection } from "../../components/sections/actualite/LatestNewsSection";
import { MediaLibrarySection } from "../../components/sections/actualite/MediaLibrarySection";
import { NewsletterSection } from "../../components/sections/actualite/NewsletterSection";
import { OfficialCommuniquesSection } from "../../components/sections/actualite/OfficialCommuniquesSection";

export const ActualitesPage = () => {
  return (
    <>
      <ActualitesHeroSection />
      <LatestNewsSection />
      <OfficialCommuniquesSection />
      <EventsSection />
      <ConsularNewsSection />
      <ImportantAlertsSection />
      <MediaLibrarySection />
      <NewsletterSection />
      <ActualitesCTASection />
    </>
  );
};

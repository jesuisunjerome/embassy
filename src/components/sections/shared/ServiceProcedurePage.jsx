import { useState } from "react";
import { ServiceHeroSection } from "./ServiceHeroSection";
import { ServiceSituationSection } from "./ServiceSituationSection";
import { ServiceProcessSection } from "./ServiceProcessSection";
import { ServiceFAQSection } from "./ServiceFAQSection";
import { ServiceCTASection } from "./ServiceCTASection";

export const ServiceProcedurePage = ({ service }) => {
  const [selectedSituation, setSelectedSituation] = useState(
    service.situations[0],
  );

  return (
    <>
      <ServiceHeroSection service={service} />

      <ServiceSituationSection
        service={service}
        selectedSituation={selectedSituation}
        setSelectedSituation={setSelectedSituation}
      />

      <ServiceProcessSection service={service} />

      <ServiceFAQSection service={service} />

      <ServiceCTASection service={service} />
    </>
  );
};

// import { VisaCTASection } from "../../components/sections/services/visa/VisaCTASection";
// import { VisaFAQSection } from "../../components/sections/services/visa/VisaFAQSection";
// import { VisaHeroSection } from "../../components/sections/services/visa/VisaHeroSection";
// import { VisaProcessSection } from "../../components/sections/services/visa/VisaProcessSection";
// import { VisaRequirementsSection } from "../../components/sections/services/visa/VisaRequirementsSection";
// import { VisaTypesSection } from "../../components/sections/services/visa/VisaTypesSection";

import { ServiceProcedurePage } from "../../components/sections/shared/ServiceProcedurePage";
import { visaService } from "../../helpers/data/servicesProcedures";

// export const VisaPage = () => {
//   return (
//     <>
//       <VisaHeroSection />
//       <VisaTypesSection />
//       <VisaRequirementsSection />
//       <VisaProcessSection />
//       <VisaFAQSection />
//       <VisaCTASection />
//     </>
//   );
// };

export const VisaPage = () => {
  return <ServiceProcedurePage service={visaService} />;
};

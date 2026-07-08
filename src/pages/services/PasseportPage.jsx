// // import { useState } from "react";
// // import { PassportHeroSection } from "../../components/sections/services/passeport/PassportHeroSection";
// // import { PassportTypeSelectionSection } from "../../components/sections/services/passeport/PassportTypeSelectionSection";
// // import { PassportTypesSection } from "../../components/sections/services/passeport/PassportTypesSection";
// // import { ProcessProgress } from "../../components/sections/shared/ProcessProgress";
// // import { PassportWizardSection } from "../../components/sections/services/passeport/PassportWizardSection";

import { ServiceProcedurePage } from "../../components/sections/shared/ServiceProcedurePage";
import { passportService } from "../../helpers/data/servicesProcedures";

// // export const PasseportPage = () => {
// //   const [step, setStep] = useState(1);

// //   return (
// //     <>
// //       <PassportHeroSection />
// //       {/* <PassportTypesSection /> */}
// //       {/* <PassportTypeSelectionSection /> */}
// //       <PassportWizardSection />
// //     </>
// //   );
// // };

// import { useState } from "react";
// import { PassportHeroSection } from "../../components/sections/services/passeport/PassportHeroSection";
// import { PassportSituationSection } from "../../components/sections/services/passeport/PassportSituationSection";
// import { passportSituations } from "../../helpers/data/passportData";
// import { PassportDocumentsSection } from "../../components/sections/services/passeport/PassportDocumentsSection";
// import { PassportProcessSection } from "../../components/sections/services/passeport/PassportProcessSection";
// import { PassportBenefitsSection } from "../../components/sections/services/passeport/PassportBenefitsSection";
// import { PassportFAQSection } from "../../components/sections/services/passeport/PassportFAQSection";
// import { PassportTimelineSection } from "../../components/sections/services/passeport/PassportTimelineSection";

// export const PasseportPage = () => {
//   const [selectedSituation, setSelectedSituation] = useState(
//     passportSituations[0],
//   );

//   return (
//     <>
//       <PassportHeroSection />
//       <PassportSituationSection
//         selectedSituation={selectedSituation}
//         setSelectedSituation={setSelectedSituation}
//       />
//       {/* <PassportDocumentsSection selectedSituation={selectedSituation} /> */}
//       <PassportProcessSection />
//       <PassportBenefitsSection />
//       <PassportTimelineSection />
//       {/* <PassportFAQSection /> */}
//     </>
//   );
// };

export const PasseportPage = () => {
  return <ServiceProcedurePage service={passportService} />;
};

// import { RendezVousHeroSection } from "../../components/sections/services/rendez-vous/RendezVousHeroSection";
// import { RendezVousServicesSection } from "../../components/sections/services/rendez-vous/RendezVousServicesSection";

// export const RendezVousPage = () => {
//   return (
//     <>
//       <RendezVousHeroSection />
//       <RendezVousServicesSection />
//     </>
//   );
// };

// import { useMemo, useState } from "react";
// import { useSearchParams } from "react-router-dom";

// import { RendezVousCalendarSection } from "../../components/sections/services/rendez-vous/RendezVousCalendarSection";
// import { RendezVousHeroSection } from "../../components/sections/services/rendez-vous/RendezVousHeroSection";
// import { RendezVousServicesSection } from "../../components/sections/services/rendez-vous/RendezVousServicesSection";
// import {
//   etatCivilService,
//   legalisationService,
//   passportService,
//   visaService,
// } from "../../helpers/data/servicesProcedures";
// import { RendezVousConfirmationSection } from "../../components/sections/services/rendez-vous/RendezVousConfirmationSection";

// const services = [
//   passportService,
//   visaService,
//   legalisationService,
//   etatCivilService,
// ];

// export const RendezVousPage = () => {
//   const [searchParams] = useSearchParams();
//   const serviceSlug = searchParams.get("service");

//   const initialService = useMemo(() => {
//     return services.find((item) => item.slug === serviceSlug) || null;
//   }, [serviceSlug]);

//   const [selectedService, setSelectedService] = useState(initialService);
//   const [confirmedAppointment, setConfirmedAppointment] = useState(null);

//   return (
//     <>
//       <RendezVousHeroSection />

//       {!selectedService && (
//         <RendezVousServicesSection onServiceSelect={setSelectedService} />
//       )}

//       {selectedService && !confirmedAppointment && (
//         <RendezVousCalendarSection
//           selectedService={selectedService}
//           setSelectedService={setSelectedService}
//           setConfirmedAppointment={setConfirmedAppointment}
//         />
//       )}

//       {confirmedAppointment && (
//         <RendezVousConfirmationSection appointment={confirmedAppointment} />
//       )}
//     </>
//   );
// };

// import { useMemo, useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import { RendezVousCalendarSection } from "../../components/sections/services/rendez-vous/RendezVousCalendarSection";
// import { RendezVousConfirmationModal } from "../../components/sections/services/rendez-vous/RendezVousConfirmationModal";
// import { RendezVousHeroSection } from "../../components/sections/services/rendez-vous/RendezVousHeroSection";
// import { RendezVousServicesSection } from "../../components/sections/services/rendez-vous/RendezVousServicesSection";
// import {
//   etatCivilService,
//   legalisationService,
//   passportService,
//   visaService,
// } from "../../helpers/data/servicesProcedures";

// const services = [
//   passportService,
//   visaService,
//   legalisationService,
//   etatCivilService,
// ];

// export const RendezVousPage = () => {
//   const [searchParams] = useSearchParams();
//   const serviceSlug = searchParams.get("service");

//   const initialService = useMemo(() => {
//     return services.find((item) => item.slug === serviceSlug) || null;
//   }, [serviceSlug]);

//   const [selectedService, setSelectedService] = useState(initialService);
//   const [confirmedAppointment, setConfirmedAppointment] = useState(null);

//   const resetAppointment = () => {
//     setConfirmedAppointment(null);

//     if (!serviceSlug) {
//       setSelectedService(null);
//     }

//     setTimeout(() => {
//       document
//         .getElementById("prendre-rendez-vous")
//         ?.scrollIntoView({ behavior: "smooth", block: "start" });
//     }, 150);
//   };

//   return (
//     <>
//       <RendezVousHeroSection />

//       {!selectedService && (
//         <RendezVousServicesSection onServiceSelect={setSelectedService} />
//       )}

//       {selectedService && (
//         <RendezVousCalendarSection
//           selectedService={selectedService}
//           setSelectedService={setSelectedService}
//           setConfirmedAppointment={setConfirmedAppointment}
//         />
//       )}

//       {confirmedAppointment && (
//         <RendezVousConfirmationModal
//           appointment={confirmedAppointment}
//           onClose={resetAppointment}
//         />
//       )}
//     </>
//   );
// };

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { RendezVousCalendarSection } from "../../components/sections/services/rendez-vous/RendezVousCalendarSection";
import { RendezVousConfirmationModal } from "../../components/sections/services/rendez-vous/RendezVousConfirmationModal";
import { RendezVousHeroSection } from "../../components/sections/services/rendez-vous/RendezVousHeroSection";
import { RendezVousServicesSection } from "../../components/sections/services/rendez-vous/RendezVousServicesSection";
import {
  etatCivilService,
  legalisationService,
  passportService,
  visaService,
} from "../../helpers/data/servicesProcedures";

const services = [
  passportService,
  visaService,
  legalisationService,
  etatCivilService,
];

export const RendezVousPage = () => {
  const [searchParams] = useSearchParams();
  const serviceSlug = searchParams.get("service");

  const initialService = useMemo(() => {
    return services.find((item) => item.slug === serviceSlug) || null;
  }, [serviceSlug]);

  const [selectedService, setSelectedService] = useState(initialService);
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  const handleServiceSelect = (service) => {
    setSelectedService(service);

    setTimeout(() => {
      document
        .getElementById("calendrier")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const resetAppointment = () => {
    setConfirmedAppointment(null);

    if (!serviceSlug) {
      setSelectedService(null);
    }

    setTimeout(() => {
      document
        .getElementById("prendre-rendez-vous")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <>
      <RendezVousHeroSection />

      {!selectedService && (
        <RendezVousServicesSection
          services={services}
          onServiceSelect={handleServiceSelect}
        />
      )}

      {selectedService && (
        <RendezVousCalendarSection
          selectedService={selectedService}
          setSelectedService={setSelectedService}
          setConfirmedAppointment={setConfirmedAppointment}
        />
      )}

      {confirmedAppointment && (
        <RendezVousConfirmationModal
          appointment={confirmedAppointment}
          onClose={resetAppointment}
        />
      )}
    </>
  );
};

import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import { ServicesPage } from "../pages/services/ServicesPage";
import { AmbassadePage } from "../pages/Ambassade/AmbassadePage";
import { HaitiPage } from "../pages/haiti/HaitiPage";
import { RelationsHaitiMexiquePage } from "../pages/relations/RelationsHaitiMexiquePage";
import { ActualitesPage } from "../pages/actualite/ActualitesPage";
import { CommunautePage } from "../pages/Communaute/CommunautePage";
import { ContactPage } from "../pages/Contact/ContactPage";
import { ScrollToTop } from "../components/ui/ScrollToTop";
import { PasseportPage } from "../pages/services/PasseportPage";
import { VisaPage } from "../pages/services/VisaPage";
import { LegalisationPage } from "../pages/services/LegalisationPage";
import { EtatCivilPage } from "../pages/services/EtatCivilPage";
import { RendezVousPage } from "../pages/services/RendezVousPage";
import { SuiviRendezVousPage } from "../pages/services/SuiviRendezVousPage";
import { UrgencesPage } from "../pages/urgences/UrgencesPage";
import { EmergencyDetailPage } from "../pages/urgences/EmergencyDetailPage";
import { PertePasseportPage } from "../pages/urgences/PertePasseportPage";
import { ArrestationDetentionPage } from "../pages/urgences/ArrestationDetentionPage";
import { UrgenceMedicalePage } from "../pages/urgences/UrgenceMedicalePage";
import { AccidentPage } from "../pages/urgences/AccidentPage";
import { Home } from "../pages/home/HomePage";

const PlaceholderPage = ({ title }) => {
  return (
    <section className="min-h-[60vh] px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <span className="text-sm font-bold uppercase tracking-widest text-secondary">
          Page en construction
        </span>
        <h1 className="mt-3 text-4xl font-black text-primary md:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  );
};

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/ambassade" element={<AmbassadePage />} />

          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/passeport" element={<PasseportPage />} />
          <Route path="/services/visa" element={<VisaPage />} />
          <Route path="/services/rendez-vous" element={<RendezVousPage />} />
          <Route path="/services/legalisation" element={<LegalisationPage />} />
          <Route path="/services/etat-civil" element={<EtatCivilPage />} />
          <Route path="/suivi-rendez-vous" element={<SuiviRendezVousPage />} />

          <Route path="/haiti" element={<HaitiPage />} />

          <Route
            path="/relations-haiti-mexique"
            element={<RelationsHaitiMexiquePage />}
          />

          <Route path="/actualites" element={<ActualitesPage />} />

          <Route path="/communaute" element={<CommunautePage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/urgences" element={<UrgencesPage />} />
          <Route
            path="/urgences/:emergencyId"
            element={<EmergencyDetailPage />}
          />
          <Route
            path="/urgences/perte-passeport"
            element={<PertePasseportPage />}
          />

          <Route
            path="/urgences/arrestation-detention"
            element={<ArrestationDetentionPage />}
          />

          <Route
            path="/urgences/urgence-medicale"
            element={<UrgenceMedicalePage />}
          />

          <Route path="/urgences/accident" element={<AccidentPage />} />
          <Route
            path="*"
            element={
              <PlaceholderPage title="La page que vous recherchez n'existe pas" />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

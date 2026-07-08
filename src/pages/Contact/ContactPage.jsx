import { AppointmentSection } from "../../components/sections/contact/AppointmentSection";
import { ContactCTASection } from "../../components/sections/contact/ContactCTASection";
import { ContactFAQSection } from "../../components/sections/contact/ContactFAQSection";
import { ContactHeroSection } from "../../components/sections/contact/ContactHeroSection";
import { ContactOrientationHubSection } from "../../components/sections/contact/ContactOrientationHubSection";
import { ConsularMapSection } from "../../components/sections/shared/ConsularMapSection";
import { ContactInfoSection } from "../../components/sections/shared/ContactInfoSection";

export const ContactPage = () => {
  return (
    <>
      <ContactHeroSection />
      {/* <QuickContactSection /> */}
      {/* <EmbassyDepartmentsSection /> */}
      <ContactOrientationHubSection />
      {/* <ContactFormSection /> */}
      <ContactFAQSection />
      <AppointmentSection />
      <ContactCTASection />
      <ContactInfoSection />
    </>
  );
};

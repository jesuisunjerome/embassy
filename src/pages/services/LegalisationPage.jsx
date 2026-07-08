import { ServiceProcedurePage } from "../../components/sections/shared/ServiceProcedurePage";
import { legalisationService } from "../../helpers/data/servicesProcedures";

export const LegalisationPage = () => {
  return <ServiceProcedurePage service={legalisationService} />;
};

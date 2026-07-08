import { ServiceProcedurePage } from "../../components/sections/shared/ServiceProcedurePage";
import { etatCivilService } from "../../helpers/data/servicesProcedures";

export const EtatCivilPage = () => {
  return <ServiceProcedurePage service={etatCivilService} />;
};

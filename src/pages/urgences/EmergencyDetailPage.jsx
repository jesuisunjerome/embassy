// src/pages/Urgences/EmergencyDetailPage.jsx
import { Navigate, useParams } from "react-router-dom";
import { EmergencyDetailLayout } from "../../components/sections/urgences/EmergencyDetailLayout";
import { emergencyDetails } from "../../helpers/data/emergencyDetailData";

export const EmergencyDetailPage = () => {
  const { emergencyId } = useParams();
  const detail = emergencyDetails[emergencyId];

  if (!detail) return <Navigate to="/urgences" replace />;

  return <EmergencyDetailLayout detail={detail} />;
};

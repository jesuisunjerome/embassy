import {
  Ambulance,
  CarFront,
  FileWarning,
  //   Handcuffs,
  Shield,
  ShieldAlert,
} from "lucide-react";

export const emergencyTypes = [
  {
    id: "perte-passeport",
    title: "Passeport perdu ou volé",
    subtitle: "Document de voyage",
    desc: "Assistance en cas de perte, vol ou détérioration grave de votre passeport.",
    icon: FileWarning,
    path: "/urgences/perte-passeport",
  },
  {
    id: "arrestation-detention",
    title: "Arrestation ou détention",
    subtitle: "Assistance consulaire",
    desc: "Orientation en cas d’arrestation, détention ou situation avec les autorités locales.",
    icon: Shield,
    path: "/urgences/arrestation-detention",
  },
  {
    id: "urgence-medicale",
    title: "Urgence médicale",
    subtitle: "Santé & assistance",
    desc: "Orientation en cas d’hospitalisation, accident de santé ou situation médicale grave.",
    icon: Ambulance,
    path: "/urgences/urgence-medicale",
  },
  {
    id: "accident",
    title: "Accident ou situation critique",
    subtitle: "Accident grave",
    desc: "Assistance en cas d’accident, disparition, agression ou événement critique.",
    icon: CarFront,
    path: "/urgences/accident",
  },
];

export const emergencySteps = [
  "Restez calme et mettez-vous en sécurité.",
  "Contactez les autorités locales si nécessaire.",
  "Préparez vos informations personnelles.",
  "Contactez l’Ambassade ou le service d’urgence consulaire.",
];

export const embassyCanHelp = [
  "Orienter le citoyen haïtien selon la situation.",
  "Faciliter le contact avec la famille ou proches.",
  "Informer sur les démarches consulaires possibles.",
  "Communiquer avec les autorités locales dans le cadre consulaire.",
];

export const embassyCannotHelp = [
  "Payer des amendes, frais médicaux ou frais juridiques.",
  "Intervenir dans une décision judiciaire locale.",
  "Obtenir un traitement privilégié auprès des autorités.",
  "Remplacer les services de police, hôpitaux ou tribunaux.",
];

export const emergencyContact = {
  phone: "+52 55 5555 1234",
  email: "urgence@ambassade-haiti.mx",
  hours: "Assistance prioritaire selon la gravité de la situation",
  address: "Sierra Vertientes 840, Lomas de Chapultepec, Miguel Hidalgo, CDMX",
};

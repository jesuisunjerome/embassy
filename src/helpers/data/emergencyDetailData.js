import {
  Ambulance,
  CarFront,
  FileWarning,
  HeartPulse,
  ShieldAlert,
} from "lucide-react";

export const emergencyDetails = {
  "perte-passeport": {
    badge: "Document de voyage",
    title: "Passeport perdu ou volé",
    subtitle: "Assistance en cas de perte, vol ou détérioration grave.",
    icon: FileWarning,
    alert:
      "Déclarez rapidement la perte ou le vol auprès des autorités locales si nécessaire.",
    steps: [
      "Mettez-vous en sécurité et vérifiez vos effets personnels.",
      "Déclarez la perte ou le vol auprès des autorités locales.",
      "Préparez une pièce d’identité ou une copie du passeport si disponible.",
      "Contactez l’Ambassade pour recevoir une orientation consulaire.",
    ],
    canHelp: [
      "Orienter sur les démarches à suivre.",
      "Vérifier votre identité dans le cadre consulaire.",
      "Informer sur les documents de voyage possibles.",
      "Faciliter le contact avec vos proches si nécessaire.",
    ],
    cannotHelp: [
      "Remplacer instantanément un passeport.",
      "Payer les frais liés à la perte ou au vol.",
      "Modifier les règles migratoires locales.",
    ],
  },

  "arrestation-detention": {
    badge: "Assistance consulaire",
    title: "Arrestation ou détention",
    subtitle: "Orientation en cas de situation avec les autorités locales.",
    icon: ShieldAlert,
    alert: "Demandez à communiquer avec votre Ambassade dès que possible.",
    steps: [
      "Restez calme et coopérez avec les autorités locales.",
      "Demandez à informer l’Ambassade d’Haïti.",
      "Notez le lieu de détention et le nom de l’autorité responsable.",
      "Prévenez un proche ou demandez une assistance consulaire.",
    ],
    canHelp: [
      "Contacter les autorités locales dans le cadre consulaire.",
      "Informer la famille si vous le souhaitez.",
      "Fournir une liste d’avocats si disponible.",
      "Suivre la situation selon les règles applicables.",
    ],
    cannotHelp: [
      "Faire libérer une personne détenue.",
      "Payer un avocat, une caution ou une amende.",
      "Intervenir dans une procédure judiciaire locale.",
    ],
  },

  "urgence-medicale": {
    badge: "Santé & assistance",
    title: "Urgence médicale",
    subtitle:
      "Orientation en cas d’hospitalisation ou situation médicale grave.",
    icon: HeartPulse,
    alert:
      "En cas de danger immédiat, contactez d’abord les services médicaux locaux.",
    steps: [
      "Appelez les urgences médicales locales.",
      "Rendez-vous au centre médical le plus proche si possible.",
      "Conservez les documents médicaux et coordonnées de l’hôpital.",
      "Informez l’Ambassade si une assistance consulaire est nécessaire.",
    ],
    canHelp: [
      "Orienter vers les démarches consulaires utiles.",
      "Faciliter le contact avec la famille.",
      "Aider à communiquer certaines informations essentielles.",
      "Accompagner dans le cadre consulaire selon la situation.",
    ],
    cannotHelp: [
      "Payer les frais médicaux.",
      "Remplacer les services hospitaliers.",
      "Imposer un traitement médical ou une décision hospitalière.",
    ],
  },

  accident: {
    badge: "Situation critique",
    title: "Accident ou situation critique",
    subtitle: "Assistance en cas d’accident, agression ou disparition.",
    icon: CarFront,
    alert:
      "En cas de danger immédiat, contactez la police, les secours ou les autorités locales.",
    steps: [
      "Assurez votre sécurité et celle des personnes concernées.",
      "Contactez les services d’urgence locaux.",
      "Conservez rapports, photos, certificats ou coordonnées utiles.",
      "Contactez l’Ambassade pour signaler la situation.",
    ],
    canHelp: [
      "Orienter le citoyen ou sa famille.",
      "Faciliter certains contacts consulaires.",
      "Informer sur les démarches possibles.",
      "Suivre une situation critique selon les moyens disponibles.",
    ],
    cannotHelp: [
      "Remplacer la police ou les services de secours.",
      "Garantir une indemnisation.",
      "Intervenir hors du cadre consulaire.",
    ],
  },
};

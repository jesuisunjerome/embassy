import { Plane, IdCard, CalendarDays, Stamp, FileBadge2 } from "lucide-react";

export const mainNavigation = [
  { label: "Accueil", path: "/" },
  { label: "L’Ambassade", path: "/ambassade" },
  { label: "Haïti", path: "/haiti" },
  { label: "Relations Haïti–Mexique", path: "/relations-haiti-mexique" },
  { label: "Actualités", path: "/actualites" },
  { label: "Communauté", path: "/communaute" },
  { label: "Contact", path: "/contact" },
];

export const servicesNavigation = [
  {
    label: "Passeport",
    path: "/services/passeport",
    icon: Plane,
    description: "Renouvellement et documents de voyage.",
    color: "tertiary",
  },
  {
    label: "Visa",
    path: "/services/visa",
    icon: IdCard,
    description: "Conditions et procédures d'entrée.",
    color: "blue",
  },
  {
    label: "Rendez-vous",
    path: "/services/rendez-vous",
    icon: CalendarDays,
    description: "Réservez votre visite consulaire.",
    color: "secondary",
  },
  {
    label: "Légalisation",
    path: "/services/legalisation",
    icon: Stamp,
    description: "Authentification de documents.",
    color: "slate",
  },
  {
    label: "État civil",
    path: "/services/etat-civil",
    icon: FileBadge2,
    description: "Naissance, mariage et décès.",
    color: "purple",
  },
];

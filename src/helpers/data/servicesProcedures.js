import {
  AlertTriangle,
  Baby,
  BriefcaseBusiness,
  CalendarDays,
  FileBadge2,
  FileCheck2,
  FileText,
  FileWarning,
  GraduationCap,
  Handshake,
  HeartHandshake,
  IdCard,
  Plane,
  RefreshCcw,
  ShieldAlert,
  Stamp,
  UserRound,
} from "lucide-react";

export const passportService = {
  slug: "passeport",
  badge: "Service passeport",
  title: "Passeports & titres de voyage.",
  description:
    "Première demande, renouvellement, passeport expiré, détérioré, perdu ou volé : préparez votre dossier étape par étape.",
  icon: Plane,
  heroImage:
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=90",
  appointmentPath: "/services/rendez-vous",
  contactPath: "/contact",

  situationsLabel: "Choisir votre situation",
  situationsTitle: "Quel type de demande souhaitez-vous préparer ?",
  situationsDescription:
    "Sélectionnez votre situation pour afficher les documents principaux et les informations utiles avant votre rendez-vous.",

  situations: [
    {
      id: "first-time",
      title: "Premier passeport",
      subtitle: "Première demande",
      desc: "Pour les citoyens haïtiens qui n’ont jamais obtenu de passeport.",
      icon: Plane,
      badge: "Recommandé",
      documents: [
        "Acte de naissance original",
        "Pièce d’identité valide",
        "Deux photos d’identité récentes",
        "Justificatif de résidence",
      ],
    },
    {
      id: "expired",
      title: "Passeport expiré",
      subtitle: "Renouvellement",
      desc: "Pour renouveler un passeport dont la date de validité est dépassée.",
      icon: RefreshCcw,
      documents: [
        "Ancien passeport expiré",
        "Acte de naissance",
        "Pièce d’identité valide",
        "Deux photos d’identité récentes",
      ],
    },
    {
      id: "damaged",
      title: "Passeport détérioré",
      subtitle: "Document abîmé",
      desc: "Pour remplacer un passeport mouillé, déchiré ou illisible.",
      icon: FileWarning,
      documents: [
        "Passeport détérioré",
        "Acte de naissance",
        "Pièce d’identité valide",
        "Explication de la détérioration",
      ],
    },
    {
      id: "lost",
      title: "Passeport perdu",
      subtitle: "Document introuvable",
      desc: "Pour déclarer une perte et recevoir une orientation consulaire.",
      icon: ShieldAlert,
      urgent: true,
      documents: [
        "Déclaration de perte",
        "Copie du passeport si disponible",
        "Pièce d’identité alternative",
        "Acte de naissance",
      ],
    },
    {
      id: "stolen",
      title: "Passeport volé",
      subtitle: "Document déclaré volé",
      desc: "Pour une situation nécessitant déclaration et assistance.",
      icon: AlertTriangle,
      urgent: true,
      documents: [
        "Déclaration de vol",
        "Rapport ou preuve si disponible",
        "Pièce d’identité alternative",
        "Acte de naissance",
      ],
    },
    {
      id: "minor",
      title: "Passeport mineur",
      subtitle: "Demande pour enfant",
      desc: "Pour les demandes concernant les enfants mineurs.",
      icon: Baby,
      documents: [
        "Acte de naissance de l’enfant",
        "Pièces d’identité des parents",
        "Autorisation parentale",
        "Photos d’identité de l’enfant",
      ],
    },
  ],

  processTitle: "Un parcours clair, du choix de la demande au retrait.",
  processDescription:
    "Ce processus vous aide à comprendre les grandes étapes avant, pendant et après votre rendez-vous consulaire.",
  process: [
    {
      title: "Choisir votre situation",
      desc: "Identifiez le type de demande qui correspond à votre cas.",
      icon: FileText,
    },
    {
      title: "Préparer le dossier",
      desc: "Rassemblez les documents principaux avant de vous présenter.",
      icon: FileCheck2,
    },
    {
      title: "Prendre rendez-vous",
      desc: "Planifiez votre visite auprès du service consulaire.",
      icon: CalendarDays,
    },
    {
      title: "Présenter la demande",
      desc: "Apportez les originaux, copies et informations nécessaires.",
      icon: IdCard,
    },
    {
      title: "Suivi & retrait",
      desc: "Suivez l’évolution de votre dossier jusqu’au retrait du document.",
      icon: FileBadge2,
    },
  ],

  faqs: [
    {
      question: "Puis-je renouveler un passeport expiré ?",
      answer:
        "Oui. Sélectionnez la situation “Passeport expiré” afin de consulter les documents principaux à préparer avant votre rendez-vous.",
    },
    {
      question: "Que faire en cas de perte ou de vol ?",
      answer:
        "Vous devez préparer une déclaration de perte ou de vol, ainsi qu’une pièce d’identité alternative si disponible.",
    },
    {
      question: "Puis-je faire une demande pour un mineur ?",
      answer:
        "Oui. La demande pour un mineur nécessite généralement l’acte de naissance de l’enfant, les pièces d’identité des parents et une autorisation parentale.",
    },
    {
      question: "Dois-je apporter les originaux ?",
      answer:
        "Oui, il est recommandé d’apporter les originaux et des copies. Des pièces complémentaires peuvent être demandées selon votre dossier.",
    },
  ],
};

export const visaService = {
  slug: "visa",
  badge: "Service visa",
  title: "Informations et démarches de visa.",
  description:
    "Préparez votre demande de visa, vérifiez les conditions d’entrée et identifiez le bon type de démarche selon votre situation.",
  icon: IdCard,
  heroImage:
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=90",
  appointmentPath: "/services/rendez-vous",
  contactPath: "/contact",

  situationsLabel: "Types de visa",
  situationsTitle: "Quel type de visa souhaitez-vous préparer ?",
  situationsDescription:
    "Sélectionnez le motif principal de votre voyage afin d’afficher les documents et informations utiles.",

  situations: [
    {
      id: "tourism",
      title: "Visa touristique",
      subtitle: "Voyage court séjour",
      desc: "Pour les voyages de courte durée, visites familiales ou déplacements personnels.",
      icon: Plane,
      badge: "Courant",
      documents: [
        "Passeport valide",
        "Formulaire de demande",
        "Justificatif d’hébergement",
        "Justificatif de ressources",
      ],
    },
    {
      id: "student",
      title: "Visa étudiant",
      subtitle: "Études ou formation",
      desc: "Pour les personnes souhaitant poursuivre des études ou une formation.",
      icon: GraduationCap,
      documents: [
        "Passeport valide",
        "Lettre d’admission",
        "Justificatif de ressources",
        "Assurance ou justificatifs complémentaires",
      ],
    },
    {
      id: "business",
      title: "Visa affaires",
      subtitle: "Mission professionnelle",
      desc: "Pour les déplacements professionnels, réunions ou missions institutionnelles.",
      icon: BriefcaseBusiness,
      documents: [
        "Passeport valide",
        "Lettre d’invitation",
        "Justificatif professionnel",
        "Itinéraire ou motif du déplacement",
      ],
    },
    {
      id: "humanitarian",
      title: "Visa humanitaire",
      subtitle: "Situation particulière",
      desc: "Pour les situations nécessitant une orientation consulaire spécifique.",
      icon: HeartHandshake,
      urgent: true,
      documents: [
        "Passeport ou pièce d’identité",
        "Lettre explicative",
        "Justificatifs de la situation",
        "Coordonnées de contact",
      ],
    },
  ],

  processTitle: "Une démarche claire avant votre voyage.",
  processDescription:
    "Le parcours vous aide à préparer votre demande, vérifier les exigences et contacter le bon service lorsque nécessaire.",
  process: [
    {
      title: "Identifier le visa",
      desc: "Déterminez le type de visa correspondant au motif de votre voyage.",
      icon: FileText,
    },
    {
      title: "Préparer le dossier",
      desc: "Rassemblez les documents justificatifs nécessaires.",
      icon: FileCheck2,
    },
    {
      title: "Demander orientation",
      desc: "Contactez l’Ambassade si votre situation nécessite une vérification.",
      icon: Handshake,
    },
    {
      title: "Prendre rendez-vous",
      desc: "Planifiez votre visite consulaire si la démarche l’exige.",
      icon: CalendarDays,
    },
    {
      title: "Suivre la décision",
      desc: "Attendez la vérification et la réponse selon la procédure applicable.",
      icon: FileBadge2,
    },
  ],

  faqs: [
    {
      question: "Qui doit demander un visa ?",
      answer:
        "Cela dépend de votre nationalité, du motif du voyage et de la durée du séjour.",
    },
    {
      question: "Quels documents dois-je préparer ?",
      answer:
        "Les documents peuvent inclure un passeport valide, un formulaire, des justificatifs de voyage, d’hébergement ou de ressources.",
    },
    {
      question: "Puis-je demander une orientation avant mon rendez-vous ?",
      answer:
        "Oui. Si votre situation est particulière ou si vous n’êtes pas sûr du type de visa, contactez l’Ambassade.",
    },
    {
      question: "Les délais de traitement sont-ils fixes ?",
      answer:
        "Non. Les délais peuvent varier selon le type de demande, la période et la complexité du dossier.",
    },
  ],
};

export const legalisationService = {
  slug: "legalisation",
  badge: "Service légalisation",
  title: "Légalisation & authentification de documents.",
  description:
    "Préparez vos documents officiels pour une légalisation, certification ou authentification consulaire.",
  icon: Stamp,
  heroImage:
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=90",
  appointmentPath: "/services/rendez-vous",
  contactPath: "/contact",

  situationsLabel: "Types de documents",
  situationsTitle: "Quel document souhaitez-vous légaliser ?",
  situationsDescription:
    "Sélectionnez le type de document afin d’afficher les éléments principaux à préparer.",

  situations: [
    {
      id: "civil-act",
      title: "Acte d’état civil",
      subtitle: "Naissance, mariage, décès",
      desc: "Pour les actes civils nécessitant une vérification ou authentification.",
      icon: FileBadge2,
      documents: [
        "Document original",
        "Copie du document",
        "Pièce d’identité du demandeur",
        "Traduction si nécessaire",
      ],
    },
    {
      id: "academic",
      title: "Document académique",
      subtitle: "Diplômes et attestations",
      desc: "Pour les documents scolaires, universitaires ou certificats de formation.",
      icon: GraduationCap,
      documents: [
        "Document académique original",
        "Copie lisible",
        "Pièce d’identité",
        "Preuve de l’institution si nécessaire",
      ],
    },
    {
      id: "power",
      title: "Procuration",
      subtitle: "Mandat ou autorisation",
      desc: "Pour les documents donnant pouvoir ou autorisation à une autre personne.",
      icon: UserRound,
      documents: [
        "Texte de la procuration",
        "Pièce d’identité du demandeur",
        "Informations du mandataire",
        "Copies nécessaires",
      ],
    },
    {
      id: "commercial",
      title: "Document commercial",
      subtitle: "Entreprise ou activité",
      desc: "Pour les documents liés à une activité professionnelle ou commerciale.",
      icon: BriefcaseBusiness,
      documents: [
        "Document original",
        "Copie du document",
        "Identité du représentant",
        "Justificatif de l’entreprise si nécessaire",
      ],
    },
  ],

  processTitle: "Une authentification claire et préparée.",
  processDescription:
    "Le parcours vous aide à vérifier vos documents avant la présentation au service consulaire.",
  process: [
    {
      title: "Identifier le document",
      desc: "Déterminez le type de document à légaliser.",
      icon: FileText,
    },
    {
      title: "Préparer les copies",
      desc: "Rassemblez les originaux, copies et traductions si nécessaire.",
      icon: FileCheck2,
    },
    {
      title: "Vérification",
      desc: "Le service consulaire vérifie la recevabilité du document.",
      icon: Stamp,
    },
    {
      title: "Rendez-vous",
      desc: "Présentez le dossier lors de votre visite.",
      icon: CalendarDays,
    },
    {
      title: "Retrait",
      desc: "Récupérez le document une fois le traitement terminé.",
      icon: FileBadge2,
    },
  ],

  faqs: [
    {
      question: "Dois-je présenter l’original ?",
      answer:
        "Oui, il est généralement recommandé de présenter le document original accompagné d’une copie.",
    },
    {
      question: "Une traduction est-elle nécessaire ?",
      answer:
        "Cela dépend de la langue du document et de l’usage prévu. Une traduction peut être demandée.",
    },
    {
      question: "Puis-je légaliser un document académique ?",
      answer:
        "Oui, certains documents académiques peuvent faire l’objet d’une légalisation ou authentification.",
    },
    {
      question: "Dois-je prendre rendez-vous ?",
      answer:
        "Il est recommandé de vérifier les modalités du service avant de vous présenter.",
    },
  ],
};

export const etatCivilService = {
  slug: "etat-civil",
  badge: "Service état civil",
  title: "État civil & actes familiaux.",
  description:
    "Naissance, mariage, décès ou transcription : préparez votre démarche d’état civil auprès de l’Ambassade.",
  icon: FileBadge2,
  heroImage:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1800&q=90",
  appointmentPath: "/services/rendez-vous",
  contactPath: "/contact",

  situationsLabel: "Types d’actes",
  situationsTitle: "Quelle démarche d’état civil souhaitez-vous préparer ?",
  situationsDescription:
    "Sélectionnez votre situation pour consulter les documents principaux et les indications utiles.",

  situations: [
    {
      id: "birth",
      title: "Naissance",
      subtitle: "Déclaration ou transcription",
      desc: "Pour les démarches liées à la naissance d’un enfant.",
      icon: Baby,
      documents: [
        "Acte de naissance local",
        "Pièces d’identité des parents",
        "Preuve de nationalité si nécessaire",
        "Formulaire ou demande écrite",
      ],
    },
    {
      id: "marriage",
      title: "Mariage",
      subtitle: "Acte ou transcription",
      desc: "Pour les démarches liées au mariage ou à sa transcription.",
      icon: HeartHandshake,
      documents: [
        "Acte de mariage",
        "Pièces d’identité des époux",
        "Actes de naissance",
        "Justificatifs complémentaires si nécessaires",
      ],
    },
    {
      id: "death",
      title: "Décès",
      subtitle: "Déclaration ou acte",
      desc: "Pour les démarches liées au décès d’un citoyen haïtien.",
      icon: FileText,
      urgent: true,
      documents: [
        "Acte de décès",
        "Pièce d’identité du défunt si disponible",
        "Pièce d’identité du demandeur",
        "Informations familiales utiles",
      ],
    },
    {
      id: "family-document",
      title: "Document familial",
      subtitle: "Attestation ou orientation",
      desc: "Pour les demandes d’attestation ou informations familiales.",
      icon: FileBadge2,
      documents: [
        "Demande écrite",
        "Pièce d’identité",
        "Documents justificatifs",
        "Coordonnées du demandeur",
      ],
    },
  ],

  processTitle: "Un accompagnement pour vos actes familiaux.",
  processDescription:
    "Le service état civil vous aide à préparer les documents et informations liés aux actes familiaux.",
  process: [
    {
      title: "Identifier l’acte",
      desc: "Sélectionnez la démarche correspondant à votre situation familiale.",
      icon: FileText,
    },
    {
      title: "Préparer les preuves",
      desc: "Rassemblez les actes, identités et documents justificatifs.",
      icon: FileCheck2,
    },
    {
      title: "Orientation",
      desc: "Contactez le service consulaire en cas de situation particulière.",
      icon: Handshake,
    },
    {
      title: "Rendez-vous",
      desc: "Présentez votre demande auprès du service compétent.",
      icon: CalendarDays,
    },
    {
      title: "Suivi",
      desc: "Suivez le traitement jusqu’à la délivrance ou orientation finale.",
      icon: FileBadge2,
    },
  ],

  faqs: [
    {
      question: "Puis-je déclarer une naissance à l’Ambassade ?",
      answer:
        "Oui, selon votre situation. Préparez l’acte local et les pièces d’identité des parents.",
    },
    {
      question: "Quels documents sont nécessaires pour un mariage ?",
      answer:
        "Les pièces dépendent du type de demande, mais incluent généralement l’acte de mariage et les pièces d’identité.",
    },
    {
      question: "Que faire en cas de décès ?",
      answer:
        "Contactez rapidement l’Ambassade pour une orientation adaptée à la situation.",
    },
    {
      question: "Dois-je prendre rendez-vous ?",
      answer:
        "Il est recommandé de prendre rendez-vous ou de contacter le service avant de vous présenter.",
    },
  ],
};

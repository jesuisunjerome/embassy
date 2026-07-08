// import {
//   AlertTriangle,
//   ArrowLeft,
//   ArrowRight,
//   Baby,
//   CalendarDays,
//   CheckCircle2,
//   ClipboardCheck,
//   FileCheck2,
//   FileWarning,
//   Plane,
//   RefreshCcw,
//   ShieldAlert,
//   Sparkles,
// } from "lucide-react";
// import { useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { ProcessProgress } from "../../shared/ProcessProgress";

// const passportTypes = [
//   {
//     id: "first-time",
//     title: "Premier passeport",
//     subtitle: "Première demande",
//     desc: "Pour les citoyens haïtiens qui n’ont jamais obtenu de passeport.",
//     icon: Plane,
//     tone: "primary",
//     badge: "Recommandé",
//     documents: [
//       "Acte de naissance original",
//       "Pièce d’identité valide",
//       "Deux photos d’identité récentes",
//       "Justificatif de résidence",
//     ],
//   },
//   {
//     id: "expired",
//     title: "Passeport expiré",
//     subtitle: "Document arrivé à expiration",
//     desc: "Pour renouveler un passeport dont la date de validité est dépassée.",
//     icon: RefreshCcw,
//     tone: "blue",
//     documents: [
//       "Ancien passeport expiré",
//       "Acte de naissance",
//       "Pièce d’identité valide",
//       "Deux photos d’identité récentes",
//     ],
//   },
//   {
//     id: "damaged",
//     title: "Passeport détérioré",
//     subtitle: "Document abîmé ou illisible",
//     desc: "Pour remplacer un passeport mouillé, déchiré, brûlé ou difficile à lire.",
//     icon: FileWarning,
//     tone: "amber",
//     documents: [
//       "Passeport détérioré",
//       "Acte de naissance",
//       "Pièce d’identité valide",
//       "Explication de la détérioration",
//     ],
//   },
//   {
//     id: "lost",
//     title: "Passeport perdu",
//     subtitle: "Document introuvable",
//     desc: "Pour déclarer une perte et recevoir une orientation consulaire.",
//     icon: ShieldAlert,
//     tone: "secondary",
//     urgent: true,
//     documents: [
//       "Déclaration de perte",
//       "Copie du passeport si disponible",
//       "Pièce d’identité alternative",
//       "Acte de naissance",
//     ],
//   },
//   {
//     id: "stolen",
//     title: "Passeport volé",
//     subtitle: "Document déclaré volé",
//     desc: "Pour une situation de vol nécessitant une déclaration et une assistance.",
//     icon: AlertTriangle,
//     tone: "red",
//     urgent: true,
//     documents: [
//       "Déclaration de vol",
//       "Rapport ou preuve si disponible",
//       "Pièce d’identité alternative",
//       "Acte de naissance",
//     ],
//   },
//   {
//     id: "minor",
//     title: "Passeport mineur",
//     subtitle: "Demande pour enfant",
//     desc: "Pour les demandes concernant les enfants mineurs.",
//     icon: Baby,
//     tone: "purple",
//     documents: [
//       "Acte de naissance de l’enfant",
//       "Pièces d’identité des parents",
//       "Autorisation parentale",
//       "Photos d’identité de l’enfant",
//     ],
//   },
// ];

// const toneStyles = {
//   primary: "bg-primary text-white shadow-primary/25",
//   blue: "bg-blue-700 text-white shadow-blue-700/25",
//   amber: "bg-amber-500 text-white shadow-amber-500/25",
//   secondary: "bg-secondary text-white shadow-secondary/25",
//   red: "bg-red-600 text-white shadow-red-600/25",
//   purple: "bg-purple-700 text-white shadow-purple-700/25",
// };

// export const PassportWizardSection = () => {
//   const [step, setStep] = useState(1);
//   const [selectedType, setSelectedType] = useState(passportTypes[0]);
//   const [checkedDocs, setCheckedDocs] = useState([]);
//   const [selectedSlot, setSelectedSlot] = useState("");

//   const SelectedIcon = selectedType.icon;

//   const completion = useMemo(() => {
//     return Math.round(
//       (checkedDocs.length / selectedType.documents.length) * 100,
//     );
//   }, [checkedDocs, selectedType]);

//   const canContinueDocs = completion === 100;

//   const selectType = (type) => {
//     setSelectedType(type);
//     setCheckedDocs([]);
//     setSelectedSlot("");
//   };

//   const toggleDoc = (doc) => {
//     setCheckedDocs((prev) =>
//       prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc],
//     );
//   };

//   return (
//     <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-5 md:px-8 md:py-16">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(0,32,159,0.10),transparent_32%),radial-gradient(circle_at_88%_18%,rgba(210,16,52,0.10),transparent_30%)]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="overflow-hidden rounded-[2.25rem] border border-slate-100 bg-gradient-to-br from-white via-white to-slate-50 shadow-[0_30px_100px_rgba(15,23,42,.16)]">
//           <div className="grid gap-6 border-b border-slate-100 p-5 md:p-8 xl:grid-cols-[1fr_370px]">
//             <div>
//               <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white shadow-lg shadow-secondary/20">
//                 <Sparkles size={14} />
//                 Assistant passeport
//               </span>

//               <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-primary md:text-5xl">
//                 Préparez votre demande étape par étape.
//               </h2>

//               <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
//                 Sélectionnez votre situation, vérifiez vos documents et préparez
//                 votre rendez-vous consulaire avec un parcours clair et guidé.
//               </p>
//             </div>

//             <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-primary via-primary to-[#00185f] p-5 text-white shadow-2xl shadow-primary/25">
//               <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl" />
//               <div className="absolute -bottom-12 left-8 size-36 rounded-full bg-secondary/40 blur-2xl" />

//               <div className="relative">
//                 <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/45">
//                   République d’Haïti
//                 </p>

//                 <div className="mt-4 flex items-center gap-3">
//                   <div className="flex size-13 items-center justify-center rounded-2xl bg-white text-primary shadow-xl">
//                     <SelectedIcon size={24} />
//                   </div>

//                   <div>
//                     <p className="text-lg font-black">{selectedType.title}</p>
//                     <p className="text-sm text-white/65">
//                       {selectedType.subtitle}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-6">
//                   <div className="flex items-end justify-between">
//                     <p className="text-xs font-bold text-white/55">
//                       Dossier en préparation
//                     </p>
//                     <p className="text-4xl font-black">{completion}%</p>
//                   </div>

//                   <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
//                     <div
//                       className="h-full rounded-full bg-gradient-to-r from-white to-secondary transition-all duration-500"
//                       style={{ width: `${completion}%` }}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="border-b border-slate-100 px-4 py-3 md:px-8">
//             <ProcessProgress activeStep={step} />
//           </div>

//           <div className="p-5 md:p-8">
//             {step === 1 && (
//               <div className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {passportTypes.map((type) => {
//                     const Icon = type.icon;
//                     const active = selectedType.id === type.id;

//                     return (
//                       <button
//                         key={type.id}
//                         type="button"
//                         onClick={() => selectType(type)}
//                         className={`group rounded-[1.5rem] border p-5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
//                           active
//                             ? "border-primary/40 bg-gradient-to-br from-primary/10 to-white shadow-xl shadow-primary/15"
//                             : "border-slate-100 bg-white hover:border-primary/20"
//                         }`}>
//                         <div className="flex items-start gap-4">
//                           <div
//                             className={`flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-lg ${
//                               active
//                                 ? toneStyles[type.tone]
//                                 : "bg-slate-100 text-primary shadow-slate-200/60"
//                             }`}>
//                             <Icon size={23} />
//                           </div>

//                           <div className="min-w-0 flex-1">
//                             <div className="flex flex-wrap items-center gap-2">
//                               <h3 className="text-lg font-black text-primary">
//                                 {type.title}
//                               </h3>

//                               {type.badge && (
//                                 <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-md shadow-secondary/20">
//                                   {type.badge}
//                                 </span>
//                               )}

//                               {type.urgent && (
//                                 <span className="rounded-full bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
//                                   Urgent
//                                 </span>
//                               )}
//                             </div>

//                             <p className="mt-1 text-sm font-bold text-slate-500">
//                               {type.subtitle}
//                             </p>

//                             <p className="mt-3 text-sm leading-7 text-slate-600">
//                               {type.desc}
//                             </p>
//                           </div>

//                           <div
//                             className={`mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border ${
//                               active
//                                 ? "border-primary bg-primary text-white"
//                                 : "border-slate-200 text-transparent"
//                             }`}>
//                             <CheckCircle2 size={16} />
//                           </div>
//                         </div>
//                       </button>
//                     );
//                   })}
//                 </div>

//                 <div className="rounded-[1.75rem] border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-5 shadow-lg shadow-slate-900/5">
//                   <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
//                     Documents principaux
//                   </p>

//                   <h3 className="mt-3 text-2xl font-black text-primary">
//                     {selectedType.title}
//                   </h3>

//                   <p className="mt-3 text-sm leading-7 text-slate-600">
//                     {selectedType.desc}
//                   </p>

//                   <div className="mt-5 grid gap-3">
//                     {selectedType.documents.map((doc) => (
//                       <div
//                         key={doc}
//                         className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
//                         <CheckCircle2
//                           size={18}
//                           className="shrink-0 text-secondary"
//                         />
//                         <p className="text-sm font-bold text-slate-700">
//                           {doc}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {step === 2 && (
//               <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
//                 <div>
//                   <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
//                     Checklist
//                   </p>

//                   <h3 className="mt-3 text-3xl font-black text-primary">
//                     Cochez les documents déjà prêts.
//                   </h3>

//                   <div className="mt-7 grid gap-3">
//                     {selectedType.documents.map((doc) => {
//                       const checked = checkedDocs.includes(doc);

//                       return (
//                         <button
//                           key={doc}
//                           type="button"
//                           onClick={() => toggleDoc(doc)}
//                           className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
//                             checked
//                               ? "border-primary bg-gradient-to-r from-primary/10 to-white shadow-md shadow-primary/10"
//                               : "border-slate-100 bg-white hover:border-primary/20"
//                           }`}>
//                           <div
//                             className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
//                               checked
//                                 ? "bg-primary text-white"
//                                 : "bg-slate-100 text-slate-300"
//                             }`}>
//                             <CheckCircle2 size={18} />
//                           </div>

//                           <p className="text-sm font-bold text-slate-700">
//                             {doc}
//                           </p>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div className="rounded-[1.75rem] bg-gradient-to-br from-primary via-primary to-[#00185f] p-6 text-white shadow-2xl shadow-primary/20">
//                   <ClipboardCheck size={38} className="text-white/70" />

//                   <h3 className="mt-5 text-3xl font-black">Préparation</h3>

//                   <p className="mt-3 text-sm leading-7 text-white/70">
//                     Votre dossier est complété à :
//                   </p>

//                   <p className="mt-6 text-7xl font-black">{completion}%</p>

//                   <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
//                     <div
//                       className="h-full rounded-full bg-gradient-to-r from-white to-secondary transition-all"
//                       style={{ width: `${completion}%` }}
//                     />
//                   </div>

//                   {!canContinueDocs && (
//                     <p className="mt-4 text-xs font-bold text-white/65">
//                       Cochez tous les documents pour continuer.
//                     </p>
//                   )}
//                 </div>
//               </div>
//             )}

//             {step === 3 && (
//               <div className="rounded-[1.75rem] border border-primary/10 bg-gradient-to-br from-primary/10 via-white to-white p-8 text-center shadow-lg">
//                 <FileCheck2 size={58} className="mx-auto text-primary" />

//                 <h3 className="mt-6 text-4xl font-black text-primary">
//                   Votre dossier semble prêt.
//                 </h3>

//                 <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
//                   Cette pré-validation ne remplace pas la vérification
//                   officielle, mais elle vous aide à arriver mieux préparé.
//                 </p>
//               </div>
//             )}

//             {step === 4 && (
//               <div>
//                 <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
//                   Créneaux disponibles
//                 </p>

//                 <h3 className="mt-3 text-3xl font-black text-primary md:text-4xl">
//                   Choisissez une heure indicative.
//                 </h3>

//                 <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//                   {["09:00", "10:30", "12:00", "14:00"].map((hour) => (
//                     <button
//                       key={hour}
//                       type="button"
//                       onClick={() => {
//                         setSelectedSlot(hour);
//                         setStep(5);
//                       }}
//                       className={`rounded-2xl px-6 py-5 text-lg font-black transition ${
//                         selectedSlot === hour
//                           ? "bg-primary text-white"
//                           : "border border-primary/15 bg-white text-primary hover:bg-primary hover:text-white"
//                       }`}>
//                       {hour}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {step === 5 && (
//               <div className="rounded-[1.75rem] bg-gradient-to-br from-primary via-primary to-[#00185f] p-8 text-center text-white shadow-2xl shadow-primary/20">
//                 <CheckCircle2 size={64} className="mx-auto" />

//                 <h3 className="mt-6 text-4xl font-black">
//                   Votre demande est prête à finaliser.
//                 </h3>

//                 <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70">
//                   Type de demande : <strong>{selectedType.title}</strong>
//                   {selectedSlot && (
//                     <>
//                       <br />
//                       Créneau indicatif sélectionné :{" "}
//                       <strong>{selectedSlot}</strong>
//                     </>
//                   )}
//                 </p>
//               </div>
//             )}
//           </div>

//           <div className="flex flex-col gap-3 border-t border-slate-100 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
//             <button
//               type="button"
//               onClick={() => setStep((prev) => Math.max(1, prev - 1))}
//               disabled={step === 1}
//               className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-black text-primary shadow-sm disabled:cursor-not-allowed disabled:opacity-40">
//               <ArrowLeft size={17} />
//               Retour
//             </button>

//             {step < 5 ? (
//               <button
//                 type="button"
//                 onClick={() => setStep((prev) => Math.min(5, prev + 1))}
//                 disabled={step === 2 && !canContinueDocs}
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-4 text-sm font-black text-white shadow-xl shadow-primary/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40">
//                 {step === 1 && "Continuer vers documents"}
//                 {step === 2 && "Valider les documents"}
//                 {step === 3 && "Passer au rendez-vous"}
//                 {step === 4 && "Continuer"}
//                 <ArrowRight size={18} />
//               </button>
//             ) : (
//               <Link
//                 to="/services/rendez-vous"
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-4 text-sm font-black text-white shadow-xl shadow-primary/20">
//                 Continuer vers le rendez-vous officiel
//                 <CalendarDays size={18} />
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  CalendarDays,
  CheckCircle2,
  FileWarning,
  Plane,
  RefreshCcw,
  ShieldAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ProcessProgress } from "../../shared/ProcessProgress";

const passportTypes = [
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
    details: [
      "Présence du demandeur requise",
      "Documents originaux recommandés",
    ],
  },
  {
    id: "expired",
    title: "Passeport expiré",
    subtitle: "Document arrivé à expiration",
    desc: "Pour renouveler un passeport dont la date de validité est dépassée.",
    icon: RefreshCcw,
    documents: [
      "Ancien passeport expiré",
      "Acte de naissance",
      "Pièce d’identité valide",
      "Deux photos d’identité récentes",
    ],
    details: [
      "Ancien passeport requis",
      "Vérification de l’identité nécessaire",
    ],
  },
  {
    id: "damaged",
    title: "Passeport détérioré",
    subtitle: "Document abîmé ou illisible",
    desc: "Pour remplacer un passeport mouillé, déchiré, brûlé ou difficile à lire.",
    icon: FileWarning,
    documents: [
      "Passeport détérioré",
      "Acte de naissance",
      "Pièce d’identité valide",
      "Explication de la détérioration",
    ],
    details: [
      "Le document abîmé doit être présenté",
      "Une explication peut être demandée",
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
    details: ["Déclaration obligatoire", "Contact consulaire recommandé"],
  },
  {
    id: "stolen",
    title: "Passeport volé",
    subtitle: "Document déclaré volé",
    desc: "Pour une situation de vol nécessitant une déclaration et une assistance.",
    icon: AlertTriangle,
    urgent: true,
    documents: [
      "Déclaration de vol",
      "Rapport ou preuve si disponible",
      "Pièce d’identité alternative",
      "Acte de naissance",
    ],
    details: [
      "Déclaration de vol recommandée",
      "Traitement prioritaire selon situation",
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
    details: [
      "Autorisation parentale requise",
      "Présence des parents possible",
    ],
  },
];

const days = [
  { day: "04", status: "available" },
  { day: "05", status: "limited" },
  { day: "06", status: "selected" },
  { day: "07", status: "limited" },
  { day: "08", status: "available" },
  { day: "09", status: "closed" },
  { day: "10", status: "closed" },
  { day: "11", status: "available" },
  { day: "12", status: "available" },
  { day: "13", status: "available" },
  { day: "14", status: "limited" },
  { day: "15", status: "available" },
  { day: "16", status: "closed" },
  { day: "17", status: "closed" },
];

const slots = ["09:00", "10:30", "13:00", "15:30"];

export const PassportWizardSection = () => {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState(passportTypes[0]);
  const [checkedDocs, setCheckedDocs] = useState([]);
  const [selectedDay, setSelectedDay] = useState("06");
  const [selectedSlot, setSelectedSlot] = useState("10:30");

  const completion = useMemo(() => {
    return Math.round(
      (checkedDocs.length / selectedType.documents.length) * 100,
    );
  }, [checkedDocs, selectedType]);

  const canContinueDocs = completion === 100;
  const SelectedIcon = selectedType.icon;

  const selectType = (type) => {
    setSelectedType(type);
    setCheckedDocs([]);
    setStep(1);
  };

  const toggleDoc = (doc) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc],
    );
  };

  return (
    <section className="bg-[#F5F7FB] px-4 py-10 sm:px-5 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_20px_70px_rgba(15,23,42,0.08)] md:p-6">
          <ProcessProgress activeStep={step} />

          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-secondary">
                Service consulaire officiel
              </p>

              <h2 className="mt-3 text-3xl font-black text-primary md:text-5xl">
                Assistant de demande de passeport
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                Suivez le parcours guidé pour identifier votre type de demande,
                vérifier vos documents et préparer votre rendez-vous.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:w-[320px]">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                Demande actuelle
              </p>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-white">
                  <SelectedIcon size={21} />
                </div>

                <div>
                  <p className="font-black text-primary">
                    {selectedType.title}
                  </p>
                  <p className="text-sm text-slate-500">
                    {selectedType.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {step === 1 && (
            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
              <div>
                <h3 className="text-2xl font-black text-primary">
                  Sélectionnez votre service
                </h3>

                <div className="mt-5 grid gap-3">
                  {passportTypes.map((type) => {
                    const Icon = type.icon;
                    const active = selectedType.id === type.id;

                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => selectType(type)}
                        className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-primary bg-primary/5 shadow-sm"
                            : "border-slate-200 bg-white hover:border-primary/30"
                        }`}>
                        <div
                          className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-primary text-white"
                              : "bg-slate-100 text-primary"
                          }`}>
                          <Icon size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-black text-primary">
                              {type.title}
                            </p>

                            {type.badge && (
                              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black uppercase text-amber-700">
                                {type.badge}
                              </span>
                            )}

                            {type.urgent && (
                              <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-black uppercase text-red-700">
                                Urgent
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-slate-500">{type.desc}</p>
                        </div>

                        <span
                          className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? "border-primary bg-primary text-white"
                              : "border-slate-300"
                          }`}>
                          {active && <CheckCircle2 size={14} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <aside className="rounded-2xl bg-slate-50 p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-secondary">
                  Détails du service
                </p>

                <h3 className="mt-3 text-2xl font-black text-primary">
                  {selectedType.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  {selectedType.desc}
                </p>

                <div className="mt-5 space-y-3">
                  {selectedType.details.map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 rounded-xl bg-white p-3 text-sm font-bold text-slate-600">
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-secondary"
                      />
                      {item}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-black text-white">
                  Continuer
                  <ArrowRight size={17} />
                </button>
              </aside>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
              <div>
                <h3 className="text-2xl font-black text-primary">
                  Documents requis
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Cochez les documents que vous avez déjà préparés.
                </p>

                <div className="mt-5 space-y-3">
                  {selectedType.documents.map((doc) => {
                    const checked = checkedDocs.includes(doc);

                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => toggleDoc(doc)}
                        className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                          checked
                            ? "border-primary bg-primary/5"
                            : "border-slate-200 bg-white hover:border-primary/30"
                        }`}>
                        <div
                          className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                            checked
                              ? "bg-primary text-white"
                              : "bg-slate-100 text-slate-400"
                          }`}>
                          <CheckCircle2 size={18} />
                        </div>

                        <p className="text-sm font-bold text-slate-600">
                          {doc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <aside className="rounded-2xl bg-primary p-6 text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/50">
                  Pré-validation
                </p>

                <h3 className="mt-3 text-2xl font-black">Checklist</h3>

                <p className="mt-2 text-sm leading-7 text-white/70">
                  Votre dossier est complété à :
                </p>

                <p className="mt-5 text-6xl font-black">{completion}%</p>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-white transition-all"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  disabled={!canContinueDocs}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 text-sm font-black text-primary disabled:cursor-not-allowed disabled:opacity-40">
                  Valider
                  <ArrowRight size={17} />
                </button>
              </aside>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-2xl font-black text-primary">
                    Novembre 2026
                  </h3>
                  <span className="text-xs font-black text-secondary">
                    Disponibilités
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black uppercase text-slate-400">
                  {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(
                    (d) => (
                      <span key={d}>{d}</span>
                    ),
                  )}
                </div>

                <div className="mt-3 grid grid-cols-7 gap-2">
                  {days.map((item) => {
                    const selected = selectedDay === item.day;

                    return (
                      <button
                        key={item.day}
                        type="button"
                        onClick={() =>
                          item.status !== "closed" && setSelectedDay(item.day)
                        }
                        disabled={item.status === "closed"}
                        className={`rounded-xl py-4 text-sm font-black transition ${
                          selected
                            ? "bg-primary text-white"
                            : item.status === "available"
                              ? "bg-emerald-50 text-emerald-700"
                              : item.status === "limited"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-slate-100 text-slate-300"
                        }`}>
                        {item.day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <aside className="rounded-2xl bg-primary p-6 text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/50">
                  Rendez-vous sélectionné
                </p>

                <h3 className="mt-3 text-2xl font-black">
                  Mercredi {selectedDay}
                </h3>

                <p className="mt-2 text-sm text-white/70">
                  Choisissez un créneau disponible.
                </p>

                <div className="mt-6 space-y-3">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`w-full rounded-xl px-4 py-3 text-sm font-black transition ${
                        selectedSlot === slot
                          ? "bg-white text-primary"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}>
                      {slot}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 text-sm font-black text-primary">
                  Confirmer
                  <ArrowRight size={17} />
                </button>
              </aside>
            </div>
          )}

          {step === 4 && (
            <div className="rounded-2xl bg-primary p-8 text-center text-white">
              <CheckCircle2 size={64} className="mx-auto" />

              <h3 className="mt-6 text-4xl font-black">
                Demande prête à finaliser.
              </h3>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70">
                Type de demande : <strong>{selectedType.title}</strong>
                <br />
                Rendez-vous indicatif :{" "}
                <strong>
                  Novembre {selectedDay}, {selectedSlot}
                </strong>
              </p>

              <Link
                to="/services/rendez-vous"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black text-primary">
                Continuer vers le rendez-vous officiel
                <CalendarDays size={18} />
              </Link>
            </div>
          )}

          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((prev) => Math.max(1, prev - 1))}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-primary">
              <ArrowLeft size={17} />
              Retour
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

// import {
//   AlertTriangle,
//   ArrowUpRight,
//   CalendarDays,
//   CheckCircle2,
//   Clock3,
//   FileSearch,
//   ShieldCheck,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { servicesNavigation } from "../../helpers/data/navigation";
// import { StatusTrackerSection } from "../../components/sections/services/StatusTrackerSection";

// const heroImage =
//   "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90";

// const colorStyles = {
//   primary: "bg-primary/10 text-primary",
//   secondary: "bg-secondary/10 text-secondary",
//   slate: "bg-slate-100 text-slate-600",
// };

// const processingTimes = [
//   { label: "Passeport standard", time: "4–6 semaines" },
//   { label: "Visa", time: "5–10 jours" },
//   { label: "Légalisation", time: "Selon dossier" },
// ];

// export const ServicesPage = () => {
//   const mainService = servicesNavigation[0];
//   const MainIcon = mainService.icon;

//   return (
//     <>
//       <section className="relative overflow-hidden bg-primary px-5 py-28 text-white md:px-8">
//         <img
//           src={heroImage}
//           alt="Services consulaires"
//           className="absolute inset-0 h-full w-full object-cover opacity-35"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />
//         <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="max-w-4xl">
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-white">
//               Portail officiel
//             </span>

//             <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight md:text-6xl">
//               Services consulaires
//             </h1>

//             <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
//               Retrouvez les démarches officielles de l’Ambassade d’Haïti au
//               Mexique : passeport, visa, état civil, légalisations, rendez-vous
//               et assistance consulaire.
//             </p>

//             <div className="mt-10 flex flex-col gap-3 sm:flex-row">
//               <Link
//                 to="/services/rendez-vous"
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
//                 <CalendarDays size={18} />
//                 Prendre rendez-vous
//               </Link>

//               <Link
//                 to="/urgences"
//                 className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
//                 <AlertTriangle size={18} />
//                 Urgence consulaire
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_360px]">
//           <div>
//             <div className="mb-10">
//               <span className="text-[10px] bg-secondary px-4 py-2 font-black rounded-full tracking-widest text-white">
//                 Catalogue consulaire
//               </span>

//               <h2 className="mt-4 text-2xl font-black tracking-tight text-primary md:text-4xl">
//                 Choisissez votre démarche.
//               </h2>
//             </div>

//             <div className="grid gap-6">
//               <Link
//                 to={mainService.path}
//                 className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
//                 <div className="grid md:grid-cols-[0.9fr_1.1fr]">
//                   <div className="relative min-h-[300px] bg-primary">
//                     <img
//                       src="https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&w=900&q=90"
//                       alt={mainService.label}
//                       className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
//                     <span className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-xs font-black text-primary">
//                       Service principal
//                     </span>
//                   </div>

//                   <div className="p-8 md:p-10">
//                     <div className="mb-7 flex size-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
//                       <MainIcon size={30} />
//                     </div>

//                     <h3 className="text-3xl font-black text-primary">
//                       {mainService.label}
//                     </h3>

//                     <p className="mt-5 text-sm leading-8 text-slate-500 md:text-base">
//                       {mainService.description} Informations, conditions,
//                       documents requis et orientation officielle pour préparer
//                       votre demande auprès de l’Ambassade.
//                     </p>

//                     <div className="mt-8 flex flex-wrap gap-3">
//                       {["Documents requis", "Procédure", "Rendez-vous"].map(
//                         (item) => (
//                           <span
//                             key={item}
//                             className="rounded-full bg-slate-100 px-4 py-2 text-xs font-black text-slate-600">
//                             {item}
//                           </span>
//                         ),
//                       )}
//                     </div>

//                     <div className="mt-8 inline-flex items-center gap-2 text-sm font-black text-secondary">
//                       Commencer la démarche
//                       <ArrowUpRight
//                         size={18}
//                         className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </Link>

//               <div className="grid gap-5 md:grid-cols-2">
//                 {servicesNavigation.slice(1).map((service) => {
//                   const Icon = service.icon;

//                   return (
//                     <Link
//                       key={service.path}
//                       to={service.path}
//                       className="group rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
//                       <div
//                         className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
//                           colorStyles[service.color] || colorStyles.primary
//                         }`}>
//                         <Icon size={26} />
//                       </div>

//                       <h3 className="text-2xl font-black text-primary">
//                         {service.label}
//                       </h3>

//                       <p className="mt-4 text-sm leading-7 text-slate-500">
//                         {service.description}
//                       </p>

//                       <div className="mt-7 inline-flex items-center gap-2 text-sm font-black text-secondary">
//                         Consulter
//                         <ArrowUpRight
//                           size={17}
//                           className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//                         />
//                       </div>
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           <aside className="space-y-6">
//             {/* DISPONIBILITÉS */}
//             <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
//                   <CalendarDays size={23} />
//                 </div>

//                 <div>
//                   <h3 className="font-black text-primary">Disponibilités</h3>
//                   <p className="text-sm text-slate-500">
//                     Créneaux consulaires disponibles
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                   <span className="text-sm font-bold text-slate-600">
//                     Demain · 14 Nov
//                   </span>

//                   <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-black text-red-700">
//                     2 places
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                   <span className="text-sm font-bold text-slate-600">
//                     Lundi · 18 Nov
//                   </span>

//                   <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-black text-primary">
//                     5 places
//                   </span>
//                 </div>
//               </div>

//               <Link
//                 to="/services/rendez-vous"
//                 className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-black text-white transition hover:bg-primary/90">
//                 Voir le calendrier
//                 <ArrowUpRight size={17} />
//               </Link>
//             </div>

//             {/* SUIVI CONSULAIRE */}
//             <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
//               <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/10" />

//               <div className="relative">
//                 <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
//                   <FileSearch size={23} />
//                 </div>

//                 <h3 className="text-xl font-black text-primary">
//                   Suivi Consulaire
//                 </h3>

//                 <p className="mt-2 text-sm font-bold text-slate-500">
//                   Vérifiez l’état de votre dossier directement en ligne.
//                 </p>

//                 <p className="mt-4 text-sm leading-7 text-slate-500">
//                   Consultez en temps réel l’évolution de vos démarches
//                   consulaires sans quitter cette plateforme sécurisée.
//                 </p>

//                 <Link
//                   to="/services/suivi"
//                   className="mt-6 inline-flex items-center gap-2 text-sm font-black text-secondary">
//                   Suivre mon dossier
//                   <ArrowUpRight size={17} />
//                 </Link>
//               </div>
//             </div>

//             {/* URGENCE */}
//             <div className="rounded-2xl bg-secondary p-6 text-white shadow-sm">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-secondary">
//                   <ShieldCheck size={23} />
//                 </div>

//                 <div>
//                   <h3 className="font-black">Urgence consulaire</h3>
//                   <p className="text-sm text-white/70">
//                     Assistance prioritaire
//                   </p>
//                 </div>
//               </div>

//               <p className="text-sm leading-7 text-white/80">
//                 Pour les citoyens haïtiens en situation grave : perte de
//                 documents, hospitalisation, arrestation ou assistance urgente.
//               </p>

//               <Link
//                 to="/urgences"
//                 className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-secondary transition hover:bg-slate-100">
//                 Obtenir de l’aide
//                 <ArrowUpRight size={17} />
//               </Link>
//             </div>

//             {/* DÉLAIS */}
//             <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
//                   <Clock3 size={23} />
//                 </div>

//                 <div>
//                   <h3 className="font-black text-primary">Délais indicatifs</h3>
//                   <p className="text-sm text-slate-500">
//                     Selon le type de dossier
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 {processingTimes.map((item) => (
//                   <div
//                     key={item.label}
//                     className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                     <span className="text-sm font-bold text-slate-600">
//                       {item.label}
//                     </span>

//                     <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-500 ring-1 ring-slate-100">
//                       {item.time}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </aside>
//         </div>
//       </section>

//       <StatusTrackerSection />
//     </>
//   );
// };

import { PopularServicesSection } from "../../components/sections/services/PopularServicesSection";
import { RequiredDocumentsSection } from "../../components/sections/services/RequiredDocumentsSection";
import { ServicesCTASection } from "../../components/sections/services/ServicesCTASection";
import { ServicesDirectorySection } from "../../components/sections/services/ServicesDirectorySection";
import { ServicesHeroSection } from "../../components/sections/services/ServicesHeroSection";
import { ServicesProcessSection } from "../../components/sections/services/ServicesProcessSection";
import { ServicesTrustSection } from "../../components/sections/services/ServicesTrustSection";
import { StatusTrackerSection } from "../../components/sections/services/StatusTrackerSection";
import { ContactInfoSection } from "../../components/sections/shared/ContactInfoSection";

export const ServicesPage = () => {
  return (
    <>
      <ServicesHeroSection />
      <ServicesProcessSection />
      <RequiredDocumentsSection />
      <ServicesDirectorySection />
      {/* <StatusTrackerSection /> */}
      <ServicesTrustSection />
      <ContactInfoSection />
      {/* <PopularServicesSection /> */}
      {/* <ServicesCTASection /> */}
    </>
  );
};

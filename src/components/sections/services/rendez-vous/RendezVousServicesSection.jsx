// import { ArrowRight, FileBadge2, IdCard, Plane, Stamp } from "lucide-react";
// import { useState } from "react";

// const services = [
//   {
//     id: "passeport",
//     title: "Passeport",
//     desc: "Première demande, renouvellement, perte, vol ou document détérioré.",
//     icon: Plane,
//     documents: ["Pièce d’identité", "Acte de naissance", "Photos", "Copies"],
//   },
//   {
//     id: "visa",
//     title: "Visa",
//     desc: "Demande de visa, orientation ou vérification des conditions.",
//     icon: IdCard,
//     documents: ["Passeport valide", "Formulaire", "Justificatifs", "Photos"],
//   },
//   {
//     id: "legalisation",
//     title: "Légalisation",
//     desc: "Authentification de documents, actes ou procurations.",
//     icon: Stamp,
//     documents: [
//       "Document original",
//       "Copie",
//       "Pièce d’identité",
//       "Traduction si nécessaire",
//     ],
//   },
//   {
//     id: "etat-civil",
//     title: "État civil",
//     desc: "Naissance, mariage, décès ou documents familiaux.",
//     icon: FileBadge2,
//     documents: ["Acte concerné", "Pièce d’identité", "Justificatifs", "Copies"],
//   },
// ];

// export const RendezVousServicesSection = ({ onServiceSelect }) => {
//   const [selectedService, setSelectedService] = useState(services[0]);
//   const SelectedIcon = selectedService.icon;

//   const handleShowCalendar = () => {
//     onServiceSelect?.(selectedService);

//     requestAnimationFrame(() => {
//       document
//         .getElementById("calendrier")
//         ?.scrollIntoView({ behavior: "smooth", block: "start" });
//     });
//   };

//   return (
//     <section
//       id="prendre-rendez-vous"
//       className="relative scroll-mt-28 overflow-hidden bg-white px-5 py-24 md:px-8">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
//           <div>
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               Choisir un service
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
//               Pour quelle démarche souhaitez-vous prendre rendez-vous ?
//             </h2>
//           </div>

//           <p className="max-w-2xl text-base leading-8 text-slate-600">
//             Sélectionnez le service concerné afin de préparer les documents
//             principaux avant votre visite.
//           </p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-[1fr_390px]">
//           <div className="grid gap-4 sm:grid-cols-2">
//             {services.map((item) => {
//               const Icon = item.icon;
//               const active = selectedService.id === item.id;

//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => setSelectedService(item)}
//                   className={`group rounded-[2rem] border p-6 text-left transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
//                     active
//                       ? "border-primary bg-primary text-white shadow-2xl shadow-primary/20"
//                       : "border-slate-100 bg-white hover:border-primary/20"
//                   }`}>
//                   <div
//                     className={`mb-6 flex size-14 items-center justify-center rounded-2xl ${
//                       active
//                         ? "bg-white text-primary"
//                         : "bg-primary/10 text-primary"
//                     }`}>
//                     <Icon size={25} />
//                   </div>

//                   <h3
//                     className={`text-2xl font-black ${
//                       active ? "text-white" : "text-primary"
//                     }`}>
//                     {item.title}
//                   </h3>

//                   <p
//                     className={`mt-4 text-sm leading-7 ${
//                       active ? "text-white/75" : "text-slate-500"
//                     }`}>
//                     {item.desc}
//                   </p>
//                 </button>
//               );
//             })}
//           </div>

//           <aside className="overflow-hidden rounded-[2.5rem] bg-slate-950 text-white shadow-2xl">
//             <div className="bg-primary p-8">
//               <div className="flex size-16 items-center justify-center rounded-3xl bg-white text-primary">
//                 <SelectedIcon size={28} />
//               </div>

//               <h3 className="mt-6 text-3xl font-black">
//                 {selectedService.title}
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-white/75">
//                 {selectedService.desc}
//               </p>
//             </div>

//             <div className="p-7">
//               <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">
//                 À préparer
//               </p>

//               <div className="mt-5 space-y-3">
//                 {selectedService.documents.map((doc) => (
//                   <div
//                     key={doc}
//                     className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
//                     <ArrowRight
//                       size={18}
//                       className="mt-0.5 shrink-0 text-secondary"
//                     />

//                     <p className="text-sm font-bold leading-6 text-white/75">
//                       {doc}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <button
//                 type="button"
//                 onClick={handleShowCalendar}
//                 className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100 cursor-pointer">
//                 Voir les créneaux
//                 <ArrowRight size={18} />
//               </button>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </section>
//   );
// };

import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

export const RendezVousServicesSection = ({ services, onServiceSelect }) => {
  return (
    <section
      id="prendre-rendez-vous"
      className="relative scroll-mt-28 overflow-hidden bg-white px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-lg shadow-secondary/20">
              Choisir un service
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Sélectionnez le service concerné.
            </h2>
          </div>

          <p className="md:text-base text-sm leading-8 text-slate-600">
            Choisissez la démarche que vous souhaitez effectuer. Vous serez
            ensuite dirigé vers le calendrier pour sélectionner une date et un
            créneau disponible.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => onServiceSelect(service)}
                className="group overflow-hidden rounded-3xl border border-slate-100 bg-white text-left shadow-sm transition duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl">
                <div className="relative bg-primary p-6 text-white">
                  <div className="absolute -right-10 -top-10 size-28 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative flex size-14 items-center justify-center rounded-2xl bg-white text-primary shadow-xl">
                    <Icon size={25} />
                  </div>

                  <h3 className="relative mt-6 text-2xl font-black">
                    {service.badge.replace("Service ", "")}
                  </h3>

                  <p className="relative mt-3 line-clamp-3 text-[13px] leading-7 text-white/70">
                    {service.description}
                  </p>
                </div>

                <div className="p-6">
                  <div className="grid gap-3">
                    {service.situations.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-xl bg-[#F7F8FB] p-3">
                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-secondary"
                        />
                        <p className="text-[13px] font-bold text-slate-600">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between rounded-2xl bg-primary/5 p-4">
                    <div>
                      <p className="text-[9.5px] font-black uppercase tracking-[0.18em] text-primary">
                        Calendrier
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-slate-500">
                        Choisir un créneau
                      </p>
                    </div>

                    <div className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
                      <ArrowRight size={15} />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl bg-[#F7F8FB] p-6">
            <CalendarDays size={28} className="text-primary" />
            <h3 className="mt-4 text-xl font-black text-primary">
              Créneau disponible
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Sélectionnez une date ouverte et une heure disponible.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F7F8FB] p-6">
            <FileCheck2 size={28} className="text-primary" />
            <h3 className="mt-4 text-xl font-black text-primary">
              Documents prêts
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Préparez les originaux, copies et justificatifs nécessaires.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F7F8FB] p-6">
            <ShieldCheck size={28} className="text-primary" />
            <h3 className="mt-4 text-xl font-black text-primary">
              Folio de suivi
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Une confirmation avec folio sera générée après validation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

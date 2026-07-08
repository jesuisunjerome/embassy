// import { ArrowRight, CheckCircle2 } from "lucide-react";
// import { Link } from "react-router-dom";

// export const ServiceSituationSection = ({
//   service,
//   selectedSituation,
//   setSelectedSituation,
// }) => {
//   const SelectedIcon = selectedSituation.icon;

//   return (
//     <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
//           <div>
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               {service.situationsLabel}
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
//               {service.situationsTitle}
//             </h2>
//           </div>

//           <p className="max-w-2xl text-base leading-8 text-slate-600">
//             {service.situationsDescription}
//           </p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-[1fr_390px]">
//           {/* LEFT */}
//           <div className="grid gap-4 sm:grid-cols-2">
//             {service.situations.map((item) => {
//               const Icon = item.icon;
//               const active = selectedSituation.id === item.id;

//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => setSelectedSituation(item)}
//                   className={`group rounded-[2rem] border p-6 text-left transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
//                     active
//                       ? "border-primary bg-primary text-white shadow-2xl shadow-primary/20"
//                       : "border-slate-100 bg-white hover:border-primary/20"
//                   }`}>
//                   <div className="flex items-start gap-4">
//                     <div
//                       className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${
//                         active
//                           ? "bg-white text-primary"
//                           : item.urgent
//                             ? "bg-secondary/10 text-secondary"
//                             : "bg-primary/10 text-primary"
//                       }`}>
//                       <Icon size={25} />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <div className="flex flex-wrap items-center gap-2">
//                         <h3
//                           className={`text-xl font-black ${
//                             active ? "text-white" : "text-primary"
//                           }`}>
//                           {item.title}
//                         </h3>

//                         {item.badge && (
//                           <span
//                             className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
//                               active
//                                 ? "bg-white/15 text-white"
//                                 : "bg-secondary/10 text-secondary"
//                             }`}>
//                             {item.badge}
//                           </span>
//                         )}

//                         {item.urgent && (
//                           <span
//                             className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
//                               active
//                                 ? "bg-white/15 text-white"
//                                 : "bg-red-50 text-red-600"
//                             }`}>
//                             Urgent
//                           </span>
//                         )}
//                       </div>

//                       <p
//                         className={`mt-1 text-sm font-bold ${
//                           active ? "text-white/65" : "text-slate-400"
//                         }`}>
//                         {item.subtitle}
//                       </p>

//                       <p
//                         className={`mt-3 text-sm leading-7 ${
//                           active ? "text-white/75" : "text-slate-500"
//                         }`}>
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 </button>
//               );
//             })}
//           </div>

//           {/* RIGHT PANEL */}
//           <aside className="overflow-hidden rounded-[2.5rem] bg-slate-950 text-white shadow-2xl">
//             <div className="bg-primary p-8">
//               <div className="flex size-16 items-center justify-center rounded-3xl bg-white text-primary">
//                 <SelectedIcon size={28} />
//               </div>

//               <h3 className="mt-6 text-3xl font-black">
//                 {selectedSituation.title}
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-white/75">
//                 {selectedSituation.desc}
//               </p>
//             </div>

//             <div className="p-7">
//               <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">
//                 Documents principaux
//               </p>

//               <div className="mt-5 space-y-3">
//                 {selectedSituation.documents.map((doc) => (
//                   <div
//                     key={doc}
//                     className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
//                     <CheckCircle2
//                       size={18}
//                       className="mt-0.5 shrink-0 text-secondary"
//                     />

//                     <p className="text-sm font-bold leading-6 text-white/75">
//                       {doc}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <Link
//                 to={service.appointmentPath}
//                 className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
//                 Prendre rendez-vous
//                 <ArrowRight size={18} />
//               </Link>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </section>
//   );
// };

// import {
//   ArrowRight,
//   CheckCircle2,
//   FileCheck2,
//   Info,
//   ShieldCheck,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// export const ServiceSituationSection = ({
//   service,
//   selectedSituation,
//   setSelectedSituation,
// }) => {
//   const SelectedIcon = selectedSituation.icon;

//   return (
//     <section className="relative overflow-hidden bg-[#f1f1f1] px-5 py-20 md:px-8">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="mb-12 mx-auto max-w-3xl text-center">
//           <div>
//             <span className="inline-flex mb-5 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-lg shadow-secondary/20">
//               {service.situationsLabel}
//             </span>

//             <h2 className="text-2xl mb-3 font-black leading-tight tracking-tight text-primary md:text-4xl">
//               {service.situationsTitle}
//             </h2>
//           </div>

//           <p className="md:text-lg text-sm leading-8 text-slate-600">
//             {service.situationsDescription}
//           </p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
//           <div className="grid gap-4 sm:grid-cols-2">
//             {service.situations.map((item) => {
//               const Icon = item.icon;
//               const active = selectedSituation.id === item.id;

//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => setSelectedSituation(item)}
//                   className={`group relative overflow-hidden rounded-3xl border p-6 text-left transition duration-500 hover:-translate-y-1 hover:shadow-2xl cursor-pointer ${
//                     active
//                       ? "border-primary bg-primary text-white shadow-2xl shadow-primary/20"
//                       : "border-slate-200 bg-white hover:border-primary/20"
//                   }`}>
//                   <div
//                     className={`absolute -right-10 -top-10 size-28 rounded-full blur-2xl transition ${
//                       active ? "bg-white/15" : "bg-primary/5"
//                     }`}
//                   />

//                   <div className="relative flex items-start gap-4">
//                     <div
//                       className={`flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
//                         active
//                           ? "bg-white text-primary"
//                           : item.urgent
//                             ? "bg-secondary/10 text-secondary"
//                             : "bg-primary/10 text-primary"
//                       }`}>
//                       <Icon size={25} />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <div className="flex flex-wrap items-center gap-2">
//                         <h3
//                           className={`text-xl font-black ${
//                             active ? "text-white" : "text-primary"
//                           }`}>
//                           {item.title}
//                         </h3>

//                         {item.badge && (
//                           <span
//                             className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
//                               active
//                                 ? "bg-white/15 text-white"
//                                 : "bg-secondary/10 text-secondary"
//                             }`}>
//                             {item.badge}
//                           </span>
//                         )}

//                         {item.urgent && (
//                           <span
//                             className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
//                               active
//                                 ? "bg-white/15 text-white"
//                                 : "bg-red-50 text-red-600"
//                             }`}>
//                             Urgent
//                           </span>
//                         )}
//                       </div>

//                       <p
//                         className={`mt-1 text-sm font-bold ${
//                           active ? "text-white/65" : "text-slate-400"
//                         }`}>
//                         {item.subtitle}
//                       </p>

//                       <p
//                         className={`mt-3 text-sm leading-7 ${
//                           active ? "text-white/75" : "text-slate-500"
//                         }`}>
//                         {item.desc}
//                       </p>

//                       <div
//                         className={`mt-5 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] ${
//                           active ? "text-white" : "text-secondary"
//                         }`}>
//                         <CheckCircle2 size={15} />
//                         {item.documents.length} documents
//                       </div>
//                     </div>
//                   </div>
//                 </button>
//               );
//             })}
//           </div>

//           <aside className="lg:sticky lg:top-28 lg:self-start">
//             <div className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl shadow-slate-900/20">
//               <div className="relative overflow-hidden bg-primary p-8">
//                 <div className="absolute -right-12 -top-12 size-40 rounded-full bg-white/10 blur-2xl" />
//                 <div className="absolute -bottom-14 left-8 size-40 rounded-full bg-secondary/35 blur-2xl" />

//                 <div className="relative">
//                   <p className="text-[10px] font-black uppercase tracking-[0.28em] text-white/45">
//                     Dossier consulaire
//                   </p>

//                   <div className="mt-5 flex items-start gap-4">
//                     <div className="flex size-16 shrink-0 items-center justify-center rounded-3xl bg-white text-primary shadow-xl">
//                       <SelectedIcon size={28} />
//                     </div>

//                     <div>
//                       <h3 className="text-2xl font-black">
//                         {selectedSituation.title}
//                       </h3>

//                       <p className="mt-2 text-sm font-bold text-white/60">
//                         {selectedSituation.subtitle}
//                       </p>
//                     </div>
//                   </div>

//                   <p className="mt-5 text-sm leading-7 text-white/75">
//                     {selectedSituation.desc}
//                   </p>
//                 </div>
//               </div>

//               <div className="p-7">
//                 <div className="grid grid-cols-2 gap-3">
//                   <div className="rounded-2xl bg-white/10 p-4">
//                     <FileCheck2 size={22} className="text-secondary" />
//                     <p className="mt-3 text-2xl font-black">
//                       {selectedSituation.documents.length}
//                     </p>
//                     <p className="text-xs font-bold text-white/45">documents</p>
//                   </div>

//                   <div className="rounded-2xl bg-white/10 p-4">
//                     <ShieldCheck size={22} className="text-secondary" />
//                     <p className="mt-3 text-2xl font-black">
//                       {selectedSituation.urgent ? "Urgent" : "Standard"}
//                     </p>
//                     <p className="text-xs font-bold text-white/45">priorité</p>
//                   </div>
//                 </div>

//                 <div className="mt-6 rounded-3xl bg-white/10 p-5">
//                   <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">
//                     Documents principaux
//                   </p>

//                   <div className="mt-5 space-y-3">
//                     {selectedSituation.documents.map((doc) => (
//                       <div
//                         key={doc}
//                         className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
//                         <CheckCircle2
//                           size={18}
//                           className="mt-0.5 shrink-0 text-secondary"
//                         />

//                         <p className="text-sm font-bold leading-6 text-white/75">
//                           {doc}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="mt-6 flex gap-3 rounded-2xl bg-white/10 p-4">
//                   <Info size={18} className="mt-1 shrink-0 text-secondary" />
//                   <p className="text-xs leading-6 text-white/60">
//                     Les informations affichées servent d’orientation. Des pièces
//                     complémentaires peuvent être demandées selon le dossier.
//                   </p>
//                 </div>

//                 <Link
//                   to={service.appointmentPath}
//                   className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
//                   Prendre rendez-vous
//                   <ArrowRight size={18} />
//                 </Link>
//               </div>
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
  Clock3,
  FileCheck2,
  Info,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export const ServiceSituationSection = ({
  service,
  selectedSituation,
  setSelectedSituation,
}) => {
  const SelectedIcon = selectedSituation.icon;

  return (
    <section className="relative overflow-hidden bg-[#f1f1f1] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-lg shadow-secondary/20">
              {service.situationsLabel}
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              {service.situationsTitle}
            </h2>
          </div>

          <p className="md:text-base text-sm leading-8 text-slate-600">
            {service.situationsDescription}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_430px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {service.situations.map((item) => {
              const Icon = item.icon;
              const active = selectedSituation.id === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSituation(item)}
                  className={`group relative overflow-hidden rounded-3xl border p-6 text-left transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                    active
                      ? "border-primary bg-primary text-white shadow-2xl shadow-primary/20"
                      : "border-slate-100 bg-white hover:border-primary/20"
                  }`}>
                  <div
                    className={`absolute -right-10 -top-10 size-28 rounded-full blur-2xl transition ${
                      active ? "bg-white/15" : "bg-primary/5"
                    }`}
                  />

                  <div className="relative flex items-start gap-4">
                    <div
                      className={`flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
                        active
                          ? "bg-white text-primary"
                          : item.urgent
                            ? "bg-secondary/10 text-secondary"
                            : "bg-primary/10 text-primary"
                      }`}>
                      <Icon size={25} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-xl font-black ${
                            active ? "text-white" : "text-primary"
                          }`}>
                          {item.title}
                        </h3>

                        {item.badge && (
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                              active
                                ? "bg-white/15 text-white"
                                : "bg-secondary/10 text-secondary"
                            }`}>
                            {item.badge}
                          </span>
                        )}

                        {item.urgent && (
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                              active
                                ? "bg-white/15 text-white"
                                : "bg-red-50 text-red-600"
                            }`}>
                            Urgent
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-1 text-sm font-bold ${
                          active ? "text-white/65" : "text-slate-400"
                        }`}>
                        {item.subtitle}
                      </p>

                      <p
                        className={`mt-3 text-sm leading-7 ${
                          active ? "text-white/75" : "text-slate-500"
                        }`}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl shadow-slate-900/20">
              <div className="relative overflow-hidden bg-primary p-8">
                <div className="absolute -right-12 -top-12 size-40 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-14 left-8 size-40 rounded-full bg-secondary/35 blur-2xl" />

                <div className="relative">
                  <p className="text-[10px] font-black uppercase tracking-[0.28em] text-white/45">
                    Dossier consulaire
                  </p>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="flex size-16 shrink-0 items-center justify-center rounded-3xl bg-white text-primary shadow-xl">
                      <SelectedIcon size={28} />
                    </div>

                    <div>
                      <h3 className="text-3xl font-black">
                        {selectedSituation.title}
                      </h3>
                      <p className="mt-2 text-sm font-bold text-white/60">
                        {selectedSituation.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-white/75">
                    {selectedSituation.desc}
                  </p>
                </div>
              </div>

              <div className="p-7">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <FileCheck2 size={22} className="text-secondary" />
                    <p className="mt-3 text-2xl font-black">
                      {selectedSituation.documents.length}
                    </p>
                    <p className="text-xs font-bold text-white/45">documents</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4">
                    <ShieldCheck size={22} className="text-secondary" />
                    <p className="mt-3 text-xl font-black">
                      {selectedSituation.urgent ? "Urgent" : "Standard"}
                    </p>
                    <p className="text-xs font-bold text-white/45">priorité</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4">
                    <CalendarDays size={22} className="text-secondary" />
                    <p className="mt-3 text-xl font-black">Requis</p>
                    <p className="text-xs font-bold text-white/45">
                      rendez-vous
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4">
                    <Clock3 size={22} className="text-secondary" />
                    <p className="mt-3 text-xl font-black">Variable</p>
                    <p className="text-xs font-bold text-white/45">délai</p>
                  </div>
                </div>

                <div className="mt-6 rounded-[2rem] bg-white/10 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">
                    Documents principaux
                  </p>

                  <div className="mt-5 space-y-3">
                    {selectedSituation.documents.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-secondary"
                        />

                        <p className="text-sm font-bold leading-6 text-white/75">
                          {doc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex gap-3 rounded-[1.75rem] bg-white/10 p-4">
                  <Info size={18} className="mt-1 shrink-0 text-secondary" />
                  <p className="text-xs leading-6 text-white/60">
                    Les informations affichées servent d’orientation. Des pièces
                    complémentaires peuvent être demandées selon le dossier.
                  </p>
                </div>

                <Link
                  to={`${service.appointmentPath}?service=${service.slug}`}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                  Prendre rendez-vous
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

// import { CalendarDays } from "lucide-react";
// import { Link } from "react-router-dom";

// export const ServiceProcessSection = ({ service }) => {
//   return (
//     <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(0,32,159,0.55),transparent_34%),radial-gradient(circle_at_88%_20%,rgba(210,16,52,0.35),transparent_30%)]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
//           <div>
//             <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/70">
//               Parcours consulaire
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-6xl">
//               {service.processTitle}
//             </h2>
//           </div>

//           <p className="max-w-2xl text-base leading-8 text-white/70">
//             {service.processDescription}
//           </p>
//         </div>

//         <div className="grid gap-5 lg:grid-cols-5">
//           {service.process.map((step, index) => {
//             const Icon = step.icon;

//             return (
//               <article
//                 key={step.title}
//                 className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
//                 <div className="mb-7 flex items-center justify-between">
//                   <div className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
//                     <Icon size={24} />
//                   </div>

//                   <span className="text-3xl font-black text-white/20">
//                     {String(index + 1).padStart(2, "0")}
//                   </span>
//                 </div>

//                 <h3 className="text-xl font-black">{step.title}</h3>

//                 <p className="mt-4 text-sm leading-7 text-white/65">
//                   {step.desc}
//                 </p>
//               </article>
//             );
//           })}
//         </div>

//         <div className="mt-12 rounded-[2.5rem] border border-white/10 bg-white p-7 text-slate-900 md:p-10">
//           <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
//             <div>
//               <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
//                 Important
//               </p>

//               <h3 className="mt-3 text-2xl font-black text-primary md:text-3xl">
//                 La vérification officielle se fait lors du traitement
//                 consulaire.
//               </h3>

//               <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
//                 Les informations affichées servent d’orientation. Des pièces
//                 complémentaires peuvent être demandées selon votre dossier.
//               </p>
//             </div>

//             <Link
//               to={service.appointmentPath}
//               className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
//               Prendre rendez-vous
//               <CalendarDays size={18} />
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

export const ServiceProcessSection = ({ service }) => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(0,32,159,0.55),transparent_34%),radial-gradient(circle_at_88%_20%,rgba(210,16,52,0.35),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-2xl text-center">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Parcours consulaire
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight md:text-4xl">
              {service.processTitle}
            </h2>
          </div>

          <p className="text-base leading-8 text-white/70">
            {service.processDescription}
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-7 top-0 h-full w-[2px] bg-white/10 lg:left-0 lg:right-0 lg:top-7 lg:h-[2px] lg:w-full" />

          <div className="relative grid items-stretch gap-8 lg:grid-cols-5">
            {" "}
            {service.process.map((step, index) => {
              const Icon = step.icon;

              return (
                <article key={step.title} className="relative h-full">
                  <div className="flex h-full gap-5 lg:block">
                    <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-2xl">
                      <Icon size={24} />
                    </div>

                    <div className="flex-1 flex h-full flex-col rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15 lg:mt-8">
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-secondary">
                        Étape {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-3 text-xl font-black">{step.title}</h3>

                      <p className="mt-4 flex-1 text-sm leading-7 text-white/65">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-12 lg:rounded-b-[2.5rem] lg:rounded-t-none rounded-2xl border border-white/10 bg-white p-7 text-slate-900 shadow-2xl md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                Important
              </p>

              <h3 className="mt-3 text-2xl font-black text-primary md:text-3xl">
                La vérification officielle se fait lors du traitement
                consulaire.
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                Les informations affichées servent d’orientation. Des pièces
                complémentaires peuvent être demandées selon votre dossier.
              </p>
            </div>

            <Link
              to={`${service.appointmentPath}?service=${service.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
              Prendre rendez-vous
              <CalendarDays size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

// // import {
// //   ArrowRight,
// //   Clock,
// //   Mail,
// //   Phone,
// //   ShieldAlert,
// //   Siren,
// // } from "lucide-react";
// // import { Link } from "react-router-dom";
// // import {
// //   emergencyContact,
// //   emergencyTypes,
// // } from "../../../helpers/data/emergencyData";

// // export const EmergencyLandingSection = () => {
// //   return (
// //     <section className="relative min-h-screen overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8">
// //       <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(210,16,52,0.45),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(0,32,159,0.5),transparent_34%)]" />
// //       <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

// //       <div className="relative mx-auto max-w-7xl">
// //         <div className="grid min-h-[70vh] gap-12 lg:grid-cols-[1fr_420px] lg:items-center">
// //           <div>
// //             <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
// //               <Siren size={16} />
// //               Urgence consulaire
// //             </span>

// //             <h1 className="mt-8 max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
// //               Assistance rapide pour les situations critiques.
// //             </h1>

// //             <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-xl">
// //               Sélectionnez votre situation afin de connaître les premières
// //               actions à entreprendre et les moyens de contacter l’Ambassade.
// //             </p>

// //             <div className="mt-10 grid gap-4 sm:grid-cols-2">
// //               {emergencyTypes.map((item) => {
// //                 const Icon = item.icon;

// //                 return (
// //                   <Link
// //                     key={item.id}
// //                     to={item.path}
// //                     className="group rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-primary">
// //                     <div className="flex size-13 items-center justify-center rounded-2xl bg-white text-primary">
// //                       <Icon size={24} />
// //                     </div>

// //                     <h3 className="mt-5 text-xl font-black">{item.title}</h3>

// //                     <p className="mt-3 text-sm leading-7 text-white/60 group-hover:text-slate-600">
// //                       {item.desc}
// //                     </p>

// //                     <div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-secondary">
// //                       Voir assistance
// //                       <ArrowRight size={17} />
// //                     </div>
// //                   </Link>
// //                 );
// //               })}
// //             </div>
// //           </div>

// //           <aside className="overflow-hidden rounded-[2.75rem] bg-white text-slate-900 shadow-2xl">
// //             <div className="bg-secondary p-8 text-white">
// //               <ShieldAlert size={48} className="text-white/80" />

// //               <h2 className="mt-6 text-3xl font-black">Contact d’urgence</h2>

// //               <p className="mt-3 text-sm leading-7 text-white/75">
// //                 Pour une situation grave, contactez rapidement les autorités
// //                 locales puis l’Ambassade.
// //               </p>
// //             </div>

// //             <div className="space-y-4 p-7">
// //               <a
// //                 href={`tel:${emergencyContact.phone.replaceAll(" ", "")}`}
// //                 className="flex items-center gap-4 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
// //                 <Phone className="text-secondary" />
// //                 <div>
// //                   <p className="text-xs font-black uppercase text-slate-400">
// //                     Téléphone
// //                   </p>
// //                   <p className="font-black">{emergencyContact.phone}</p>
// //                 </div>
// //               </a>

// //               <a
// //                 href={`mailto:${emergencyContact.email}`}
// //                 className="flex items-center gap-4 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
// //                 <Mail className="text-secondary" />
// //                 <div>
// //                   <p className="text-xs font-black uppercase text-slate-400">
// //                     Email
// //                   </p>
// //                   <p className="font-black">{emergencyContact.email}</p>
// //                 </div>
// //               </a>

// //               <div className="flex items-center gap-4 rounded-2xl bg-[#F7F8FB] p-4">
// //                 <Clock className="text-secondary" />
// //                 <div>
// //                   <p className="text-xs font-black uppercase text-slate-400">
// //                     Disponibilité
// //                   </p>
// //                   <p className="text-sm font-black">{emergencyContact.hours}</p>
// //                 </div>
// //               </div>
// //             </div>
// //           </aside>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// import {
//   ArrowRight,
//   Clock,
//   Mail,
//   MapPin,
//   Phone,
//   ShieldAlert,
//   Siren,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import {
//   emergencyContact,
//   emergencySteps,
//   emergencyTypes,
// } from "../../../helpers/data/emergencyData";

// export const EmergencyLandingSection = () => {
//   return (
//     <>
//       {/* HERO */}
//       <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8 lg:py-32">
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(210,16,52,0.45),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(0,32,159,0.5),transparent_34%)]" />
//         <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//         <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_420px] lg:items-center">
//           <div>
//             <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               <Siren size={16} />
//               Urgence consulaire
//             </span>

//             <h1 className="mt-8 max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
//               Assistance rapide pour les situations critiques.
//             </h1>

//             <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-xl">
//               En cas de danger immédiat, contactez d’abord les autorités
//               locales. L’Ambassade peut vous orienter et vous accompagner dans
//               le cadre consulaire.
//             </p>

//             <div className="mt-10 flex flex-col gap-3 sm:flex-row">
//               <a
//                 href={`tel:${emergencyContact.phone.replaceAll(" ", "")}`}
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
//                 Appeler l’urgence
//                 <Phone size={18} />
//               </a>

//               <a
//                 href={`mailto:${emergencyContact.email}`}
//                 className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
//                 Envoyer un email
//                 <Mail size={18} />
//               </a>
//             </div>
//           </div>

//           <aside className="rounded-[2.75rem] border border-white/10 bg-white/10 p-7 backdrop-blur">
//             <ShieldAlert size={52} className="text-secondary" />

//             <h2 className="mt-6 text-3xl font-black">
//               Priorité aux situations graves
//             </h2>

//             <p className="mt-4 text-sm leading-8 text-white/65">
//               Perte de documents, arrestation, urgence médicale, accident,
//               disparition ou situation critique : sélectionnez ensuite votre cas
//               pour connaître les premières actions.
//             </p>

//             <div className="mt-7 rounded-[2rem] bg-white p-5 text-slate-900">
//               <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
//                 Contact direct
//               </p>

//               <p className="mt-3 text-2xl font-black text-primary">
//                 {emergencyContact.phone}
//               </p>

//               <p className="mt-2 text-sm leading-7 text-slate-500">
//                 {emergencyContact.hours}
//               </p>
//             </div>
//           </aside>
//         </div>
//       </section>

//       {/* ALERT BAR */}
//       <section className="bg-secondary px-5 py-5 text-white md:px-8">
//         <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
//           <div className="flex items-start gap-3">
//             <ShieldAlert className="mt-1 shrink-0" />
//             <p className="text-sm font-bold leading-7">
//               En cas de danger immédiat, appelez d’abord les services d’urgence
//               locaux. L’assistance consulaire ne remplace pas les autorités
//               médicales, policières ou judiciaires.
//             </p>
//           </div>

//           <a
//             href={`tel:${emergencyContact.phone.replaceAll(" ", "")}`}
//             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-secondary">
//             Appeler maintenant
//             <Phone size={17} />
//           </a>
//         </div>
//       </section>

//       {/* TYPES */}
//       <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.07),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
//             <div>
//               <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
//                 Sélectionner une urgence
//               </span>

//               <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
//                 Quelle situation vous concerne ?
//               </h2>
//             </div>

//             <p className="max-w-2xl text-base leading-8 text-slate-600">
//               Chaque urgence nécessite des actions différentes. Choisissez votre
//               cas pour consulter les conseils et les moyens d’assistance.
//             </p>
//           </div>

//           <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
//             {emergencyTypes.map((item) => {
//               const Icon = item.icon;

//               return (
//                 <Link
//                   key={item.id}
//                   to={item.path}
//                   className="group rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl">
//                   <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
//                     <Icon size={25} />
//                   </div>

//                   <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-secondary">
//                     {item.subtitle}
//                   </p>

//                   <h3 className="mt-3 text-2xl font-black text-primary">
//                     {item.title}
//                   </h3>

//                   <p className="mt-4 text-sm leading-7 text-slate-600">
//                     {item.desc}
//                   </p>

//                   <div className="mt-6 inline-flex items-center gap-2 text-sm font-black text-secondary">
//                     Voir assistance
//                     <ArrowRight size={17} />
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* IMMEDIATE STEPS + CONTACT */}
//       <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_420px] lg:items-start">
//           <div className="rounded-[2.5rem] bg-white p-7 shadow-xl ring-1 ring-slate-100 md:p-9">
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               Actions immédiates
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-5xl">
//               Que faire en premier ?
//             </h2>

//             <div className="mt-8 space-y-4">
//               {emergencySteps.map((step, index) => (
//                 <div
//                   key={step}
//                   className="flex gap-4 rounded-2xl bg-[#F7F8FB] p-4">
//                   <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white">
//                     {index + 1}
//                   </div>

//                   <p className="text-sm font-bold leading-7 text-slate-600">
//                     {step}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <aside className="overflow-hidden rounded-[2.75rem] bg-slate-950 text-white shadow-2xl">
//             <div className="bg-secondary p-8 text-white">
//               <ShieldAlert size={48} className="text-white/80" />

//               <h2 className="mt-6 text-3xl font-black">Contact d’urgence</h2>

//               <p className="mt-3 text-sm leading-7 text-white/75">
//                 Pour une situation grave, contactez rapidement les autorités
//                 locales puis l’Ambassade.
//               </p>
//             </div>

//             <div className="space-y-4 p-7">
//               <a
//                 href={`tel:${emergencyContact.phone.replaceAll(" ", "")}`}
//                 className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <Phone className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Téléphone
//                   </p>
//                   <p className="font-black">{emergencyContact.phone}</p>
//                 </div>
//               </a>

//               <a
//                 href={`mailto:${emergencyContact.email}`}
//                 className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <Mail className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Email
//                   </p>
//                   <p className="font-black">{emergencyContact.email}</p>
//                 </div>
//               </a>

//               <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
//                 <Clock className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Disponibilité
//                   </p>
//                   <p className="text-sm font-black text-white/75">
//                     {emergencyContact.hours}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4 rounded-2xl bg-white/10 p-4">
//                 <MapPin className="mt-1 shrink-0 text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Adresse
//                   </p>
//                   <p className="text-sm font-black leading-6 text-white/75">
//                     {emergencyContact.address}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </section>
//     </>
//   );
// };

import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Siren,
  TriangleAlert,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  emergencyContact,
  emergencySteps,
  emergencyTypes,
} from "../../../helpers/data/emergencyData";
import { ContactInfoSection } from "../shared/ContactInfoSection";
import { EmergencyTypesSection } from "./EmergencyTypesSection";

export const EmergencyLandingSection = () => {
  const phoneClean = emergencyContact.phone.replaceAll(" ", "");
  const mapAddress = encodeURIComponent(emergencyContact.address);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(210,16,52,0.48),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(0,32,159,0.55),transparent_34%)]" />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

        <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_430px] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <Siren size={16} />
              Urgence consulaire
            </span>

            <h1 className="mt-8 max-w-3xl text-4xl font-black leading-tight md:text-6xl lg:text-5xl">
              Assistance rapide pour les situations critiques.
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 md:text-lg">
              En cas de danger immédiat, contactez d’abord les autorités
              locales. L’Ambassade peut vous orienter dans le cadre consulaire.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
                Appeler maintenant
                <Phone size={18} />
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
                Envoyer un email
                <Mail size={18} />
              </a>
            </div>
          </div>

          <aside className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
            <div className="bg-secondary p-8">
              <TriangleAlert size={52} className="text-white/80" />

              <h2 className="mt-6 text-3xl font-black">Danger immédiat ?</h2>

              <p className="mt-4 text-sm text-white/75">
                Contactez d’abord les services d’urgence locaux, puis informez
                l’Ambassade dès que possible.
              </p>
            </div>

            <div className="space-y-3 p-3">
              <a
                href={`tel:${phoneClean}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <Phone className="shrink-0 text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-slate-400">
                    Téléphone d’urgence
                  </p>
                  <p className="text-[12px] font-black">
                    {emergencyContact.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <Mail className="shrink-0 text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-slate-400">
                    Email prioritaire
                  </p>
                  <p className="font-black text-[12px]">
                    {emergencyContact.email}
                  </p>
                </div>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <MapPin className="mt-1 shrink-0 text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-slate-400">
                    Ouvrir dans Maps
                  </p>
                  <p className="text-[12px] font-black leading-6">
                    {emergencyContact.address}
                  </p>
                </div>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-secondary px-5 py-5 text-white md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-1 shrink-0" />
            <p className="text-sm font-bold leading-7">
              L’assistance consulaire ne remplace pas la police, les hôpitaux ou
              les tribunaux. En cas de danger immédiat, contactez d’abord les
              autorités locales.
            </p>
          </div>

          <a
            href={`tel:${phoneClean}`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-secondary">
            Appeler maintenant
            <Phone size={17} />
          </a>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.07),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 mx-auto max-w-xl text-center">
            <div>
              <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                Sélectionner une urgence
              </span>

              <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
                Quelle situation vous concerne ?
              </h2>
            </div>

            <p className="md:text-base text-sm leading-8 text-slate-600">
              Choisissez votre cas pour consulter les premières actions à
              entreprendre et les moyens d’assistance disponibles.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {emergencyTypes.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl">
                  <div className="absolute -right-10 -top-10 size-28 rounded-full bg-primary/5 blur-2xl transition group-hover:bg-secondary/10" />

                  <div className="relative flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <p className="relative mt-6 text-[9px] font-black uppercase tracking-[0.18em] text-secondary">
                    {item.subtitle}
                  </p>

                  <h3 className="relative mt-3 text-xl font-black text-primary">
                    {item.title}
                  </h3>

                  <p className="relative mt-4 text-[13px] leading-7 text-slate-600">
                    {item.desc}
                  </p>

                  <div className="relative mt-6 inline-flex items-center gap-2 text-[13px] font-black text-secondary">
                    Voir assistance
                    <ArrowRight size={17} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {/* <EmergencyTypesSection /> */}

      <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_430px] lg:items-start">
          <div className="rounded-3xl bg-white p-7 shadow-xl ring-1 ring-slate-100 md:p-9">
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Actions immédiates
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Que faire en premier ?
            </h2>

            <div className="mt-8 grid gap-4">
              {emergencySteps.map((step, index) => (
                <div
                  key={step}
                  className="group flex gap-4 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white transition group-hover:bg-white group-hover:text-primary">
                    {index + 1}
                  </div>

                  <p className="text-[13.5px] leading-7 text-slate-600 transition group-hover:text-white">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl">
            <div className="bg-secondary p-8 text-white">
              <ShieldAlert size={48} className="text-white/80" />

              <h2 className="mt-6 text-3xl font-black">Contact d’urgence</h2>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Tous les moyens ci-dessous sont actionnables.
              </p>
            </div>

            <div className="space-y-2 p-7">
              <a
                href={`tel:${phoneClean}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <Phone className="text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-white/40">
                    Téléphone
                  </p>
                  <p className="font-black">{emergencyContact.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <Mail className="text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-white/40">
                    Email
                  </p>
                  <p className="font-black">{emergencyContact.email}</p>
                </div>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <MapPin className="mt-1 shrink-0 text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-white/40">
                    Adresse
                  </p>
                  <p className="text-sm font-black leading-6">
                    {emergencyContact.address}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-black text-secondary">
                    Ouvrir Maps
                    <ExternalLink size={13} />
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <Clock className="text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-white/40">
                    Disponibilité
                  </p>
                  <p className="text-sm font-black text-white/75">
                    {emergencyContact.hours}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ContactInfoSection />
    </>
  );
};

// import {
//   ArrowRight,
//   Binoculars,
//   CarFront,
//   Clock3,
//   Cross,
//   ExternalLink,
//   FileWarning,
//   Info,
//   LockKeyhole,
//   Mail,
//   MapPin,
//   Phone,
//   Shield,
//   ShieldAlert,
//   Siren,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import {
//   emergencyContact,
//   emergencySteps,
//   emergencyTypes,
// } from "../../../helpers/data/emergencyData";

// const cardStyles = {
//   "perte-passeport": {
//     icon: FileWarning,
//     color: "text-red-700",
//     bg: "bg-red-50",
//     ring: "ring-red-100",
//     border: "border-b-red-600",
//     glow: "bg-red-500/10",
//   },
//   "arrestation-detention": {
//     icon: Binoculars,
//     color: "text-blue-700",
//     bg: "bg-blue-50",
//     ring: "ring-blue-100",
//     border: "border-b-blue-700",
//     glow: "bg-blue-500/10",
//   },
//   "urgence-medicale": {
//     icon: Cross,
//     color: "text-emerald-700",
//     bg: "bg-emerald-50",
//     ring: "ring-emerald-100",
//     border: "border-b-emerald-700",
//     glow: "bg-emerald-500/10",
//   },
//   accident: {
//     icon: CarFront,
//     color: "text-orange-600",
//     bg: "bg-orange-50",
//     ring: "ring-orange-100",
//     border: "border-b-orange-500",
//     glow: "bg-orange-500/10",
//   },
// };

// export const EmergencyLandingSection = () => {
//   const phoneClean = emergencyContact.phone.replaceAll(" ", "");
//   const mapAddress = encodeURIComponent(emergencyContact.address);

//   return (
//     <>
//       {/* HERO */}
//       <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8 lg:py-32">
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(210,16,52,0.45),transparent_32%),radial-gradient(circle_at_75%_20%,rgba(0,32,159,0.55),transparent_34%)]" />
//         <div className="absolute inset-0 -z-10 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:48px_48px]" />
//         <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//         <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_430px] lg:items-center">
//           <div>
//             <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/20 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white shadow-lg shadow-secondary/20">
//               <Siren size={16} />
//               Urgence consulaire
//             </span>

//             <h1 className="mt-8 max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
//               Assistance rapide pour{" "}
//               <span className="bg-gradient-to-r from-blue-400 via-white to-secondary bg-clip-text text-transparent">
//                 les situations critiques.
//               </span>
//             </h1>

//             <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-xl">
//               Sélectionnez votre situation pour accéder rapidement aux premières
//               actions, aux informations essentielles et aux contacts d’urgence.
//             </p>

//             <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
//               {[
//                 {
//                   icon: Shield,
//                   title: "Assistance",
//                   desc: "Orientation consulaire",
//                 },
//                 {
//                   icon: LockKeyhole,
//                   title: "Confidentialité",
//                   desc: "Données protégées",
//                 },
//                 {
//                   icon: Phone,
//                   title: "Contact direct",
//                   desc: "Canaux actionnables",
//                 },
//               ].map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <div
//                     key={item.title}
//                     className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
//                     <Icon size={23} className="text-secondary" />
//                     <p className="mt-3 text-sm font-black">{item.title}</p>
//                     <p className="mt-1 text-xs text-white/55">{item.desc}</p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <aside className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
//             <div className="border-b border-secondary/50 p-7">
//               <h2 className="text-2xl font-black">
//                 Contact d’urgence principal
//               </h2>
//             </div>

//             <div className="space-y-3 p-6">
//               <a
//                 href={`tel:${phoneClean}`}
//                 className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-secondary/20 text-secondary">
//                   <Phone size={22} />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-xs font-black uppercase text-white/40 group-hover:text-slate-400">
//                     Téléphone
//                   </p>
//                   <p className="font-black">{emergencyContact.phone}</p>
//                   <p className="mt-1 text-xs font-black text-secondary">
//                     Appeler maintenant
//                   </p>
//                 </div>

//                 <ArrowRight size={18} className="text-secondary" />
//               </a>

//               <a
//                 href={`mailto:${emergencyContact.email}`}
//                 className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
//                   <Mail size={22} />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-xs font-black uppercase text-white/40 group-hover:text-slate-400">
//                     Email
//                   </p>
//                   <p className="truncate font-black">
//                     {emergencyContact.email}
//                   </p>
//                   <p className="mt-1 text-xs font-black text-blue-400">
//                     Envoyer un email
//                   </p>
//                 </div>

//                 <ArrowRight size={18} className="text-blue-400" />
//               </a>

//               <a
//                 href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
//                   <MapPin size={22} />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-xs font-black uppercase text-white/40 group-hover:text-slate-400">
//                     Adresse
//                   </p>
//                   <p className="text-sm font-black leading-6">
//                     {emergencyContact.address}
//                   </p>
//                   <p className="mt-1 text-xs font-black text-blue-400">
//                     Ouvrir dans Maps
//                   </p>
//                 </div>

//                 <ExternalLink size={16} className="text-blue-400" />
//               </a>
//             </div>

//             <div className="bg-secondary/30 p-5">
//               <div className="flex items-center justify-center gap-3 rounded-2xl bg-secondary/30 px-5 py-4">
//                 <Clock3 size={20} />
//                 <p className="text-sm font-black">
//                   Disponibilité : {emergencyContact.hours}
//                 </p>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </section>

//       {/* TYPES */}
//       <section className="relative -mt-8 overflow-hidden rounded-t-[2rem] bg-[#F7F8FB] px-5 py-24 md:px-8">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(0,32,159,0.06),transparent_30%),radial-gradient(circle_at_90%_12%,rgba(210,16,52,0.06),transparent_30%)]" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="mb-14 text-center">
//             <div className="mx-auto mb-4 flex max-w-sm items-center justify-center gap-3 text-secondary">
//               <span className="h-px flex-1 bg-secondary/30" />
//               <p className="text-xs font-black uppercase tracking-[0.22em]">
//                 Choisissez votre situation
//               </p>
//               <span className="h-px flex-1 bg-secondary/30" />
//             </div>

//             <h2 className="text-4xl font-black leading-tight tracking-tight text-primary md:text-5xl">
//               Comment pouvons-nous vous aider ?
//             </h2>

//             <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
//               Cliquez sur la situation qui correspond à votre besoin pour voir
//               les premières actions à entreprendre.
//             </p>
//           </div>

//           <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
//             {emergencyTypes.map((item) => {
//               const style =
//                 cardStyles[item.id] || cardStyles["perte-passeport"];
//               const Icon = style.icon || item.icon;

//               return (
//                 <Link
//                   key={item.id}
//                   to={item.path}
//                   className={`group relative flex min-h-[340px] flex-col overflow-hidden rounded-[2rem] border border-slate-100 border-b-4 ${style.border} bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl`}>
//                   <div
//                     className={`absolute -right-10 top-8 size-36 rounded-full ${style.glow} blur-2xl`}
//                   />

//                   <div className="absolute right-7 top-7 opacity-[0.04] transition group-hover:scale-110 group-hover:opacity-[0.07]">
//                     <ShieldAlert size={120} />
//                   </div>

//                   <div
//                     className={`relative flex size-17 items-center justify-center rounded-full ${style.bg} ${style.color} ring-1 ${style.ring}`}>
//                     <Icon size={30} />

//                     <span
//                       className={`absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-white ${style.color} shadow-md`}>
//                       <TriangleAlertIcon />
//                     </span>
//                   </div>

//                   <div className="relative mt-10">
//                     <h3 className="text-2xl font-black leading-tight text-primary">
//                       {item.title}
//                     </h3>

//                     <p className="mt-4 text-sm leading-7 text-slate-600">
//                       {item.desc}
//                     </p>
//                   </div>

//                   <div
//                     className={`relative mt-auto inline-flex items-center gap-2 pt-7 text-sm font-black ${style.color}`}>
//                     Voir assistance
//                     <ArrowRight size={17} />
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>

//           <div className="mt-8 rounded-[1.5rem] bg-white p-5 text-center shadow-sm ring-1 ring-slate-100">
//             <p className="flex flex-col items-center justify-center gap-2 text-sm font-semibold leading-7 text-slate-500 md:flex-row">
//               <Info size={20} className="text-blue-500" />
//               En cas de danger immédiat, contactez d’abord les autorités locales
//               avant de contacter l’Ambassade.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* ACTIONS + CONTACT */}
//       <section className="bg-white px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_430px] lg:items-start">
//           <div className="rounded-[2.5rem] bg-[#F7F8FB] p-7 shadow-xl ring-1 ring-slate-100 md:p-9">
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               Actions immédiates
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-5xl">
//               Que faire en premier ?
//             </h2>

//             <div className="mt-8 grid gap-4">
//               {emergencySteps.map((step, index) => (
//                 <div
//                   key={step}
//                   className="group flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition hover:bg-primary hover:text-white">
//                   <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white transition group-hover:bg-white group-hover:text-primary">
//                     {index + 1}
//                   </div>

//                   <p className="text-sm font-bold leading-7 text-slate-600 transition group-hover:text-white/80">
//                     {step}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <aside className="overflow-hidden rounded-[2.75rem] bg-slate-950 text-white shadow-2xl">
//             <div className="bg-secondary p-8 text-white">
//               <ShieldAlert size={48} className="text-white/80" />

//               <h2 className="mt-6 text-3xl font-black">Contact d’urgence</h2>

//               <p className="mt-3 text-sm leading-7 text-white/75">
//                 Tous les moyens ci-dessous sont actionnables.
//               </p>
//             </div>

//             <div className="space-y-4 p-7">
//               <a
//                 href={`tel:${phoneClean}`}
//                 className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <Phone className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Téléphone
//                   </p>
//                   <p className="font-black">{emergencyContact.phone}</p>
//                 </div>
//               </a>

//               <a
//                 href={`mailto:${emergencyContact.email}`}
//                 className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <Mail className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Email
//                   </p>
//                   <p className="font-black">{emergencyContact.email}</p>
//                 </div>
//               </a>

//               <a
//                 href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <MapPin className="mt-1 shrink-0 text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Adresse
//                   </p>
//                   <p className="text-sm font-black leading-6">
//                     {emergencyContact.address}
//                   </p>
//                   <span className="mt-2 inline-flex items-center gap-1 text-xs font-black text-secondary">
//                     Ouvrir Maps
//                     <ExternalLink size={13} />
//                   </span>
//                 </div>
//               </a>

//               <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
//                 <Clock3 className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-white/40">
//                     Disponibilité
//                   </p>
//                   <p className="text-sm font-black text-white/75">
//                     {emergencyContact.hours}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </section>
//     </>
//   );
// };

// const TriangleAlertIcon = () => (
//   <span className="flex size-4 items-center justify-center rounded-full bg-secondary text-[9px] font-black text-white">
//     !
//   </span>
// );

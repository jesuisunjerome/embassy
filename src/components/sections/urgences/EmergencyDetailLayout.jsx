// import {
//   ArrowLeft,
//   CheckCircle2,
//   ExternalLink,
//   Mail,
//   MapPin,
//   Phone,
//   ShieldAlert,
//   XCircle,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { emergencyContact } from "../../../helpers/data/emergencyData";

// export const EmergencyDetailLayout = ({ detail }) => {
//   const Icon = detail.icon;
//   const phoneClean = emergencyContact.phone.replaceAll(" ", "");
//   const mapAddress = encodeURIComponent(emergencyContact.address);

//   return (
//     <>
//       <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8 lg:py-32">
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(210,16,52,0.48),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(0,32,159,0.55),transparent_34%)]" />
//         <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//         <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[58vh] lg:grid-cols-[1fr_420px] lg:items-center">
//           <div>
//             <Link
//               to="/urgences"
//               className="inline-flex items-center gap-2 text-sm font-black text-white/60 transition hover:text-white">
//               <ArrowLeft size={17} />
//               Retour aux urgences
//             </Link>

//             <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               <Icon size={16} />
//               {detail.badge}
//             </span>

//             <h1 className="mt-8 max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
//               {detail.title}
//             </h1>

//             <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-xl">
//               {detail.subtitle}
//             </p>

//             <div className="mt-10 flex flex-col gap-3 sm:flex-row">
//               <a
//                 href={`tel:${phoneClean}`}
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
//                 Appeler maintenant
//                 <Phone size={18} />
//               </a>

//               <a
//                 href={`mailto:${emergencyContact.email}`}
//                 className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur">
//                 Envoyer un email
//                 <Mail size={18} />
//               </a>
//             </div>
//           </div>

//           <aside className="rounded-[2.75rem] border border-white/10 bg-white/10 p-7 backdrop-blur">
//             <ShieldAlert size={52} className="text-secondary" />

//             <h2 className="mt-6 text-3xl font-black">Information importante</h2>

//             <p className="mt-4 text-sm leading-8 text-white/70">
//               {detail.alert}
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

//       <section className="bg-secondary px-5 py-5 text-white md:px-8">
//         <div className="mx-auto flex max-w-7xl items-start gap-3">
//           <ShieldAlert className="mt-1 shrink-0" />
//           <p className="text-sm font-bold leading-7">
//             L’assistance consulaire ne remplace pas les autorités locales, les
//             hôpitaux ou les tribunaux. En cas de danger immédiat, contactez
//             d’abord les services compétents.
//           </p>
//         </div>
//       </section>

//       <section className="bg-white px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_430px]">
//           <div className="rounded-[2.5rem] bg-[#F7F8FB] p-7 md:p-9">
//             <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
//               Premières actions
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-5xl">
//               Que faire immédiatement ?
//             </h2>

//             <div className="mt-8 space-y-4">
//               {detail.steps.map((step, index) => (
//                 <div key={step} className="flex gap-4 rounded-2xl bg-white p-4">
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
//             <div className="bg-secondary p-8">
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
//             </div>
//           </aside>
//         </div>
//       </section>

//       <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
//           <div className="rounded-[2.5rem] bg-white p-7 shadow-xl ring-1 ring-slate-100 md:p-9">
//             <h2 className="text-3xl font-black text-primary">
//               Ce que l’Ambassade peut faire
//             </h2>

//             <div className="mt-7 space-y-4">
//               {detail.canHelp.map((item) => (
//                 <div
//                   key={item}
//                   className="flex gap-3 rounded-2xl bg-emerald-50 p-4">
//                   <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" />
//                   <p className="text-sm font-bold leading-7 text-slate-600">
//                     {item}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="rounded-[2.5rem] bg-white p-7 shadow-xl ring-1 ring-slate-100 md:p-9">
//             <h2 className="text-3xl font-black text-primary">
//               Ce que l’Ambassade ne peut pas faire
//             </h2>

//             <div className="mt-7 space-y-4">
//               {detail.cannotHelp.map((item) => (
//                 <div
//                   key={item}
//                   className="flex gap-3 rounded-2xl bg-red-50 p-4">
//                   <XCircle className="mt-0.5 shrink-0 text-red-600" />
//                   <p className="text-sm font-bold leading-7 text-slate-600">
//                     {item}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Siren,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { emergencyContact } from "../../../helpers/data/emergencyData";

export const EmergencyDetailLayout = ({ detail }) => {
  const Icon = detail.icon;
  const phoneClean = emergencyContact.phone.replaceAll(" ", "");
  const mapAddress = encodeURIComponent(emergencyContact.address);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(210,16,52,0.5),transparent_32%),radial-gradient(circle_at_82%_22%,rgba(0,32,159,0.58),transparent_35%)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:46px_46px]" />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

        <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[58vh] lg:grid-cols-[1fr_430px] lg:items-center">
          <div>
            <Link
              to="/urgences"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-white/70 backdrop-blur transition hover:bg-white hover:text-primary">
              <ArrowLeft size={17} />
              Retour aux urgences
            </Link>

            <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white shadow-lg shadow-secondary/20">
              <Icon size={16} />
              {detail.badge}
            </span>

            <h1 className="mt-8 max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
              {detail.title}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-xl">
              {detail.subtitle}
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

          <aside className="overflow-hidden rounded-[2.75rem] border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
            <div className="bg-secondary p-8">
              <Siren size={52} className="text-white/85" />

              <h2 className="mt-6 text-3xl font-black">
                Information importante
              </h2>

              <p className="mt-4 text-sm leading-8 text-white/75">
                {detail.alert}
              </p>
            </div>

            <div className="space-y-3 p-6">
              <a
                href={`tel:${phoneClean}`}
                className="group flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                  <Phone size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-black uppercase text-slate-400">
                    Contact direct
                  </p>
                  <p className="font-black">{emergencyContact.phone}</p>
                </div>

                <ArrowRight size={18} className="text-secondary" />
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <MapPin className="mt-1 shrink-0 text-secondary" />
                <div>
                  <p className="text-xs font-black uppercase text-white/40 group-hover:text-slate-400">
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

              <div className="rounded-2xl bg-white/10 p-4">
                <Clock3 className="text-secondary" />
                <p className="mt-3 text-xs font-black uppercase text-white/40">
                  Disponibilité
                </p>
                <p className="mt-1 text-sm font-black text-white/75">
                  {emergencyContact.hours}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-secondary px-5 py-5 text-white md:px-8">
        <div className="mx-auto flex max-w-7xl items-start gap-3">
          <ShieldAlert className="mt-1 shrink-0" />
          <p className="text-sm font-bold leading-7">
            L’assistance consulaire ne remplace pas les autorités locales, les
            hôpitaux ou les tribunaux. En cas de danger immédiat, contactez
            d’abord les services compétents.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.06),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.06),transparent_30%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_430px]">
          <div>
            <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
              Premières actions
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-5xl">
              Que faire immédiatement ?
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600">
              Suivez ces étapes dans l’ordre pour protéger votre sécurité,
              préserver les informations importantes et faciliter l’assistance.
            </p>

            <div className="relative mt-10">
              <div className="absolute bottom-6 left-5 top-6 w-px bg-slate-200" />

              <div className="space-y-5">
                {detail.steps.map((step, index) => (
                  <div
                    key={step}
                    className="relative flex gap-5 rounded-[2rem] bg-[#F7F8FB] p-5 ring-1 ring-slate-100 transition hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-xl">
                    <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white ring-8 ring-white">
                      {index + 1}
                    </div>

                    <p className="text-sm font-bold leading-7 text-slate-600 group-hover:text-white">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[2.75rem] bg-slate-950 text-white shadow-2xl">
              <div className="bg-secondary p-8 text-white">
                <ShieldAlert size={48} className="text-white/80" />

                <h2 className="mt-6 text-3xl font-black">Contact d’urgence</h2>

                <p className="mt-3 text-sm leading-7 text-white/75">
                  Tous les moyens ci-dessous sont actionnables.
                </p>
              </div>

              <div className="space-y-4 p-7">
                <a
                  href={`tel:${phoneClean}`}
                  className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                  <Phone className="text-secondary" />
                  <div>
                    <p className="text-xs font-black uppercase text-white/40">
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
                    <p className="text-xs font-black uppercase text-white/40">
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
                    <p className="text-xs font-black uppercase text-white/40">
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
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-4xl">
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
              Cadre consulaire
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-5xl">
              Comprendre le rôle de l’Ambassade.
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-[2.75rem] bg-white shadow-xl ring-1 ring-slate-100">
              <div className="bg-emerald-600 p-8 text-white">
                <CheckCircle2 size={44} />
                <h3 className="mt-5 text-3xl font-black">
                  Ce que l’Ambassade peut faire
                </h3>
              </div>

              <div className="space-y-4 p-7">
                {detail.canHelp.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl bg-emerald-50 p-4">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" />
                    <p className="text-sm font-bold leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2.75rem] bg-white shadow-xl ring-1 ring-slate-100">
              <div className="bg-secondary p-8 text-white">
                <XCircle size={44} />
                <h3 className="mt-5 text-3xl font-black">
                  Ce que l’Ambassade ne peut pas faire
                </h3>
              </div>

              <div className="space-y-4 p-7">
                {detail.cannotHelp.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl bg-red-50 p-4">
                    <XCircle className="mt-0.5 shrink-0 text-red-600" />
                    <p className="text-sm font-bold leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[2.5rem] bg-primary p-7 text-white md:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">
                  Besoin d’aide maintenant ?
                </p>
                <h3 className="mt-3 text-3xl font-black">
                  Contactez l’Ambassade pour recevoir une orientation.
                </h3>
              </div>

              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
                Appeler l’urgence
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

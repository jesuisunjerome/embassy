// import {
//   ArrowLeft,
//   ArrowRight,
//   BadgeCheck,
//   Camera,
//   CheckCircle2,
//   Clock,
//   ExternalLink,
//   FileText,
//   FileWarning,
//   Mail,
//   Map,
//   MapPinCheck,
//   Phone,
//   Plane,
//   ShieldCheck,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { emergencyContact } from "../../helpers/data/emergencyData";

// const procedureSteps = [
//   {
//     number: "01",
//     title: "Déclarer la perte ou le vol",
//     tag: "Priorité immédiate",
//     text: "Rendez-vous au poste de police le plus proche pour signaler la perte ou le vol et demander un rapport officiel.",
//   },
//   {
//     number: "02",
//     title: "Rassembler vos preuves",
//     tag: "Identité",
//     text: "Préparez une copie du passeport, une pièce d’identité, un acte de naissance ou tout document utile.",
//   },
//   {
//     number: "03",
//     title: "Contacter la section consulaire",
//     tag: "Orientation",
//     text: "Informez l’Ambassade de votre situation afin de recevoir les indications adaptées à votre cas.",
//   },
//   {
//     number: "04",
//     title: "Obtenir une solution de voyage",
//     tag: "Laissez-passer",
//     text: "Selon l’urgence, l’Ambassade pourra vous orienter vers un document temporaire ou une démarche consulaire.",
//   },
// ];

// const documents = [
//   {
//     icon: FileText,
//     title: "Rapport de police",
//     text: "L’original délivré par les autorités locales.",
//   },
//   {
//     icon: BadgeCheck,
//     title: "Preuve d’identité",
//     text: "Copie du passeport, CIN, acte de naissance ou autre justificatif.",
//   },
//   {
//     icon: Camera,
//     title: "Photos d’identité",
//     text: "Deux photos récentes, format passeport, fond clair.",
//   },
//   {
//     icon: Plane,
//     title: "Preuve de voyage",
//     text: "Billet d’avion ou confirmation de déplacement si disponible.",
//   },
// ];

// export const PertePasseportPage = () => {
//   const phoneClean = emergencyContact.phone.replaceAll(" ", "");
//   const mapAddress = encodeURIComponent(emergencyContact.address);

//   return (
//     <>
//       <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8 lg:py-32">
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_12%,rgba(210,16,52,0.62),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(0,32,159,0.58),transparent_36%)]" />
//         <div className="absolute inset-0 -z-10 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:46px_46px]" />
//         <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//         <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_420px] lg:items-center">
//           <div>
//             <Link
//               to="/urgences"
//               className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-white/70 backdrop-blur transition hover:bg-white hover:text-primary">
//               <ArrowLeft size={17} />
//               Retour aux urgences
//             </Link>

//             <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               <FileWarning size={16} />
//               Passeport perdu ou volé
//             </span>

//             <h1 className="mt-8 max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
//               Protégez votre identité et signalez la perte rapidement.
//             </h1>

//             <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-xl">
//               Marche à suivre en cas de perte, vol ou détérioration grave de
//               votre titre de voyage.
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

//           <aside className="overflow-hidden rounded-[2.75rem] border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
//             <div className="bg-secondary p-8">
//               <FileWarning size={54} className="text-white/90" />
//               <h2 className="mt-6 text-3xl font-black">Action prioritaire</h2>
//               <p className="mt-4 text-sm leading-8 text-white/75">
//                 Déclarez rapidement la perte ou le vol auprès des autorités
//                 locales si nécessaire, puis contactez l’Ambassade.
//               </p>
//             </div>

//             <div className="space-y-3 p-6">
//               <a
//                 href={`tel:${phoneClean}`}
//                 className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
//                 <Phone className="text-secondary" />
//                 <div>
//                   <p className="text-xs font-black uppercase text-slate-400">
//                     Téléphone d’urgence
//                   </p>
//                   <p className="font-black">{emergencyContact.phone}</p>
//                 </div>
//               </a>

//               <a
//                 href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
//                 <MapPinCheck className="mt-1 shrink-0 text-secondary" />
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

//       <section className="bg-white px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
//           <div className="lg:col-span-7">
//             <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
//               Procédure de déclaration
//             </span>

//             <h2 className="mt-6 text-4xl font-black text-primary md:text-5xl">
//               Les étapes essentielles.
//             </h2>

//             <div className="relative mt-10 space-y-7">
//               <div className="absolute bottom-4 left-5 top-4 w-0.5 bg-gradient-to-b from-secondary/70 to-transparent" />

//               {procedureSteps.map((step, index) => (
//                 <div key={step.title} className="relative flex gap-6">
//                   <div className="z-10 flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-black text-white shadow-lg">
//                     {index + 1}
//                   </div>

//                   <div className="flex-1 rounded-[2rem] bg-[#F7F8FB] p-6 ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
//                     <h3 className="text-xl font-black text-primary">
//                       {step.title}
//                     </h3>
//                     <p className="mt-3 text-sm font-bold leading-7 text-slate-600">
//                       {step.text}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-16">
//               <h2 className="text-3xl font-black text-primary">
//                 Documents à fournir
//               </h2>

//               <div className="mt-7 grid gap-5 sm:grid-cols-2">
//                 {documents.map((doc) => {
//                   const Icon = doc.icon;

//                   return (
//                     <div
//                       key={doc.title}
//                       className="group rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
//                       <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
//                         <Icon size={21} />
//                       </div>

//                       <h3 className="mt-5 text-lg font-black text-primary">
//                         {doc.title}
//                       </h3>
//                       <p className="mt-3 text-sm leading-7 text-slate-600">
//                         {doc.text}
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           <aside className="lg:col-span-5">
//             <div className="sticky top-28 overflow-hidden rounded-[2.75rem] bg-white shadow-2xl ring-1 ring-slate-100">
//               <div className="relative aspect-video overflow-hidden">
//                 <img
//                   alt="Ambassade Haïti CDMX"
//                   className="h-full w-full object-cover transition duration-700 hover:scale-105"
//                   src="https://www.haiti.org/wp-content/uploads/2022/05/IMG_0017.jpg"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

//                 <a
//                   href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-black text-white shadow-lg">
//                   <MapPinCheck size={16} />
//                   Ouvrir Maps
//                 </a>
//               </div>

//               <div className="p-7">
//                 <h3 className="text-2xl font-black text-primary">
//                   Coordonnées de l’Ambassade
//                 </h3>

//                 <div className="mt-6 space-y-4">
//                   <a
//                     href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
//                     <Map className="mt-1 shrink-0 text-secondary" size={18} />
//                     <div>
//                       <p className="font-black">Adresse</p>
//                       <p className="text-sm leading-6 text-slate-500">
//                         {emergencyContact.address}
//                       </p>
//                     </div>
//                   </a>

//                   <a
//                     href={`mailto:${emergencyContact.email}`}
//                     className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
//                     <Mail className="mt-1 shrink-0 text-secondary" size={18} />
//                     <div>
//                       <p className="font-black">Email consulaire</p>
//                       <p className="text-sm text-slate-500">
//                         {emergencyContact.email}
//                       </p>
//                     </div>
//                   </a>

//                   <div className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4">
//                     <Clock className="mt-1 shrink-0 text-secondary" size={18} />
//                     <div>
//                       <p className="font-black text-primary">Disponibilité</p>
//                       <p className="text-sm text-slate-500">
//                         {emergencyContact.hours}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-6 rounded-2xl border border-secondary/25 bg-secondary/10 p-5">
//                   <div className="mb-2 flex items-center gap-2">
//                     <ShieldCheck className="text-primary" size={18} />
//                     <span className="text-xs font-black uppercase text-primary">
//                       Note importante
//                     </span>
//                   </div>

//                   <p className="text-sm leading-7 text-slate-600">
//                     Le laissez-passer est un document temporaire. Il ne remplace
//                     pas un passeport ordinaire.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </section>

//       <section className="bg-[#C89B3C]/10 px-5 py-24 md:px-8">
//         <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
//           <div>
//             <h2 className="text-4xl font-black text-primary md:text-5xl">
//               Assistance de l’État haïtien.
//             </h2>

//             <p className="mt-6 text-base leading-8 text-slate-600">
//               L’Ambassade d’Haïti au Mexique assure la protection de ses
//               ressortissants. En cas de perte de documents, la section
//               consulaire peut vous orienter dans les démarches nécessaires.
//             </p>

//             <ul className="mt-8 space-y-4">
//               {[
//                 "Vérification de l’identité civile",
//                 "Orientation auprès des autorités compétentes",
//                 "Assistance aux situations sensibles ou urgentes",
//               ].map((item) => (
//                 <li key={item} className="flex items-center gap-3">
//                   <CheckCircle2 className="text-secondary" />
//                   <span className="font-bold text-slate-600">{item}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="relative">
//             <img
//               alt="Documents diplomatiques"
//               className="aspect-square w-full rounded-[2.75rem] object-cover shadow-2xl"
//               src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=90"
//             />

//             <div className="absolute right-5 top-5 rounded-2xl bg-secondary p-5 text-white shadow-xl">
//               <p className="text-3xl font-black">CDMX</p>
//               <p className="text-xs font-black uppercase text-white/70">
//                 Siège de la mission
//               </p>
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
  BadgeCheck,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  FileWarning,
  Mail,
  Map,
  MapPinCheck,
  Phone,
  Plane,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { emergencyContact } from "../../helpers/data/emergencyData";

const documents = [
  {
    icon: FileText,
    title: "Rapport de police",
    text: "L’original délivré par les autorités locales.",
  },
  {
    icon: BadgeCheck,
    title: "Preuve d’identité",
    text: "Copie du passeport, CIN, acte de naissance ou autre justificatif.",
  },
  {
    icon: Camera,
    title: "Photos d’identité",
    text: "Deux photos récentes, format passeport, fond clair.",
  },
  {
    icon: Plane,
    title: "Preuve de voyage",
    text: "Billet d’avion ou confirmation de déplacement si disponible.",
  },
];

const actionSteps = [
  {
    number: "01",
    icon: "🚨",
    title: "Déclarer la perte",
    desc: "Signalez immédiatement la perte ou le vol auprès des autorités locales si nécessaire.",
  },
  {
    number: "02",
    icon: "🛡️",
    title: "Protéger votre identité",
    desc: "Conservez tous les justificatifs et surveillez l’utilisation de vos documents.",
  },
  {
    number: "03",
    icon: "📄",
    title: "Préparer les documents",
    desc: "Rassemblez les pièces permettant de confirmer votre identité.",
  },
  {
    number: "04",
    icon: "🏛️",
    title: "Contacter l’Ambassade",
    desc: "Recevez une orientation et les démarches adaptées à votre situation.",
  },
];

export const PertePasseportPage = () => {
  const phoneClean = emergencyContact.phone.replaceAll(" ", "");
  const mapAddress = encodeURIComponent(emergencyContact.address);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_12%,rgba(210,16,52,0.62),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(0,32,159,0.58),transparent_36%)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:46px_46px]" />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

        <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            {/* <Link
              to="/urgences"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-white/70 backdrop-blur transition hover:bg-white hover:text-primary">
              <ArrowLeft size={17} />
              Retour aux urgences
            </Link> */}

            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <FileWarning size={16} />
              Passeport perdu ou volé
            </span>

            <h1 className="mt-8 max-w-3xl text-3xl font-black leading-tight md:text-6xl lg:text-5xl">
              Protégez votre identité et signalez la perte rapidement.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-white/70 md:text-base">
              Marche à suivre en cas de perte, vol ou détérioration grave de
              votre titre de voyage.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
                Appeler maintenant
                <Phone size={18} />
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur">
                Envoyer un email
                <Mail size={18} />
              </a>
            </div>
          </div>

          <aside className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
            <div className="bg-secondary p-8">
              <FileWarning size={40} className="text-white/90" />

              <h2 className="mt-6 text-2xl font-black">Action prioritaire</h2>

              <p className="mt-4 text-sm leading-8 text-white/75">
                Déclarez rapidement la perte ou le vol auprès des autorités
                locales si nécessaire, puis contactez l’Ambassade.
              </p>
            </div>

            <div className="space-y-3 p-6">
              <a
                href={`tel:${phoneClean}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <Phone className="text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-slate-400">
                    Téléphone d’urgence
                  </p>
                  <p className="font-black text-sm">{emergencyContact.phone}</p>
                </div>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <MapPinCheck className="mt-1 shrink-0 text-secondary" />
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
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#f1f1f1] px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div>
              <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                Plan d'action immédiat
              </span>

              <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
                Que devez-vous faire maintenant ?
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600 md:text-base">
                Suivez ces étapes dans l’ordre afin de protéger votre identité,
                sécuriser votre situation et recevoir une assistance consulaire
                adaptée.
              </p>

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {actionSteps.map((step) => (
                  <div
                    key={step.number}
                    className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                    {/* <div className="absolute right-0 -top-8 text-[80px] font-black text-slate-100 transition group-hover:scale-110">
                      {step.number}
                    </div> */}

                    <div className="absolute -right-10 bottom-0 size-40 rounded-full bg-primary/5 blur-3xl transition group-hover:bg-secondary/10" />

                    <div className="relative">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                        {step.icon}
                      </div>

                      <h3 className="mt-6 text-xl font-black text-primary">
                        {step.title}
                      </h3>

                      <p className="mt-4 text-[13px] leading-7 text-slate-600">
                        {step.desc}
                      </p>

                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-black text-secondary">
                        Étape {step.number}
                        <ArrowRight
                          size={16}
                          className="transition group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 overflow-hidden rounded-3xl border border-secondary/20 bg-gradient-to-r from-secondary/10 via-white to-primary/10 p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-[9.5px] font-black uppercase tracking-[0.22em] text-secondary">
                      Temps estimé
                    </p>

                    <h3 className="mt-2 md:text-xl text-lg font-black text-primary">
                      Procédure de première assistance
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    <div>
                      <p className="md:text-[16px] font-black text-primary">
                        10 min
                      </p>
                      <p className="text-xs font-bold text-slate-500">
                        Déclaration
                      </p>
                    </div>

                    <div>
                      <p className="md:text-[16px] font-black text-primary">
                        15 min
                      </p>
                      <p className="text-xs font-bold text-slate-500">
                        Préparation
                      </p>
                    </div>

                    <div>
                      <p className="md:text-[16px] font-black text-primary">
                        Immédiat
                      </p>
                      <p className="text-xs font-bold text-slate-500">
                        Contact
                      </p>
                    </div>

                    <div>
                      <p className="md:text-[16px] font-black text-primary">
                        Selon
                      </p>
                      <p className="text-xs font-bold text-slate-500">
                        Rendez-vous
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-black text-primary">
                Documents à fournir
              </h2>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                {documents.map((doc) => {
                  const Icon = doc.icon;

                  return (
                    <div
                      key={doc.title}
                      className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <h3 className="mt-5 text-lg font-black text-primary">
                        {doc.title}
                      </h3>

                      <p className="mt-3 text-[13px] leading-7 text-slate-600">
                        {doc.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-100">
              <div className="relative aspect-video overflow-hidden">
                <img
                  alt="Ambassade Haïti CDMX"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  src="https://www.haiti.org/wp-content/uploads/2022/05/IMG_0017.jpg"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[13px] font-black text-white shadow-lg">
                  <MapPinCheck size={16} />
                  Ouvrir Maps
                </a>
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-black text-primary">
                  Coordonnées de l’Ambassade
                </h3>

                <div className="mt-6 space-y-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
                    <Map className="mt-1 shrink-0 text-secondary" size={18} />
                    <div>
                      <p className="font-black">Adresse</p>
                      <p className="text-[13px] leading-6 text-slate-500">
                        {emergencyContact.address}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${emergencyContact.email}`}
                    className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4 transition hover:bg-primary hover:text-white">
                    <Mail className="mt-1 shrink-0 text-secondary" size={18} />
                    <div>
                      <p className="font-black">Email consulaire</p>
                      <p className="text-[13px] text-slate-500">
                        {emergencyContact.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4">
                    <Clock className="mt-1 shrink-0 text-secondary" size={18} />
                    <div>
                      <p className="font-black text-primary">Disponibilité</p>
                      <p className="text-[13px] text-slate-500">
                        {emergencyContact.hours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-secondary/25 bg-secondary/10 p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <ShieldCheck className="text-primary" size={18} />
                    <span className="text-[10px] font-black uppercase text-primary">
                      Note importante
                    </span>
                  </div>

                  <p className="text-[13px] leading-7 text-slate-600">
                    Le laissez-passer est un document temporaire. Il ne remplace
                    pas un passeport ordinaire.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#C89B3C]/10 px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-black text-primary md:text-4xl">
              Assistance de l’État haïtien.
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600">
              L’Ambassade d’Haïti au Mexique assure la protection de ses
              ressortissants. En cas de perte de documents, la section
              consulaire peut vous orienter dans les démarches nécessaires.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                "Vérification de l’identité civile",
                "Orientation auprès des autorités compétentes",
                "Assistance aux situations sensibles ou urgentes",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary" />
                  <span className="font-bold text-sm text-slate-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <img
              alt="Documents diplomatiques"
              className="aspect-square w-full rounded-3xl object-cover shadow-2xl"
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=90"
            />

            <div className="absolute right-5 top-5 rounded-2xl bg-secondary p-5 text-white shadow-xl">
              <p className="text-2xl font-black">CDMX</p>
              <p className="text-[9.5px] font-black uppercase text-white/70">
                Siège de la mission
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

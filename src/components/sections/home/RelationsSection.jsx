// import { ArrowUpRight, Handshake, Landmark, MapPinned } from "lucide-react";
// import { Link } from "react-router-dom";

// const milestones = [
//   { year: "1929", label: "Relations diplomatiques établies" },
//   { year: "1943", label: "Renforcement de la coopération bilatérale" },
//   { year: "Aujourd’hui", label: "Dialogue culturel, éducatif et économique" },
// ];

// export const RelationsSection = () => {
//   return (
//     <section className="relative overflow-hidden bg-primary px-5 py-20 text-white">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(210,16,52,0.25),transparent_35%)]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
//           <div>
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-[10px] font-black tracking-widest text-white">
//               Haïti × Mexique
//             </span>

//             <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-4xl">
//               Une relation fraternelle entre deux nations.
//             </h2>

//             <p className="mt-7 max-w-xl text-sm leading-8 text-white/75">
//               Les relations entre Haïti et le Mexique s’inscrivent dans une
//               histoire de respect, de solidarité et de coopération. Ce lien
//               diplomatique favorise les échanges culturels, l’éducation, le
//               dialogue institutionnel et les opportunités économiques.
//             </p>

//             <Link
//               to="/relations-haiti-mexique"
//               className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
//               Explorer les relations bilatérales
//               <ArrowUpRight size={18} />
//             </Link>
//           </div>

//           <div className="grid gap-5">
//             <div className="grid gap-5 md:grid-cols-3">
//               {milestones.map((item) => (
//                 <div
//                   key={item.year}
//                   className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
//                   <p className="text-2xl font-black text-white">{item.year}</p>
//                   <p className="mt-3 text-[12px] leading-relaxed text-white/65">
//                     {item.label}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             <div className="grid gap-5 md:grid-cols-3">
//               {[
//                 {
//                   icon: Handshake,
//                   title: "Coopération",
//                   desc: "Dialogue institutionnel et partenariats bilatéraux.",
//                 },
//                 {
//                   icon: Landmark,
//                   title: "Diplomatie",
//                   desc: "Présence officielle et représentation nationale.",
//                 },
//                 {
//                   icon: MapPinned,
//                   title: "Communauté",
//                   desc: "Accompagnement des citoyens haïtiens au Mexique.",
//                 },
//               ].map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <div
//                     key={item.title}
//                     className="rounded-2xl bg-white p-6 text-slate-900">
//                     <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
//                       <Icon size={24} />
//                     </div>

//                     <h3 className="font-black text-primary">{item.title}</h3>
//                     <p className="mt-3 text-[12px] leading-relaxed text-slate-500">
//                       {item.desc}
//                     </p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

import {
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  Handshake,
  Landmark,
} from "lucide-react";
import { Link } from "react-router-dom";

const timeline = [
  {
    year: "1929",
    title: "Relations officielles",
    desc: "Établissement des relations diplomatiques entre Haïti et le Mexique.",
  },
  {
    year: "1943",
    title: "Coopération renforcée",
    desc: "Développement du dialogue politique et institutionnel bilatéral.",
  },
  {
    year: "Aujourd’hui",
    title: "Partenariat vivant",
    desc: "Culture, éducation, solidarité et opportunités économiques.",
  },
];

const cooperation = [
  {
    icon: Landmark,
    title: "Dialogue diplomatique",
    desc: "Une relation fondée sur le respect, la souveraineté et la coopération.",
  },
  {
    icon: GraduationCap,
    title: "Éducation",
    desc: "Échanges académiques, formation et rapprochement des nouvelles générations.",
  },
  {
    icon: BookOpen,
    title: "Culture",
    desc: "Promotion des patrimoines, des arts et des identités partagées.",
  },
  {
    icon: Building2,
    title: "Opportunités",
    desc: "Développement de passerelles économiques et institutionnelles.",
  },
];

export const RelationsSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(210,16,52,0.28),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[10px] font-black tracking-widest text-white">
              <Handshake size={15} />
              Haïti × Mexique
            </span>

            <h2 className="mt-6 max-w-3xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Une alliance fraternelle, construite par l’histoire.
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-8 text-white/72">
            Les relations entre Haïti et le Mexique reposent sur une tradition
            de respect, d’amitié et de solidarité. Une relation diplomatique qui
            continue d’ouvrir des chemins dans la culture, l’éducation, le
            dialogue institutionnel et la coopération.
          </p>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-10">
          <div className="mb-10 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.28em] text-white/45">
                Ligne du temps diplomatique
              </p>
              <h3 className="mt-3 max-w-2xl text-2xl font-black md:text-3xl">
                De la reconnaissance officielle au partenariat contemporain.
              </h3>
            </div>

            <Link
              to="/relations-haiti-mexique"
              className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-primary transition hover:bg-slate-100 md:inline-flex">
              Voir l’histoire
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="relative grid gap-8 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-[2.1rem] hidden h-px bg-white/20 md:block" />

            {timeline.map((item) => (
              <div key={item.year} className="relative">
                <div className="mb-6 flex size-16 items-center justify-center rounded-full border border-white/20 bg-primary text-lg font-black shadow-2xl shadow-black/20">
                  {item.year === "Aujourd’hui" ? "∞" : item.year}
                </div>

                <div className="rounded-2xl bg-white p-6 text-slate-900">
                  <p className="text-sm font-black text-secondary">
                    {item.year}
                  </p>
                  <h4 className="mt-2 text-xl font-black text-primary">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/relations-haiti-mexique"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-primary transition hover:bg-slate-100 md:hidden">
            Voir l’histoire
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cooperation.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:bg-white/15">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
                  <Icon size={23} />
                </div>

                <h3 className="font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// import { ArrowUpRight, CalendarDays, Radio } from "lucide-react";
// import { Link } from "react-router-dom";

// const heroImage =
//   "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1800&q=90";

// export const ActualitesHeroSection = () => {
//   return (
//     <section className="relative isolate min-h-[82vh] overflow-hidden bg-primary">
//       <img
//         src={heroImage}
//         alt="Actualités de l’Ambassade d’Haïti au Mexique"
//         className="absolute inset-0 -z-20 h-full w-full object-cover"
//       />

//       <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/20" />
//       <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_35%,rgba(210,16,52,0.45),transparent_32%)]" />
//       <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/20" />

//       <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//       <div className="mx-auto flex min-h-[82vh] max-w-7xl items-center px-5 py-20 md:px-8">
//         <div className="max-w-4xl">
//           <div className="mb-8 flex items-center gap-4">
//             <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[10px] font-black tracking-widest text-white">
//               <Radio size={14} />
//               Portail d’information
//             </span>
//           </div>

//           <h1 className="max-w-5xl text-3xl font-black leading-[1.1] tracking-wider text-white md:text-4xl lg:text-5xl">
//             Actualités, communiqués et{" "}
//             <span className="text-tertiary-fixed-dim">
//               activités officielles
//             </span>
//           </h1>

//           <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
//             Suivez les annonces de l’Ambassade, les informations consulaires,
//             les événements institutionnels et les initiatives liées à la
//             communauté haïtienne au Mexique.
//           </p>

//           <div className="mt-10 mb-15 flex gap-3">
//             <Link
//               to="/actualites"
//               className="inline-flex items-center justify-center gap-2 rounded-md bg-white p-4 text-xs font-black text-primary shadow-2xl transition hover:-translate-y-0.5 hover:bg-slate-100 md:rounded-full md:px-7 md:py-4 md:text-sm">
//               Voir les nouvelles
//               <ArrowUpRight size={18} className="hidden md:block" />
//             </Link>

//             <Link
//               to="/communaute"
//               className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 p-4 text-xs font-black text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-secondary/90 md:rounded-full md:px-7 md:py-4 md:text-sm">
//               <CalendarDays size={18} className="hidden md:block" />
//               Communauté haïtienne
//             </Link>
//           </div>
//         </div>
//       </div>

//       <div className="absolute bottom-8 right-8 hidden max-w-xs border-l border-white/25 pl-5 text-xs leading-relaxed text-white/70 md:block md:text-sm">
//         <p className="font-semibold text-white">Information officielle</p>
//         <p className="mt-1">
//           Un espace dédié aux communiqués, événements et annonces de la mission
//           diplomatique.
//         </p>
//       </div>
//     </section>
//   );
// };

import { ArrowUpRight, CalendarDays, Newspaper, Radio } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1800&q=90";

export const ActualitesHeroSection = () => {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Actualités de l’Ambassade d’Haïti au Mexique"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/90 to-primary/35" />

      <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-transparent to-slate-950/25" />

      <div className="absolute inset-0 -z-10 bg-[radial-linear(circle_at_80%_25%,rgba(210,16,52,0.45),transparent_32%)]" />

      <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_450px]">
          {/* LEFT */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <Radio size={14} />
              Portail d’information
            </span>

            <h1 className="mt-8 max-w-4xl text-3xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-5xl">
              Actualités, communiqués et{" "}
              <span className="text-tertiary-fixed-dim">
                annonces officielles.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
              Consultez les dernières informations de l’Ambassade, les
              actualités consulaires, les événements institutionnels et les
              annonces destinées à la communauté haïtienne au Mexique.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/actualites"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
                Voir les actualités
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
                Nous contacter
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            {/* <div className="absolute -inset-2 rounded-[2.7rem] bg-white/10 blur-xl" /> */}

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl">
              {/* <div className="h-2 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" /> */}

              <div className="p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Newspaper size={22} />
                  </div>

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-secondary">
                      Communiqué officiel
                    </p>

                    <p className="text-xs text-slate-400">
                      Publication récente
                    </p>
                  </div>
                </div>

                <h2 className="text-xl font-black leading-tight text-primary">
                  Nouvelle procédure pour les rendez-vous consulaires.
                </h2>

                <p className="mt-5 text-[13px] leading-7 text-slate-500">
                  L’Ambassade informe les usagers des nouvelles modalités de
                  prise de rendez-vous afin d’améliorer l’accès aux services
                  consulaires et de réduire les délais de traitement.
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <CalendarDays size={16} />
                    15 Juin 2026
                  </div>

                  <Link
                    to="/actualites"
                    className="inline-flex items-center gap-2 text-sm font-black text-secondary">
                    Lire l’article
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-[9.5px] font-black uppercase tracking-widest text-white/40">
            L’Union Fait La Force
          </p>
        </div>
      </div>
    </section>
  );
};

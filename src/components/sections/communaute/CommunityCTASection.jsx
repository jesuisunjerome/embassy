// import { ArrowRight, HeartHandshake, Mail, Users } from "lucide-react";
// import { Link } from "react-router-dom";

// export const CommunityCTASection = () => {
//   return (
//     <section className="relative overflow-hidden bg-primary px-5 py-20 text-white md:px-8">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.35),transparent_32%)]" />

//       <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

//       <div className="relative mx-auto max-w-7xl">
//         <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl">
//           <div className="grid lg:grid-cols-[1fr_420px]">
//             <div className="p-8 md:p-14">
//               <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
//                 <HeartHandshake size={15} />
//                 Ensemble plus forts
//               </span>

//               <h2 className="mt-6 max-w-4xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
//                 Vous n’êtes jamais seul.
//               </h2>

//               <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75">
//                 L’Ambassade et la communauté haïtienne au Mexique travaillent
//                 ensemble pour favoriser l’intégration, l’entraide, la réussite
//                 académique, professionnelle et humaine.
//               </p>

//               <div className="mt-10 flex flex-col gap-3 sm:flex-row">
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
//                   Contacter l’Ambassade
//                   <ArrowRight size={18} />
//                 </Link>

//                 <Link
//                   to="/services"
//                   className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
//                   Voir les services
//                 </Link>
//               </div>
//             </div>

//             <div className="bg-white/5 p-8 md:p-12">
//               <div className="space-y-5">
//                 <div className="rounded-2xl bg-white/10 p-5">
//                   <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
//                     <Users size={22} />
//                   </div>

//                   <h3 className="font-black">Réseau communautaire</h3>

//                   <p className="mt-2 text-sm leading-7 text-white/65">
//                     Étudiants, familles, professionnels et associations.
//                   </p>
//                 </div>

//                 <div className="rounded-2xl bg-white/10 p-5">
//                   <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
//                     <Mail size={22} />
//                   </div>

//                   <h3 className="font-black">Accompagnement</h3>

//                   <p className="mt-2 text-sm leading-7 text-white/65">
//                     Orientation, information et assistance via l’Ambassade.
//                   </p>
//                 </div>

//                 <div className="rounded-2xl bg-white p-5 text-primary">
//                   <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
//                     Notre mission
//                   </p>

//                   <p className="mt-3 text-sm leading-7 text-slate-600">
//                     Renforcer les liens entre les Haïtiens vivant au Mexique et
//                     promouvoir une communauté solidaire, active et engagée.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="border-t border-white/10 px-8 py-6 md:px-14">
//             <p className="text-center text-xs font-black uppercase tracking-[0.35em] text-white/35">
//               L’Union Fait La Force
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

import {
  ArrowRight,
  HeartHandshake,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

export const CommunityCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-8 md:p-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <HeartHandshake size={15} />
              Ensemble plus forts
            </span>

            <h2 className="mt-6 max-w-4xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
              La communauté commence par un lien.
            </h2>

            <p className="mt-6 max-w-2xl text-[16px] leading-8 text-white/75">
              Que vous soyez étudiant, parent, professionnel, bénévole,
              entrepreneur ou nouvel arrivant, l’Ambassade et la communauté
              haïtienne au Mexique sont là pour vous orienter.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Contacter l’Ambassade
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
                Services consulaires
              </Link>
            </div>
          </div>

          <div className="grid gap-4 bg-white/5 p-6 md:p-8">
            {[
              {
                icon: Users,
                title: "Rejoindre",
                desc: "Rester connecté aux informations et aux initiatives communautaires.",
              },
              {
                icon: Mail,
                title: "Partager",
                desc: "Faire connaître une association, un projet ou un besoin prioritaire.",
              },
              {
                icon: ShieldCheck,
                title: "Être accompagné",
                desc: "Accéder aux ressources consulaires et aux orientations utiles.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-2xl bg-white/10 p-5">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-black text-white">{item.title}</h3>

                  <p className="mt-2 text-sm leading-7 text-white/65">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-white/10 px-8 py-6 text-center lg:col-span-2">
            <p className="text-[9.5px] font-black uppercase tracking-widest text-white/40">
              L’Union Fait La Force
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

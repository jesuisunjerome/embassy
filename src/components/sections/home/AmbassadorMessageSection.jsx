import { ArrowUpRight, Quote } from "lucide-react";
import { Link } from "react-router-dom";

const ambassadorImage =
  "https://img.magnific.com/free-photo/medium-shot-man-working-as-real-estate-agent_23-2151064827.jpg";

export const AmbassadorMessageSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-primary/10" />
          <div className="absolute -bottom-8 right-6 h-44 w-44 rounded-full bg-secondary/10" />

          <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-2xl shadow-slate-900/10">
            <img
              src={ambassadorImage}
              alt="Ambassadeur d’Haïti au Mexique"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/85 to-transparent p-8 text-white">
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 bg-tertiary-fixed-dim inline-flex p-2 rounded-full ">
                Message officiel
              </p>
              <h3 className="mt-2 text-2xl font-black">
                Ambassade de la République d’Haïti
              </h3>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-6 flex size-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
            <Quote size={28} />
          </div>

          <span className="text-xs font-black bg-secondary text-white tracking-widest rounded-full px-4 py-2">
            Mot de l’Ambassade
          </span>

          <h2 className="mt-5 max-w-3xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une présence diplomatique au service de la communauté et du
            dialogue.
          </h2>

          <p className="mt-7 text-sm leading-8 text-slate-600">
            L’Ambassade de la République d’Haïti au Mexique œuvre chaque jour au
            renforcement des liens d’amitié, de coopération et de solidarité
            entre Haïti et le Mexique. Notre mission est d’accompagner les
            citoyens haïtiens, de faciliter les démarches consulaires et de
            promouvoir une image forte, digne et ouverte d’Haïti.
          </p>

          <p className="mt-5 text-sm leading-8 text-slate-600">
            À travers ce portail, nous souhaitons offrir un accès clair aux
            informations officielles, aux services essentiels et aux initiatives
            culturelles, économiques et diplomatiques qui rapprochent nos deux
            nations.
          </p>

          <div className="mt-9 border-l-4 border-secondary pl-5">
            <p className="text-[9.5px] font-black uppercase tracking-widest text-white/40">
              L’Union Fait La Force
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Devise nationale de la République d’Haïti
            </p>
          </div>

          <Link
            to="/ambassade"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-primary/90">
            Découvrir l’Ambassade
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Factory,
  Leaf,
  Ship,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const opportunities = [
  {
    title: "Commerce",
    desc: "Identification d’espaces d’échange commercial et de coopération entre acteurs économiques.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Agriculture",
    desc: "Produits locaux, chaînes de valeur, transformation et initiatives durables.",
    icon: Leaf,
  },
  {
    title: "Industrie légère",
    desc: "Textile, production, services et partenariats productifs.",
    icon: Factory,
  },
  {
    title: "Connectivité",
    desc: "Transport, logistique, mobilité régionale et échanges entre marchés.",
    icon: Ship,
  },
];

export const RelationsEconomicSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <TrendingUp size={15} />
              Opportunités économiques
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Des perspectives pour bâtir de nouveaux partenariats.
            </h2>
          </div>

          <p className="text-sm leading-8 text-slate-600">
            Les relations Haïti–Mexique peuvent ouvrir des espaces de
            coopération économique dans le commerce, l’agriculture, l’industrie,
            la logistique, les services et les initiatives d’investissement.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {opportunities.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-[2rem] bg-[#F7F8FB] p-7 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-slate-900/10">
                <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-black text-primary">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl bg-primary">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 text-white md:p-12">
              <p className="inline-flex text-xs font-black bg-secondary px-4 py-2 rounded-full tracking-widest text-white">
                Diplomatie économique
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                Coopérer pour transformer les opportunités en projets.
              </h3>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
                L’Ambassade facilite le dialogue entre institutions, acteurs
                économiques et partenaires potentiels afin de promouvoir une
                coopération responsable et durable.
              </p>

              <Link
                to="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Proposer une collaboration
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="relative min-h-[360px]">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90"
                alt="Coopération économique"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

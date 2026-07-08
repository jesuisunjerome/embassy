import {
  ArrowUpRight,
  History,
  Mountain,
  Palette,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const pillars = [
  {
    title: "Histoire & Patrimoine",
    description:
      "De la première république noire indépendante aux monuments historiques du Nord.",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=90",
    icon: History,
    path: "/haiti/heritage-page",
    featured: true,
  },
  {
    title: "Culture & Traditions",
    description:
      "Musique, art, gastronomie, spiritualité et expressions populaires.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90",
    icon: Palette,
    path: "/haiti/culture-traditions",
  },
  {
    title: "Tourisme & Paysages",
    description:
      "Plages, montagnes, villes historiques et destinations caribéennes.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    icon: Mountain,
    path: "/haiti/tourisme",
  },
  {
    title: "Économie & Opportunités",
    description:
      "Tourisme, agriculture, énergie, artisanat, innovation et investissement.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90",
    icon: TrendingUp,
    path: "/haiti/investment",
  },
];

export const HaitiPillarsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl text-center mx-auto">
          <span className="inline-flex mb-5 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Parcours de découverte
          </span>
          <div>
            <h2 className="mb-2 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Les piliers d’une identité nationale vivante.
            </h2>
            <p className="max-w-2xl text-sm leading-8 text-slate-600">
              Explorez les grandes dimensions d’Haïti : son histoire fondatrice,
              sa culture vibrante, ses paysages exceptionnels et son potentiel
              de développement.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`group relative min-h-[430px] overflow-hidden rounded-[2rem] shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  item.featured ? "lg:col-span-1" : ""
                }`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />

                <div className="absolute left-6 top-6 flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                  <Icon size={25} />
                </div>

                <div className="absolute bottom-0 p-7 text-white">
                  <h3 className="text-2xl font-black">{item.title}</h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                    {item.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-black">
                    Découvrir
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import {
  ArrowUpRight,
  Factory,
  Leaf,
  Lightbulb,
  Palmtree,
  Sun,
} from "lucide-react";
import { Link } from "react-router-dom";

const sectors = [
  {
    title: "Tourisme",
    desc: "Développement hôtelier, écotourisme, patrimoine et expériences culturelles.",
    icon: Palmtree,
  },
  {
    title: "Agriculture",
    desc: "Café, cacao, mangue, produits locaux et chaînes de valeur durables.",
    icon: Leaf,
  },
  {
    title: "Énergie",
    desc: "Solutions renouvelables, solaire, infrastructures et accès énergétique.",
    icon: Sun,
  },
  {
    title: "Industrie",
    desc: "Textile, transformation, production locale et zones d’activité.",
    icon: Factory,
  },
];

export const HaitiInvestmentSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Lightbulb size={15} />
            Opportunités
          </span>

          <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Investir dans le potentiel d’avenir d’Haïti.
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-600">
            Haïti dispose d’atouts importants dans le tourisme, l’agriculture,
            l’énergie, l’industrie légère, l’artisanat et les initiatives
            créatives. Ces secteurs représentent des opportunités pour bâtir des
            partenariats durables.
          </p>

          <Link
            to="/haiti/investment"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
            Explorer les opportunités
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {sectors.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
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
      </div>
    </section>
  );
};

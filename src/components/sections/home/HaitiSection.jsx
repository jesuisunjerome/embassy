import {
  ArrowUpRight,
  Mountain,
  Palette,
  Palmtree,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  {
    title: "Histoire & patrimoine",
    desc: "Une nation fondée sur la liberté, la mémoire et la résilience.",
    path: "/haiti/heritage-page",
    icon: Mountain,
    image:
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Culture & traditions",
    desc: "Art, musique, littérature, spiritualité et identité caribéenne.",
    path: "/haiti/culture-traditions",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tourisme & paysages",
    desc: "Montagnes, plages, citadelles et destinations d’exception.",
    path: "/haiti/tourisme",
    icon: Palmtree,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
];

export const HaitiSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <Sparkles size={14} />
              Découvrir Haïti
            </span>

            <h2 className="mt-5 max-w-xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              La Perle des Antilles, entre mémoire et avenir.
            </h2>
          </div>

          <Link
            to="/haiti"
            className="inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
            Explorer Haïti
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`group relative min-h-[440px] overflow-hidden rounded-2xl ${
                  index === 1 ? "lg:translate-y-0" : ""
                }`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

                <div className="absolute left-6 top-6 flex size-14 items-center justify-center rounded-2xl bg-white/70 text-secondary backdrop-blur">
                  <Icon size={26} />
                </div>

                <div className="absolute bottom-0 p-7 text-white">
                  <h3 className="text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                    {item.desc}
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

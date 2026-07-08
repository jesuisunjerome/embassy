import {
  ArrowUpRight,
  Music4,
  Palette,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "react-router-dom";

const cultureItems = [
  {
    title: "Gastronomie créole",
    desc: "Saveurs épicées, traditions familiales et héritage culinaire caribéen.",
    icon: UtensilsCrossed,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Art & peinture",
    desc: "Couleurs, symboles, spiritualité et imagination au cœur de l’expression haïtienne.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Musique & rythmes",
    desc: "Kompa, rara, jazz créole et sons populaires qui traversent les générations.",
    icon: Music4,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=90",
  },
];

export const HaitiCultureSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Sparkles size={15} />
            Culture & traditions
          </span>

          <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une culture vibrante, expressive et profondément caribéenne.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Haïti se distingue par une richesse culturelle exceptionnelle :
            musique, peinture, gastronomie, littérature, artisanat, carnaval et
            traditions populaires donnent à la nation une identité puissante et
            immédiatement reconnaissable.
          </p>

          <Link
            to="/haiti/culture-traditions"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
            Explorer la culture
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5">
          {cultureItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`group overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  index === 1 ? "lg:translate-x-8" : ""
                }`}>
                <div className="grid sm:grid-cols-[180px_1fr]">
                  <div className="relative min-h-[180px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-xl font-black text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

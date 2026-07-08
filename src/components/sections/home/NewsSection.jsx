import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const news = [
  {
    date: "24 octobre 2024",
    category: "Coopération",
    title: "Renforcement du dialogue bilatéral entre Haïti et le Mexique",
    desc: "L’Ambassade poursuit ses initiatives visant à consolider les liens diplomatiques, culturels et institutionnels.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80",
  },
  {
    date: "18 octobre 2024",
    category: "Culture",
    title: "Mois de la culture haïtienne au Mexique",
    desc: "Une programmation dédiée à l’art, à la mémoire, à la gastronomie et aux traditions haïtiennes.",
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80",
  },
  {
    date: "12 octobre 2024",
    category: "Consulat",
    title: "Modernisation progressive des services consulaires",
    desc: "De nouveaux outils numériques visent à améliorer l’accès aux informations et aux démarches officielles.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
];

export const NewsSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs bg-secondary px-4 py-2 rounded-full font-black  tracking-widest text-white">
              Actualités
            </span>

            <h2 className="mt-5 max-w-xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Communiqués et informations officielles.
            </h2>
          </div>

          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
            Voir toutes les actualités
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-black text-secondary backdrop-blur">
                  {item.category}
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-bold text-slate-400">
                  <CalendarDays size={14} />
                  {item.date}
                </div>

                <h3 className="text-lg font-bold leading-tight text-primary">
                  {item.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-slate-500">
                  {item.desc}
                </p>

                <Link
                  to="/actualites"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-black text-secondary">
                  Lire la suite
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

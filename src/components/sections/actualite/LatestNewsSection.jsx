import {
  ArrowUpRight,
  CalendarDays,
  Megaphone,
  Newspaper,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const featured = {
  category: "Communiqué officiel",
  title: "Nouvelle procédure pour les rendez-vous consulaires",
  desc: "L’Ambassade informe les usagers des nouvelles modalités de prise de rendez-vous afin d’améliorer l’accès aux services consulaires.",
  date: "15 Juin 2026",
  image:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
};

const news = [
  {
    category: "Événement",
    title: "Rencontre avec la communauté haïtienne au Mexique",
    date: "12 Juin 2026",
    icon: Users,
  },
  {
    category: "Consulaire",
    title: "Informations importantes pour les demandes de passeport",
    date: "08 Juin 2026",
    icon: Newspaper,
  },
  //   {
  //     category: "Annonce",
  //     title: "Participation à une activité culturelle bilatérale",
  //     date: "02 Juin 2026",
  //     icon: Megaphone,
  //   },
];

export const LatestNewsSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Dernières actualités
            </span>

            <h2 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Informations récentes de la mission.
            </h2>
          </div>

          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-sm font-black text-primary hover:text-secondary">
            Voir toutes les nouvelles
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <div className="grid md:grid-cols-[0.95fr_1.05fr]">
              <div className="relative min-h-[380px] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent md:hidden" />
              </div>

              <div className="p-8 md:p-10">
                <p className="text-[9.5px] font-black uppercase tracking-widest text-secondary">
                  {featured.category}
                </p>

                <h3 className="mt-5 text-xl font-black leading-tight text-primary md:text-2xl">
                  {featured.title}
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-500">
                  {featured.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
                  <CalendarDays size={16} />
                  {featured.date}
                </div>

                <Link
                  to="/actualites"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
                  Lire le communiqué
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </article>

          <div className="grid gap-4">
            {news.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to="/actualites"
                  className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-5 flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={18} />
                  </div>

                  <p className="text-[9.5px] font-black uppercase tracking-[0.2em] text-secondary">
                    {item.category}
                  </p>

                  <h3 className="mt-3 text-[16px] font-black leading-tight text-primary">
                    {item.title}
                  </h3>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-bold text-slate-400">
                      <CalendarDays size={14} />
                      {item.date}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-secondary transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

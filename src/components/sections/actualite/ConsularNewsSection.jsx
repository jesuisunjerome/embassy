import {
  ArrowUpRight,
  CalendarDays,
  FileBadge2,
  IdCard,
  Plane,
  Stamp,
} from "lucide-react";
import { Link } from "react-router-dom";

const consularNews = [
  {
    title: "Passeport",
    desc: "Informations sur les délais, pièces requises et suivi des demandes.",
    icon: Plane,
    path: "/services/passeport",
  },
  {
    title: "Visa",
    desc: "Conditions d’entrée, demandes et orientations consulaires.",
    icon: IdCard,
    path: "/services/visa",
  },
  {
    title: "Rendez-vous",
    desc: "Mises à jour sur la disponibilité des créneaux consulaires.",
    icon: CalendarDays,
    path: "/services/rendez-vous",
  },
  {
    title: "Légalisation",
    desc: "Authentification de documents et procédures administratives.",
    icon: Stamp,
    path: "/services/legalisation",
  },
  {
    title: "État civil",
    desc: "Naissance, mariage, décès et documents familiaux.",
    icon: FileBadge2,
    path: "/services/etat-civil",
  },
];

export const ConsularNewsSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl mx-auto text-center">
          <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Actualités consulaires
          </span>

          <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Informations utiles pour vos démarches.
          </h2>

          <p className="text-sm leading-8 text-slate-600">
            Retrouvez les mises à jour liées aux services consulaires les plus
            demandés.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {consularNews.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`group rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  index === 0
                    ? "bg-primary text-white md:col-span-2 lg:col-span-2"
                    : "bg-[#F7F8FB]"
                }`}>
                <div
                  className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
                    index === 0
                      ? "bg-white text-primary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={25} />
                </div>

                <h3
                  className={`text-xl font-black ${
                    index === 0 ? "text-white" : "text-primary"
                  }`}>
                  {item.title}
                </h3>

                <p
                  className={`mt-4 text-sm leading-7 ${
                    index === 0 ? "text-white/75" : "text-slate-500"
                  }`}>
                  {item.desc}
                </p>

                <span
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-black ${
                    index === 0 ? "text-white" : "text-secondary"
                  }`}>
                  Consulter
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

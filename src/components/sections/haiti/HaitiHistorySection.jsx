import {
  ArrowUpRight,
  Flag,
  Handshake,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const history = [
  {
    year: "1492",
    title: "Hispaniola",
    desc: "L’île entre dans l’histoire mondiale avec l’arrivée européenne dans les Caraïbes.",
    icon: Landmark,
  },
  {
    year: "1804",
    title: "Indépendance",
    desc: "Haïti devient la première république noire indépendante du monde.",
    icon: Flag,
    featured: true,
  },
  {
    year: "1820",
    title: "Citadelle Laferrière",
    desc: "Symbole monumental de souveraineté, de défense et de mémoire nationale.",
    icon: ShieldCheck,
  },
  {
    year: "Aujourd’hui",
    title: "Mémoire vivante",
    desc: "Un patrimoine qui continue d’inspirer la culture, la diplomatie et l’identité haïtienne.",
    icon: Handshake,
  },
];

export const HaitiHistorySection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl mx-auto text-center">
          <span className="text-xs font-black tracking-widest bg-secondary text-white px-4 py-2 rounded-full">
            Histoire & patrimoine
          </span>

          <div className="mt-5">
            <h2 className="text-2xl mb-2 font-black leading-tight tracking-tight text-primary md:text-4xl">
              Une histoire fondatrice pour les peuples libres.
            </h2>

            <p className="max-w-2xl text-sm leading-8 text-slate-500">
              Haïti occupe une place unique dans l’histoire universelle : celle
              d’un peuple qui a transformé la lutte pour la liberté en naissance
              d’une nation souveraine.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {history.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.year}
                className={`rounded-[2rem] p-7 transition duration-500 hover:-translate-y-1 ${
                  item.featured
                    ? "bg-primary text-white shadow-2xl shadow-primary/20"
                    : "bg-[#F7F8FB] text-slate-900 hover:bg-white hover:shadow-xl"
                }`}>
                <div
                  className={`mb-8 flex size-14 items-center justify-center rounded-2xl ${
                    item.featured
                      ? "bg-white text-primary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={26} />
                </div>

                <p
                  className={`text-3xl font-black ${
                    item.featured ? "text-white" : "text-primary"
                  }`}>
                  {item.year}
                </p>

                <h3
                  className={`mt-4 text-xl font-black ${
                    item.featured ? "text-white" : "text-primary"
                  }`}>
                  {item.title}
                </h3>

                <p
                  className={`mt-4 text-sm leading-7 ${
                    item.featured ? "text-white/75" : "text-slate-500"
                  }`}>
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>

        <Link
          to="/haiti/heritage-page"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
          Explorer le patrimoine
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
};

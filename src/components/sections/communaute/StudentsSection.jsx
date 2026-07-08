import {
  ArrowUpRight,
  BookOpenCheck,
  GraduationCap,
  LibraryBig,
  MapPinned,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const studentResources = [
  {
    title: "Orientation académique",
    desc: "Informations utiles pour comprendre les démarches, documents et premières étapes.",
    icon: BookOpenCheck,
  },
  {
    title: "Vie étudiante",
    desc: "Conseils pour l’intégration, le logement, les transports et la vie quotidienne.",
    icon: UsersRound,
  },
  {
    title: "Réseau universitaire",
    desc: "Lien avec les étudiants haïtiens présents dans différentes villes du Mexique.",
    icon: LibraryBig,
  },
  {
    title: "Accompagnement",
    desc: "Orientation vers les ressources consulaires et communautaires disponibles.",
    icon: MapPinned,
  },
];

export const StudentsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <GraduationCap size={15} />
              Étudiants & boursiers
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Un accompagnement pensé pour les étudiants haïtiens.
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600">
              Étudier au Mexique représente une opportunité précieuse. Cette
              section centralise les ressources, orientations et liens utiles
              pour faciliter l’intégration académique, sociale et consulaire.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
              Demander une orientation
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {studentResources.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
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

        <div className="mt-16 overflow-hidden rounded-2xl bg-primary text-white">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-8 md:p-12">
              <p className="inline-flex text-xs font-black bg-secondary px-4 py-2 rounded-full tracking-widest text-white">
                Parcours étudiant
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                S’intégrer, réussir et rester connecté à la communauté.
              </h3>
            </div>

            <div className="bg-white/10 p-8 md:p-12">
              <p className="text-base leading-8 text-white/75">
                L’Ambassade encourage les étudiants à rester en contact avec la
                communauté, à s’informer sur les services consulaires et à
                participer aux initiatives académiques et culturelles.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Orientation", "Intégration", "Communauté"].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-white/10 p-4 text-sm font-black">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import {
  ArrowUpRight,
  BookOpenCheck,
  GraduationCap,
  LibraryBig,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const educationItems = [
  {
    title: "Mobilité étudiante",
    desc: "Parcours universitaires, échanges académiques et accompagnement des étudiants haïtiens au Mexique.",
    icon: GraduationCap,
  },
  {
    title: "Formation",
    desc: "Renforcement des compétences, coopération technique et programmes de développement professionnel.",
    icon: BookOpenCheck,
  },
  {
    title: "Universités",
    desc: "Dialogue avec les institutions d’enseignement supérieur et centres de recherche.",
    icon: LibraryBig,
  },
  {
    title: "Communauté académique",
    desc: "Lien avec les étudiants, chercheurs, professeurs et anciens bénéficiaires de programmes de coopération.",
    icon: UsersRound,
  },
];

export const RelationsEducationSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <GraduationCap size={15} />
              Éducation & échanges
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Former des ponts entre les nouvelles générations.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              L’éducation occupe une place essentielle dans les relations entre
              Haïti et le Mexique. Les échanges académiques renforcent les
              compétences, rapprochent les institutions et créent des liens
              durables entre les jeunes générations.
            </p>

            <Link
              to="/communaute"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
              Ressources pour étudiants
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {educationItems.map((item) => {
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

        <div className="mt-16 rounded-2xl bg-primary p-8 text-white md:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="inline-flex text-xs bg-secondary px-4 py-2 rounded-full font-black tracking-widest text-white">
                Coopération académique
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                Des opportunités pour apprendre, servir et transformer.
              </h3>
            </div>

            <p className="text-base leading-8 text-white/75">
              Les programmes éducatifs, les bourses, les formations et les
              partenariats universitaires contribuent à l’émergence de profils
              capables de renforcer les institutions, les communautés et les
              initiatives de développement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

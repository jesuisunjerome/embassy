import {
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  HeartHandshake,
  Palette,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const cooperationAreas = [
  {
    title: "Dialogue institutionnel",
    desc: "Renforcement des échanges entre autorités, missions diplomatiques et institutions publiques.",
    icon: Building2,
  },
  {
    title: "Éducation",
    desc: "Programmes académiques, mobilité étudiante, formation et coopération universitaire.",
    icon: GraduationCap,
  },
  {
    title: "Culture",
    desc: "Promotion des patrimoines, des arts, de la mémoire et des expressions culturelles.",
    icon: Palette,
  },
  {
    title: "Communauté",
    desc: "Accompagnement de la diaspora, des étudiants, familles et professionnels haïtiens au Mexique.",
    icon: Users,
  },
];

export const RelationsCooperationSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-[0.22em] text-white">
              <HeartHandshake size={15} />
              Coopération stratégique
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Des passerelles solides entre deux nations.
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600">
              La coopération entre Haïti et le Mexique s’appuie sur le dialogue,
              la solidarité, l’éducation, la culture et la recherche de
              solutions communes aux défis régionaux.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
              Contacter la mission
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {cooperationAreas.map((item) => {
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
              <BookOpen size={46} className="text-white/70" />

              <h3 className="mt-6 text-3xl font-black leading-tight md:text-4xl">
                Éducation, culture et solidarité comme axes de rapprochement.
              </h3>
            </div>

            <div className="bg-white/10 p-8 md:p-12">
              <p className="text-base leading-8 text-white/75">
                Les initiatives bilatérales contribuent à renforcer la présence
                haïtienne au Mexique, à valoriser la culture haïtienne et à
                construire de nouveaux espaces de collaboration académique,
                sociale et institutionnelle.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Éducation", "Culture", "Solidarité"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white/10 p-4 text-sm font-black">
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

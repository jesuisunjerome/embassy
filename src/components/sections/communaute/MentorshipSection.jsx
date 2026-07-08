import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const journey = [
  {
    title: "Étudiants",
    desc: "Découvrir, apprendre et s’intégrer.",
    icon: GraduationCap,
  },
  {
    title: "Professionnels",
    desc: "Développer son expérience et son réseau.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Mentors",
    desc: "Partager ses connaissances avec les nouvelles générations.",
    icon: HeartHandshake,
  },
  {
    title: "Leaders",
    desc: "Contribuer au rayonnement de la communauté.",
    icon: Users,
  },
];

export const MentorshipSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(0,32,159,0.45),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.35),transparent_32%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Sparkles size={15} />
            Programme de mentorat
          </span>

          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-4xl">
            Construisons l’avenir ensemble.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[13px] leading-8 text-white/70">
            La force d’une communauté ne se mesure pas uniquement par sa taille,
            mais par sa capacité à transmettre l’expérience, le savoir et les
            opportunités aux générations suivantes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="relative">
                <article className="h-full rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur">
                  <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-black">{item.title}</h3>

                  <p className="mt-4 text-[13px] leading-7 text-white/65">
                    {item.desc}
                  </p>
                </article>

                {index < journey.length - 1 && (
                  <div className="absolute -right-6 top-1/2 hidden -translate-y-1/2 lg:block">
                    <ArrowRight size={25} className="text-white/30" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur">
          <div className="grid lg:grid-cols-[1fr_320px]">
            <div className="p-8 md:p-12">
              <p className="inline-flex text-xs font-black bg-secondary px-4 py-2 rounded-full tracking-widest text-white">
                Initiative communautaire
              </p>

              <h3 className="mt-4 text-2xl font-black leading-tight md:text-4xl">
                Vous souhaitez devenir mentor ou bénéficier d’un accompagnement
                ?
              </h3>

              <p className="mt-5 max-w-3xl text-sm leading-8 text-white/70">
                Étudiants, jeunes diplômés, entrepreneurs et professionnels
                peuvent contribuer au développement de la communauté en
                partageant leurs expériences et leurs conseils.
              </p>
            </div>

            <div className="flex items-center justify-center bg-white/5 p-8">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Rejoindre le programme
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

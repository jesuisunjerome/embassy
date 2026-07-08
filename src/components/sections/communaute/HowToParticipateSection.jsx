import {
  ArrowRight,
  CalendarDays,
  HandHeart,
  Megaphone,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Rejoindre",
    desc: "Restez informé, contactez l’Ambassade et identifiez les ressources disponibles.",
    icon: UsersRound,
  },
  {
    number: "02",
    title: "Participer",
    desc: "Prenez part aux événements, initiatives culturelles et activités communautaires.",
    icon: CalendarDays,
  },
  {
    number: "03",
    title: "Partager",
    desc: "Faites connaître vos projets, associations, talents ou besoins prioritaires.",
    icon: Megaphone,
  },
  {
    number: "04",
    title: "Contribuer",
    desc: "Aidez à renforcer l’entraide, le mentorat et le rayonnement de la communauté.",
    icon: HandHeart,
  },
];

export const HowToParticipateSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl mx-auto text-center">
          <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Comment participer
          </span>

          <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Devenir acteur de la communauté.
          </h2>

          <p className="text-sm leading-8 text-slate-600">
            Chacun peut contribuer à la vie communautaire : en participant, en
            partageant son expérience, en soutenant les autres ou en proposant
            une initiative.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-20 hidden h-px bg-slate-200 lg:block" />

          <div className="grid gap-6 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon size={25} />
                    </div>

                    <span className="text-4xl font-black text-slate-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {step.desc}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="absolute -right-5 top-20 z-10 hidden size-10 items-center justify-center rounded-full bg-primary text-white shadow-xl lg:flex">
                      <ArrowRight size={18} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-primary p-8 text-white md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
            <div>
              <p className="inline-flex px-4 py-2 bg-secondary rounded-full text-xs font-black tracking-widest text-white">
                Votre initiative compte
              </p>

              <h3 className="mt-4 text-2xl font-black leading-tight md:text-4xl">
                Une idée, un projet ou une association à partager ?
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/75">
                L’Ambassade peut orienter, relayer ou accompagner les
                initiatives qui renforcent l’entraide et la visibilité de la
                communauté haïtienne au Mexique.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
              Proposer une initiative
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

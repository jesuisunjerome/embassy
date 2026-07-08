import { CalendarDays, Flag, Handshake, Landmark } from "lucide-react";

const timeline = [
  {
    year: "1816",
    title: "Solidarité caribéenne",
    desc: "Haïti soutient les mouvements d’indépendance en Amérique latine, affirmant sa vocation historique de solidarité régionale.",
    icon: Flag,
  },
  {
    year: "1929",
    title: "Relations officielles",
    desc: "Établissement des relations diplomatiques entre Haïti et le Mexique.",
    icon: Handshake,
    featured: true,
  },
  {
    year: "1943",
    title: "Dialogue renforcé",
    desc: "Consolidation des échanges politiques, institutionnels et culturels entre les deux nations.",
    icon: Landmark,
  },
  {
    year: "Aujourd’hui",
    title: "Partenariat vivant",
    desc: "Coopération, culture, éducation, communauté et opportunités économiques.",
    icon: CalendarDays,
  },
];

export const RelationsTimelineSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-xl mx-auto text-center">
          <span className="text-xs font-black tracking-widest px-4 py-2 bg-secondary text-white rounded-full">
            Chronologie diplomatique
          </span>

          <h2 className="mb-3 mt-5 text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une relation construite par l’histoire.
          </h2>

          <p className="text-sm leading-8 text-slate-600">
            Les liens entre Haïti et le Mexique s’inscrivent dans une tradition
            de solidarité, de reconnaissance mutuelle et de dialogue
            institutionnel.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-slate-200 lg:block" />

          <div className="grid gap-6 lg:grid-cols-4">
            {timeline.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.year} className="relative">
                  <div
                    className={`mb-6 flex size-18 items-center justify-center rounded-full border-8 border-white shadow-xl ${
                      item.featured
                        ? "bg-secondary text-white"
                        : "bg-primary text-white"
                    }`}>
                    <Icon size={26} />
                  </div>

                  <div
                    className={`rounded-2xl p-7 transition duration-500 hover:-translate-y-1 ${
                      item.featured
                        ? "bg-primary text-white shadow-2xl shadow-primary/20"
                        : "bg-[#F7F8FB] text-slate-900 hover:bg-white hover:shadow-xl"
                    }`}>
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
                      className={`mt-4 text-[13px] leading-7 ${
                        item.featured ? "text-white/75" : "text-slate-500"
                      }`}>
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

import { Flag, Globe2, Languages, Map, Users } from "lucide-react";

const stats = [
  {
    value: "1804",
    label: "Indépendance nationale",
    icon: Flag,
  },
  {
    value: "11M+",
    label: "Population estimée",
    icon: Users,
  },
  {
    value: "27 750",
    label: "km² de superficie",
    icon: Map,
  },
  {
    value: "2",
    label: "Langues officielles",
    icon: Languages,
  },
  {
    value: "10",
    label: "Départements",
    icon: Globe2,
  },
];

export const HaitiStatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.30),transparent_32%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl mx-auto text-center">
          <span className="text-xs font-black tracking-widest px-4 py-2 text-white bg-secondary rounded-full">
            Haïti en chiffres
          </span>

          <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight md:text-4xl">
            Une nation compacte, puissante par son histoire.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.label}
                className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:bg-white/15">
                <div className="mb-8 flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                  <Icon size={25} />
                </div>

                <p className="text-3xl font-black tracking-tight">
                  {item.value}
                </p>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  {item.label}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

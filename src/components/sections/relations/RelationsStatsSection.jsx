import { GraduationCap, Handshake, Landmark, Users } from "lucide-react";

const stats = [
  {
    value: "95+",
    label: "Années de relations diplomatiques",
    icon: Handshake,
  },
  {
    value: "2",
    label: "Nations unies par la coopération",
    icon: Landmark,
  },
  {
    value: "5000+",
    label: "Étudiants, familles et professionnels concernés",
    icon: Users,
  },
  {
    value: "100%",
    label: "Engagement pour le dialogue bilatéral",
    icon: GraduationCap,
  },
];

export const RelationsStatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.32),transparent_32%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl mx-auto text-center">
          <span className="text-xs font-black bg-secondary px-4 py-2 rounded-full tracking-widest text-white">
            Chiffres clés
          </span>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight md:text-4xl">
            Une relation diplomatique active et durable.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.label}
                className="rounded-[2rem] border border-white/10 bg-white/10 p-7 backdrop-blur transition hover:bg-white/15">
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

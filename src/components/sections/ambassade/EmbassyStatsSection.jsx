import { Building2, GraduationCap, Handshake, Users } from "lucide-react";

const stats = [
  {
    value: "90+",
    label: "Années de relations diplomatiques",
    icon: Handshake,
  },
  {
    value: "1000+",
    label: "Démarches consulaires accompagnées",
    icon: Building2,
  },
  {
    value: "500+",
    label: "Étudiants et professionnels accompagnés",
    icon: GraduationCap,
  },
  {
    value: "24/7",
    label: "Assistance en situations prioritaires",
    icon: Users,
  },
];

export const EmbassyStatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(210,16,52,0.25),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <span className="text-xs font-black tracking-widest bg-secondary text-white px-4 py-2 rounded-full">
            Présence diplomatique
          </span>

          <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight md:text-4xl">
            Une présence active au service de la communauté.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/10 p-7 backdrop-blur">
                <div className="mb-8 flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                  <Icon size={26} />
                </div>

                <div className="text-4xl font-black">{item.value}</div>

                <p className="mt-4 text-xs leading-7 text-white/70">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

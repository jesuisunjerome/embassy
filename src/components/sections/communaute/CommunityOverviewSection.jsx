import {
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  MapPinned,
  Users,
} from "lucide-react";

const stats = [
  {
    value: "Étudiants",
    desc: "Présents dans plusieurs universités mexicaines.",
    icon: GraduationCap,
  },
  {
    value: "Professionnels",
    desc: "Actifs dans différents secteurs économiques.",
    icon: BriefcaseBusiness,
  },
  {
    value: "Familles",
    desc: "Contribuant au tissu social et culturel.",
    icon: Users,
  },
  {
    value: "Associations",
    desc: "Engagées dans l’entraide communautaire.",
    icon: HeartHandshake,
  },
];

export const CommunityOverviewSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <MapPinned size={15} />
              Notre communauté
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Une présence dynamique à travers le Mexique.
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600">
              La communauté haïtienne participe activement à la vie académique,
              économique, culturelle et sociale du Mexique. Elle constitue un
              pont humain entre les deux nations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.value}
                  className="rounded-2xl bg-[#F7F8FB] p-7 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl">
                  <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-xl font-black text-primary">
                    {item.value}
                  </h3>

                  <p className="mt-4 text-[13px] leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

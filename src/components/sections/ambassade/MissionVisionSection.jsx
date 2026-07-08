import { Compass, Eye, HeartHandshake } from "lucide-react";

const items = [
  {
    title: "Mission",
    desc: "Représenter les intérêts de la République d’Haïti, accompagner les citoyens haïtiens et faciliter les démarches consulaires au Mexique.",
    icon: Compass,
    number: "01",
  },
  {
    title: "Vision",
    desc: "Renforcer une relation bilatérale durable, fondée sur la coopération, la solidarité, la culture et le développement partagé.",
    icon: Eye,
    number: "02",
  },
  {
    title: "Valeurs",
    desc: "Dignité, service public, responsabilité, proximité avec la communauté et respect des institutions des deux nations.",
    icon: HeartHandshake,
    number: "03",
  },
];

export const MissionVisionSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <span className="text-xs font-black tracking-widest text-white bg-secondary px-4 py-2 rounded-full">
            Notre rôle
          </span>

          <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Mission, vision et valeurs institutionnelles.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
                <div className="mb-10 flex items-start justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={26} />
                  </div>

                  <span className="text-5xl font-black text-slate-100">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-primary">
                  {item.title}
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-500">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

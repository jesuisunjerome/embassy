import { Flag, Globe2, Languages, Landmark, MapPinned } from "lucide-react";

const facts = [
  {
    label: "Capitale",
    value: "Port-au-Prince",
    icon: Landmark,
  },
  {
    label: "Langues officielles",
    value: "Créole haïtien · Français",
    icon: Languages,
  },
  {
    label: "Région",
    value: "Caraïbes",
    icon: Globe2,
  },
  {
    label: "Indépendance",
    value: "1er janvier 1804",
    icon: Flag,
  },
];

export const HaitiIntroSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative">
          <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-primary/10" />
          <div className="absolute -bottom-8 right-8 h-48 w-48 rounded-full bg-secondary/10" />

          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-slate-900/10">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90"
              alt="Paysage caribéen"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/85 to-transparent p-8 text-white">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-white/60">
                République d’Haïti
              </p>

              <h3 className="mt-2 text-3xl font-black">
                Une nation fondée sur la liberté.
              </h3>
            </div>
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
            <MapPinned size={15} />
            Présentation
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
            Un pays d’histoire, de mémoire et de créativité.
          </h2>

          <p className="mt-7 text-base leading-8 text-slate-600">
            Située dans les Caraïbes, Haïti occupe la partie occidentale de
            l’île d’Hispaniola. Son histoire, marquée par la lutte pour la
            liberté et l’indépendance, fait d’elle un symbole majeur de dignité,
            de résilience et d’émancipation.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Au-delà de son patrimoine historique, Haïti se distingue par une
            culture vivante : musique, peinture, littérature, gastronomie,
            artisanat, spiritualité et traditions populaires.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {facts.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-[1.75rem] bg-[#F7F8FB] p-5">
                  <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={21} />
                  </div>

                  <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                    {item.label}
                  </p>

                  <p className="mt-2 text-lg font-black text-primary">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

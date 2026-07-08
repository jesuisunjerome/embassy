import {
  Drum,
  Music4,
  Palette,
  UtensilsCrossed,
  Languages,
  Landmark,
} from "lucide-react";

const cultureItems = [
  {
    title: "Musique",
    icon: Music4,
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Cuisine",
    icon: UtensilsCrossed,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Art",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Créole",
    icon: Languages,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Traditions",
    icon: Drum,
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=90",
  },
];

export const CultureHeritageSection = () => {
  return (
    <section className="bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Landmark size={15} />
            Culture & héritage
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
            Notre culture nous unit au-delà des frontières.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/70">
            La musique, la langue, les traditions et la créativité haïtienne
            constituent un patrimoine vivant qui continue d’inspirer les
            générations présentes et futures.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {cultureItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-[2rem] ${
                  index === 0
                    ? "min-h-[620px] lg:col-span-2 lg:row-span-2"
                    : "min-h-[300px]"
                }`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                <div className="absolute left-6 top-6 flex size-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                  <Icon size={22} />
                </div>

                <div className="absolute bottom-0 p-7">
                  <h3 className="text-2xl font-black text-white">
                    {item.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-white/10 p-8 text-center backdrop-blur md:p-12">
          <h3 className="text-3xl font-black md:text-4xl">
            Une identité forte, une communauté unie.
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-xs leading-8 text-white/70 md:text-sm">
            Préserver notre patrimoine culturel est une manière de transmettre
            notre histoire, renforcer nos liens et célébrer la richesse de la
            République d’Haïti partout où nous nous trouvons.
          </p>
        </div>
      </div>
    </section>
  );
};

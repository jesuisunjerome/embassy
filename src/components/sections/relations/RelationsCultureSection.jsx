import { Music4, Palette, UtensilsCrossed, Users } from "lucide-react";

const culture = [
  {
    title: "Culture",
    description:
      "Les échanges culturels renforcent la compréhension mutuelle et valorisent les patrimoines des deux nations.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90",
    featured: true,
  },
  {
    title: "Musique",
    description:
      "Du Kompa aux traditions musicales mexicaines, la musique rapproche les peuples.",
    icon: Music4,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Gastronomie",
    description:
      "Deux traditions culinaires riches qui témoignent de la diversité culturelle.",
    icon: UtensilsCrossed,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Communauté",
    description:
      "Étudiants, professionnels et familles contribuent quotidiennement aux liens bilatéraux.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=90",
  },
];

export const RelationsCultureSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl mx-auto text-center">
          <span className="mb-5 text-xs font-black tracking-widest bg-secondary px-4 py-2 rounded-full text-white">
            Synergie culturelle
          </span>

          <h2 className="mb-3 mt-5 text-2xl font-black tracking-tight text-primary md:text-4xl">
            Quand les cultures se rencontrent.
          </h2>

          <p className="md:text-base text-sm leading-8 text-slate-600">
            Au-delà de la diplomatie, les relations entre Haïti et le Mexique se
            nourrissent d’échanges humains, artistiques et culturels qui
            rapprochent les sociétés.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {culture.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-[2rem] ${
                  item.featured
                    ? "min-h-[600px] lg:col-span-6"
                    : "min-h-[290px] lg:col-span-3"
                }`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                <div className="absolute left-6 top-6 flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                  <Icon size={24} />
                </div>

                <div className="absolute bottom-0 p-7 text-white">
                  <h3 className="text-2xl font-black">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/75">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

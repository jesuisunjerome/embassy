import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
} from "lucide-react";

const stories = [
  {
    name: "Marie Pierre",
    role: "Étudiante en médecine",
    city: "Puebla",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    icon: GraduationCap,
  },
  {
    name: "Jean Baptiste",
    role: "Entrepreneur",
    city: "Ciudad de México",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    icon: BriefcaseBusiness,
  },
];

const stats = [
  {
    value: "300+",
    label: "Étudiants",
  },
  {
    value: "1000+",
    label: "Membres",
  },
  {
    value: "40+",
    label: "Associations",
  },
  {
    value: "20+",
    label: "Initiatives",
  },
];

export const SuccessStoriesSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Trophy size={15} />
            Success stories
          </span>

          <h2 className="mt-5 max-w-5xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Des parcours qui inspirent toute la communauté.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {stories.map((story) => {
            const Icon = story.icon;

            return (
              <article
                key={story.name}
                className="group overflow-hidden rounded-2xl bg-[#F7F8FB]">
                <div className="grid md:grid-cols-[280px_1fr]">
                  <div className="relative min-h-[320px] overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-8">
                    <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-3xl font-black text-primary">
                      {story.name}
                    </h3>

                    <p className="mt-2 font-bold text-secondary">
                      {story.role}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">{story.city}</p>

                    <p className="mt-6 text-sm leading-8 text-slate-600">
                      Un exemple de réussite, d’engagement et de contribution au
                      rayonnement de la communauté haïtienne au Mexique.
                    </p>

                    <button className="mt-8 inline-flex items-center gap-2 text-sm font-black text-primary">
                      Découvrir son parcours
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-primary p-7 text-white">
              <p className="text-5xl font-black">{stat.value}</p>

              <p className="mt-3 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

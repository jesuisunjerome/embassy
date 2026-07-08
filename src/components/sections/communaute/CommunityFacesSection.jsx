import {
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  Palette,
  Quote,
  Sparkles,
} from "lucide-react";

const faces = [
  {
    name: "Marie Pierre",
    role: "Étudiante",
    city: "Puebla",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
    icon: GraduationCap,
  },
  {
    name: "Jean Marc",
    role: "Entrepreneur",
    city: "CDMX",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    icon: BriefcaseBusiness,
  },
  {
    name: "Rose André",
    role: "Artiste",
    city: "Guadalajara",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=80",
    icon: Palette,
  },
  {
    name: "Samuel Joseph",
    role: "Bénévole",
    city: "Monterrey",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80",
    icon: HeartHandshake,
  },
  {
    name: "Naomi Louis",
    role: "Chercheuse",
    city: "CDMX",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80",
    icon: GraduationCap,
  },
  {
    name: "Daniel Baptiste",
    role: "Professionnel",
    city: "Querétaro",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80",
    icon: BriefcaseBusiness,
  },
];

export const CommunityFacesSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <Sparkles size={15} />
              Visages de la communauté
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Des milliers d’histoires, une même communauté.
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600">
              Chaque étudiant, famille, professionnel, artiste ou bénévole
              enrichit la présence haïtienne au Mexique par son parcours, son
              talent et son engagement.
            </p>

            <div className="mt-10 rounded-2xl bg-[#F7F8FB] p-7">
              <Quote size={36} className="text-secondary" />

              <p className="mt-5 text-xl font-black leading-tight text-primary">
                Notre force réside dans nos liens, nos parcours et notre
                capacité à avancer ensemble.
              </p>

              <p className="mt-4 text-sm font-bold text-slate-500">
                Communauté haïtienne au Mexique
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {faces.map((person, index) => {
              const Icon = person.icon;

              return (
                <article
                  key={person.name}
                  className={`group relative overflow-hidden rounded-2xl bg-slate-200 ${
                    index === 1 || index === 4 ? "md:translate-y-10" : ""
                  }`}>
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                      <Icon size={19} />
                    </div>

                    <div className="absolute bottom-0 p-5 text-white">
                      <h3 className="text-lg font-black">{person.name}</h3>

                      <p className="mt-1 text-sm text-white/70">
                        {person.role} · {person.city}
                      </p>
                    </div>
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

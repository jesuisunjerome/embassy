import { ArrowUpRight, Camera, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";

const media = [
  {
    title: "Rencontres officielles",
    type: "Photos",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=90",
    large: true,
  },
  {
    title: "Événements culturels",
    type: "Galerie",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Communauté haïtienne",
    type: "Reportage",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Activités consulaires",
    type: "Institutionnel",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Messages officiels",
    type: "Vidéo",
    image:
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=90",
  },
];

export const MediaLibrarySection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <Camera size={15} />
              Médiathèque
            </span>

            <h2 className="mt-5 max-w-xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Images, moments et activités de la mission.
            </h2>
          </div>

          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
            Voir la médiathèque
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {media.map((item) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl ${
                item.large
                  ? "min-h-[620px] lg:col-span-2 lg:row-span-2"
                  : "min-h-[300px]"
              }`}>
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

              <div className="absolute left-6 top-6 flex size-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                {item.type === "Vidéo" ? (
                  <PlayCircle size={23} />
                ) : (
                  <Camera size={23} />
                )}
              </div>

              <div className="absolute bottom-0 p-7 text-white">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/55">
                  {item.type}
                </p>

                <h3 className="mt-2 text-xl font-black">{item.title}</h3>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black">
                  Découvrir
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

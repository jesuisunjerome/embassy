import { ArrowUpRight, Camera } from "lucide-react";
import { Link } from "react-router-dom";

const gallery = [
  {
    title: "Vie étudiante",
    tag: "Étudiants",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=90",
    large: true,
  },
  {
    title: "Culture haïtienne",
    tag: "Culture",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Solidarité",
    tag: "Entraide",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Entrepreneuriat",
    tag: "Talents",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Rencontres communautaires",
    tag: "Événements",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=90",
  },
];

export const CommunityLifeGallerySection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <Camera size={15} />
              Vie de la communauté
            </span>

            <h2 className="mt-5 max-w-xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Une communauté qui vit, partage et construit.
            </h2>
          </div>

          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
            Voir les activités
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {gallery.map((item) => (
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

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

              <div className="absolute left-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-white backdrop-blur">
                {item.tag}
              </div>

              <div className="absolute bottom-0 p-7 text-white">
                <h3 className="text-2xl font-black">{item.title}</h3>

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

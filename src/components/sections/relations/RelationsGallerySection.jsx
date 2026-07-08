import { Camera } from "lucide-react";

const gallery = [
  {
    title: "Diplomatie",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=90",
    large: true,
  },
  {
    title: "Éducation",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Culture",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Communauté",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Amitié",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=90",
  },
];

export const RelationsGallerySection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black  tracking-2xl text-white">
            <Camera size={15} />
            Moments & échanges
          </span>

          <h2 className="mb-3 max-w-3xl text-3xl font-black tracking-tight text-primary md:text-4xl">
            Une relation qui se vit au quotidien.
          </h2>

          <p className="text-sm leading-8 text-slate-600">
            Au-delà des accords et des rencontres officielles, les relations
            entre Haïti et le Mexique prennent vie à travers les échanges
            humains, éducatifs, culturels et communautaires.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {gallery.map((item) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-[2rem] ${
                item.large
                  ? "min-h-[620px] lg:col-span-2 lg:row-span-2"
                  : "min-h-[300px]"
              }`}>
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              <div className="absolute bottom-0 p-7 text-white">
                <h3 className="text-3xl font-black">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

import { ArrowUpRight, MapPinned } from "lucide-react";
import { Link } from "react-router-dom";

const destinations = [
  {
    title: "Citadelle Laferrière",
    region: "Milot",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=90",
    description:
      "Symbole national et l’une des plus grandes forteresses du continent américain.",
  },
  {
    title: "Jacmel",
    region: "Sud-Est",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90",
    description:
      "Ville d’art, d’architecture et de traditions culturelles reconnues.",
  },
  {
    title: "Bassin Bleu",
    region: "Jacmel",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=90",
    description:
      "Piscines naturelles aux eaux turquoise entourées de végétation tropicale.",
  },
  {
    title: "Île-à-Vache",
    region: "Sud",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    description: "Plages paisibles, eaux cristallines et paysages préservés.",
  },
  {
    title: "Cap-Haïtien",
    region: "Nord",
    image:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=90",
    description:
      "Centre historique majeur et porte d’entrée du patrimoine du Nord.",
  },
];

export const HaitiDestinationsSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <MapPinned size={15} />
              Destinations
            </span>

            <h2 className="mt-6 max-w-4xl text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Des lieux exceptionnels à découvrir.
            </h2>
          </div>

          <Link
            to="/haiti/tourisme"
            className="inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
            Voir toutes les destinations
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <article className="group relative min-h-[620px] overflow-hidden rounded-[2.5rem] lg:col-span-7">
            <img
              src={destinations[0].image}
              alt={destinations[0].title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

            <div className="absolute bottom-0 p-8 text-white">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-white/60">
                {destinations[0].region}
              </p>

              <h3 className="mt-3 text-4xl font-black">
                {destinations[0].title}
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
                {destinations[0].description}
              </p>
            </div>
          </article>

          <div className="grid gap-5 lg:col-span-5">
            {destinations.slice(1).map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-[2rem] bg-[#F7F8FB] transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="grid sm:grid-cols-[180px_1fr]">
                  <div className="relative min-h-[180px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                      {item.region}
                    </p>

                    <h3 className="mt-2 text-xl font-black text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

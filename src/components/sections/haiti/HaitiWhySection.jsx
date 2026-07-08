import { Gem, HeartHandshake, ShieldCheck } from "lucide-react";

const reasons = [
  {
    title: "Un patrimoine unique",
    desc: "Haïti porte une mémoire historique exceptionnelle, marquée par la liberté, la souveraineté et la résilience.",
    icon: ShieldCheck,
  },
  {
    title: "Une culture vivante",
    desc: "Musique, art, cuisine, littérature et traditions populaires font d’Haïti une nation créative et profondément expressive.",
    icon: Gem,
  },
  {
    title: "Un potentiel d’avenir",
    desc: "Tourisme, agriculture, énergie, artisanat et innovation ouvrent des perspectives de coopération et d’investissement.",
    icon: HeartHandshake,
  },
];

export const HaitiWhySection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl mx-auto text-center">
          <span className="text-xs font-black tracking-widest text-white bg-secondary px-4 py-2 rounded-full">
            Pourquoi Haïti ?
          </span>

          <h2 className="mt-4 text-2xl max-w-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Découvrir Haïti, c’est rencontrer une nation d’âme, de mémoire et
            d’avenir.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="mb-8 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={25} />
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

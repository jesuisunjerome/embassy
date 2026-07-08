import { Quote, UserRound } from "lucide-react";

const testimonials = [
  {
    role: "Étudiant haïtien au Mexique",
    text: "Les échanges académiques créent des opportunités concrètes pour les jeunes haïtiens et renforcent les liens entre nos deux pays.",
  },
  {
    role: "Partenaire institutionnel",
    text: "La coopération entre Haïti et le Mexique ouvre des espaces de dialogue, de solidarité et de collaboration durable.",
  },
  {
    role: "Membre de la communauté",
    text: "La présence haïtienne au Mexique contribue à faire vivre la culture, la mémoire et l’identité de notre nation.",
  },
];

export const RelationsTestimonialsSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl mx-auto text-center">
          <span className="mb-5 inline-flex text-xs font-black bg-secondary px-4 py-2 rounded-full tracking-widest text-white">
            Histoires humaines
          </span>

          <h2 className="mb-3 text-3xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une relation portée par les personnes.
          </h2>

          <p className="text-sm leading-8 text-slate-600">
            Derrière la diplomatie, il y a des étudiants, des familles, des
            professionnels, des institutions et des communautés qui construisent
            chaque jour les liens entre Haïti et le Mexique.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={item.role}
              className={`rounded-[2rem] p-8 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                index === 1
                  ? "bg-primary text-white shadow-2xl shadow-primary/15"
                  : "bg-[#F7F8FB]"
              }`}>
              <Quote
                size={42}
                className={index === 1 ? "text-white/60" : "text-secondary"}
              />

              <p
                className={`mt-8 text-[16px] font-semibold leading-relaxed ${
                  index === 1 ? "text-white" : "text-primary"
                }`}>
                “{item.text}”
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div
                  className={`flex size-11 items-center justify-center rounded-2xl ${
                    index === 1
                      ? "bg-white text-primary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <UserRound size={21} />
                </div>

                <p
                  className={`text-sm font-black ${
                    index === 1 ? "text-white/80" : "text-slate-500"
                  }`}>
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

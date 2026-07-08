import {
  Building2,
  GraduationCap,
  Landmark,
  Network,
  Users,
} from "lucide-react";

const partners = [
  {
    name: "Institutions haïtiennes",
    desc: "Coordination officielle avec les autorités et services publics d’Haïti.",
    icon: Landmark,
  },
  {
    name: "Institutions mexicaines",
    desc: "Dialogue avec les autorités fédérales, locales et diplomatiques du Mexique.",
    icon: Building2,
  },
  {
    name: "Coopération internationale",
    desc: "Espaces de collaboration avec organismes régionaux et partenaires multilatéraux.",
    icon: Network,
  },
  {
    name: "Universités",
    desc: "Échanges académiques, formation, recherche et mobilité étudiante.",
    icon: GraduationCap,
  },
  {
    name: "Communauté haïtienne",
    desc: "Lien avec les étudiants, familles, professionnels et associations au Mexique.",
    icon: Users,
  },
];

export const RelationsPartnersSection = () => {
  return (
    <section className="bg-[#f1f1f1] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl mx-auto text-center">
          <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Partenaires institutionnels
          </span>

          <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Un réseau de coopération entre institutions et communautés.
          </h2>

          <p className="text-sm leading-8 text-slate-600">
            Les relations Haïti–Mexique se développent grâce à un ensemble
            d’acteurs institutionnels, académiques, communautaires et
            diplomatiques engagés dans une coopération durable.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {partners.map((partner, index) => {
            const Icon = partner.icon;

            return (
              <article
                key={partner.name}
                className={`rounded-[2rem] p-6 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10 ${
                  index === 0
                    ? "bg-primary text-white md:col-span-2 lg:col-span-2"
                    : "bg-[#F7F8FB]"
                }`}>
                <div
                  className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
                    index === 0
                      ? "bg-white text-primary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={25} />
                </div>

                <h3
                  className={`text-xl font-black ${
                    index === 0 ? "text-white" : "text-primary"
                  }`}>
                  {partner.name}
                </h3>

                <p
                  className={`mt-4 text-sm leading-7 ${
                    index === 0 ? "text-white/75" : "text-slate-500"
                  }`}>
                  {partner.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

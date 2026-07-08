import {
  ArrowUpRight,
  Building2,
  HandHeart,
  Network,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const networks = [
  {
    title: "Associations haïtiennes",
    desc: "Espaces d’organisation, de solidarité et de représentation communautaire.",
    icon: Building2,
  },
  {
    title: "Réseaux d’entraide",
    desc: "Groupes de soutien pour l’intégration, les urgences et l’accompagnement.",
    icon: HandHeart,
  },
  {
    title: "Professionnels",
    desc: "Connexion entre entrepreneurs, travailleurs, diplômés et talents haïtiens.",
    icon: UsersRound,
  },
  {
    title: "Initiatives locales",
    desc: "Projets culturels, éducatifs, sociaux et communautaires à travers le Mexique.",
    icon: Network,
  },
];

export const AssociationsSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Associations & réseaux
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Des liens forts pour une communauté plus unie.
            </h2>
          </div>

          <p className="text-sm leading-8 text-slate-600">
            Les réseaux communautaires permettent de renforcer l’entraide,
            l’intégration, la représentation et le rayonnement des Haïtiens au
            Mexique.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {networks.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-2xl bg-[#F7F8FB] p-7 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl">
                <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-black text-primary">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl bg-primary text-white">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="p-8 md:p-12">
              <p className="inline-flex text-xs bg-secondary px-4 py-2 rounded-full font-black tracking-widest text-white">
                Registre communautaire
              </p>

              <h3 className="mt-4 text-2xl font-black leading-tight md:text-3xl">
                Faites connaître votre association à la communauté.
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/75">
                L’Ambassade peut centraliser les informations des associations,
                réseaux étudiants, groupes professionnels et initiatives
                citoyennes afin de mieux orienter les Haïtiens vivant au
                Mexique.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Enregistrer une association
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="bg-white/10 p-8 md:p-12">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Associations",
                  "Réseaux étudiants",
                  "Groupes professionnels",
                  "Initiatives culturelles",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                    <p className="text-sm font-black">{item}</p>
                    <p className="mt-2 text-xs leading-6 text-white/60">
                      Nom, ville, contact, domaine d’action et ressources
                      disponibles.
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-white p-5 text-primary">
                <p className="text-sm font-black">Objectif</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Créer un répertoire communautaire fiable pour faciliter
                  l’entraide, l’orientation et la coordination entre Haïtiens au
                  Mexique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

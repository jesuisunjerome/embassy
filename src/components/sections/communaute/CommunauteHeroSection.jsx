import {
  ArrowUpRight,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=90";

const resources = [
  {
    title: "Étudiants",
    desc: "Orientation, intégration et ressources utiles.",
    icon: GraduationCap,
  },
  {
    title: "Familles",
    desc: "Accompagnement communautaire et consulaire.",
    icon: UsersRound,
  },
  {
    title: "Solidarité",
    desc: "Réseaux d’entraide et assistance prioritaire.",
    icon: HandHeart,
  },
];

export const CommunauteHeroSection = () => {
  return (
    <section className="relative isolate min-h-[86vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Communauté haïtienne au Mexique"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/88 to-primary/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_30%,rgba(210,16,52,0.45),transparent_34%)]" />

      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto grid min-h-[86vh] max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1fr_430px]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-2xl shadow-secondary/20">
            <HeartHandshake size={15} />
            Communauté haïtienne
          </span>

          <h1 className="mt-8 max-w-5xl text-3xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-5xl">
            Un espace pour informer,{" "}
            <span className="text-tertiary-fixed-dim">
              unir et accompagner.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            La communauté haïtienne au Mexique est un lien vivant entre deux
            nations : étudiants, familles, professionnels, associations et
            citoyens engagés dans une même histoire de solidarité.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
              Ressources consulaires
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Demander assistance
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-2xl bg-white/10 blur-xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
            <div className="rounded-2xl bg-white p-7 text-slate-900">
              <p className="text-[9.5px] font-black uppercase tracking-widest text-secondary">
                Centre communautaire
              </p>

              <h2 className="mt-4 text-xl font-black leading-tight text-primary">
                Ressources pour la diaspora haïtienne au Mexique.
              </h2>

              <p className="mt-4 text-xs leading-7 text-slate-500">
                Accédez rapidement aux informations importantes pour vos
                démarches, votre intégration et votre lien avec l’Ambassade.
              </p>
            </div>

            <div className="mt-4 grid gap-3">
              {resources.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/10 p-4 text-white">
                    <div className="flex items-start gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary">
                        <Icon size={20} />
                      </div>

                      <div>
                        <h3 className="font-black">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-white/65">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* <div className="absolute bottom-8 right-8 hidden max-w-xs border-l border-white/25 pl-5 text-sm leading-relaxed text-white/70 lg:block">
        <p className="font-semibold text-white">Ensemble, plus forts.</p>
        <p className="mt-1">
          Un portail dédié à l’entraide, à l’intégration et au rayonnement de la
          communauté haïtienne.
        </p>
      </div> */}
    </section>
  );
};

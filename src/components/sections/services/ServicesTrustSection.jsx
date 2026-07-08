import { Clock3, ShieldCheck, Users, BadgeCheck } from "lucide-react";

const items = [
  {
    title: "Procédures officielles",
    desc: "Informations validées directement par l’Ambassade.",
    icon: BadgeCheck,
  },
  {
    title: "Protection des données",
    desc: "Traitement conforme des informations personnelles.",
    icon: ShieldCheck,
  },
  {
    title: "Accompagnement",
    desc: "Orientation vers le bon service et les bonnes démarches.",
    icon: Users,
  },
  {
    title: "Gain de temps",
    desc: "Préparez votre dossier avant votre visite.",
    icon: Clock3,
  },
];

export const ServicesTrustSection = () => {
  return (
    <section className="px-5 py-20 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center mx-auto max-w-xl">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 mb-5 text-xs font-black tracking-widest text-white">
            Votre confiance
          </span>

          <h2 className="text-2xl font-black leading-tight md:text-4xl mb-2 text-primary">
            Des services conçus pour simplifier vos démarches.
          </h2>

          <p className="text-sm leading-8 text-slate-500">
            Notre objectif est de rendre chaque procédure plus claire,
            accessible et transparente pour la communauté haïtienne.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl bg-white border border-slate-100 p-7 backdrop-blur shadow-sm hover:-translate-y-1 duration-300 transition-all">
                <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-bold text-primary">{item.title}</h3>

                <p className="mt-4 text-[13px] leading-7 text-slate-500">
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

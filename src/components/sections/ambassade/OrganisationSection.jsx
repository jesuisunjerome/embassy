import { BriefcaseBusiness, Building2, Handshake, Users } from "lucide-react";

const departments = [
  {
    title: "Section consulaire",
    desc: "Passeports, visas, état civil, légalisations et assistance aux citoyens.",
    icon: Building2,
  },
  {
    title: "Coopération bilatérale",
    desc: "Dialogue institutionnel, partenariats, éducation et projets communs.",
    icon: Handshake,
  },
  {
    title: "Administration",
    desc: "Coordination interne, gestion documentaire et fonctionnement institutionnel.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Communauté haïtienne",
    desc: "Lien avec les familles, étudiants, associations et professionnels haïtiens.",
    icon: Users,
  },
];

export const OrganisationSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <span className="text-xs font-black tracking-widest text-white bg-secondary px-4 py-2 rounded-full">
            Organisation
          </span>

          <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une structure au service de l’action diplomatique.
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:p-10">
          <div className="mx-auto mb-10 max-w-md rounded-2xl bg-primary p-7 text-center text-white">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-white/60">
              Direction
            </p>
            <h3 className="mt-3 text-2xl font-black">Ambassade</h3>
            <p className="mt-2 text-sm text-white/70">
              Représentation officielle de la République d’Haïti au Mexique.
            </p>
          </div>

          <div className="mx-auto mb-10 h-12 w-px bg-slate-200" />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {departments.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-[2rem] bg-[#F7F8FB] p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-black text-primary">{item.title}</h3>
                  <p className="mt-3 text-xs leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

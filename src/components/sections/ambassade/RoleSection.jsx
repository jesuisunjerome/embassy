import {
  Building2,
  FileText,
  Globe2,
  Handshake,
  ShieldCheck,
  Users,
} from "lucide-react";

const roles = [
  {
    title: "Représentation diplomatique",
    desc: "Porter la voix officielle de la République d’Haïti auprès des institutions mexicaines.",
    icon: Building2,
  },
  {
    title: "Assistance consulaire",
    desc: "Accompagner les citoyens haïtiens dans leurs démarches et situations prioritaires.",
    icon: ShieldCheck,
  },
  {
    title: "Coopération bilatérale",
    desc: "Favoriser le dialogue, les partenariats et les projets communs entre Haïti et le Mexique.",
    icon: Handshake,
  },
  {
    title: "Services administratifs",
    desc: "Orienter les demandes liées aux passeports, visas, actes d’état civil et légalisations.",
    icon: FileText,
  },
  {
    title: "Communauté haïtienne",
    desc: "Renforcer le lien avec les étudiants, familles, professionnels et associations haïtiennes.",
    icon: Users,
  },
  {
    title: "Rayonnement d’Haïti",
    desc: "Promouvoir la culture, l’histoire, les opportunités et l’image d’Haïti au Mexique.",
    icon: Globe2,
  },
];

export const RoleSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <span className="text-xs font-black tracking-widest text-white bg-secondary px-4 py-2 rounded-full">
            Fonctions principales
          </span>

          <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une institution au cœur du lien Haïti–Mexique.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[2rem] border border-slate-100 bg-[#F7F8FB] p-7 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-slate-900/10">
                <div className="mb-6 flex size-13 items-center justify-center rounded-2xl bg-primary/10 text-primary">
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
      </div>
    </section>
  );
};

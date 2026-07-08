import {
  CalendarCheck,
  FileBadge2,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    title: "Sécurité documentaire",
    desc: "Les démarches sont orientées selon les procédures consulaires officielles.",
    icon: ShieldCheck,
  },
  {
    title: "Accompagnement consulaire",
    desc: "Recevez une orientation adaptée selon votre situation personnelle.",
    icon: HeartHandshake,
  },
  {
    title: "Rendez-vous simplifié",
    desc: "Préparez votre visite avant de vous présenter au service consulaire.",
    icon: CalendarCheck,
  },
  {
    title: "Service officiel",
    desc: "Un accompagnement dédié aux citoyens haïtiens au Mexique.",
    icon: FileBadge2,
  },
];

export const PassportBenefitsSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Accompagnement consulaire
          </span>

          <h2 className="mx-auto mt-6 max-w-2xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Une démarche mieux préparée, plus claire et plus sûre.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Le service passeport accompagne les citoyens haïtiens dans la
            préparation de leur dossier et l’orientation vers les bons canaux.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-[#F7F8FB] p-8 transition duration-500 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-2xl">
                <div className="mb-7 flex size-16 items-center justify-center rounded-3xl bg-white text-primary shadow-sm">
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-black text-primary group-hover:text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-slate-600 group-hover:text-white/75">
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

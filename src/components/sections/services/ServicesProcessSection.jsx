import {
  CalendarCheck,
  CheckCircle2,
  FileSearch,
  FolderCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Identifier le service",
    desc: "Choisissez la démarche adaptée : passeport, visa, état civil, légalisation ou rendez-vous.",
    icon: FileSearch,
  },
  {
    number: "02",
    title: "Préparer les documents",
    desc: "Vérifiez les pièces requises, copies, originaux et informations personnelles.",
    icon: FolderCheck,
  },
  {
    number: "03",
    title: "Prendre rendez-vous",
    desc: "Réservez un créneau lorsque la démarche nécessite une présence à l’Ambassade.",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Suivre la demande",
    desc: "Conservez vos références et consultez l’évolution de votre dossier si disponible.",
    icon: CheckCircle2,
  },
];

export const ServicesProcessSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl mx-auto text-center">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Parcours consulaire
          </span>

          <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Préparez votre démarche en quatre étapes.
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-2xl">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={25} />
                  </div>

                  <span className="text-4xl font-black text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-black text-primary">
                  {step.title}
                </h3>

                <p className="mt-4 text-[13px] leading-7 text-slate-500">
                  {step.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

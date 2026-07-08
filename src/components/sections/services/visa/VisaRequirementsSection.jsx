import { CheckCircle2, Clock3, FileText, ShieldCheck } from "lucide-react";

const requirements = [
  {
    title: "Passeport valide",
    desc: "Vérifiez la validité de votre passeport avant toute demande.",
    icon: FileText,
  },
  {
    title: "Documents justificatifs",
    desc: "Préparez les pièces correspondant au motif de votre voyage.",
    icon: CheckCircle2,
  },
  {
    title: "Délais de traitement",
    desc: "Les délais peuvent varier selon la nature de la demande.",
    icon: Clock3,
  },
  {
    title: "Vérification préalable",
    desc: "Assurez-vous que toutes les informations sont complètes et exactes.",
    icon: ShieldCheck,
  },
];

export const VisaRequirementsSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
              Conditions générales
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
              Avant de déposer votre demande.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-slate-600">
            Chaque dossier est évalué individuellement. Les exigences peuvent
            varier selon le type de visa et la situation du demandeur.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {requirements.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={26} />
                </div>

                <h3 className="text-2xl font-black text-primary">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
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

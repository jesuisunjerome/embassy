import {
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Identifier le visa",
    desc: "Déterminez le type de visa correspondant au motif de votre voyage.",
    icon: FileSearch,
  },
  {
    number: "02",
    title: "Préparer le dossier",
    desc: "Rassemblez les documents justificatifs nécessaires.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Demander orientation",
    desc: "Contactez l’Ambassade si votre situation nécessite une vérification.",
    icon: Send,
  },
  {
    number: "04",
    title: "Prendre rendez-vous",
    desc: "Planifiez votre visite consulaire si la démarche l’exige.",
    icon: CalendarDays,
  },
  {
    number: "05",
    title: "Suivre la décision",
    desc: "Attendez la vérification et la réponse selon la procédure applicable.",
    icon: CheckCircle2,
  },
];

export const VisaProcessSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(0,32,159,0.55),transparent_34%),radial-gradient(circle_at_88%_20%,rgba(210,16,52,0.35),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/70">
              Parcours visa
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Une démarche claire avant votre voyage.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-white/70">
            Le parcours vous aide à préparer votre demande, vérifier les
            exigences et contacter le bon service lorsque nécessaire.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={24} />
                  </div>

                  <span className="text-3xl font-black text-white/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-black">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {step.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-[2.5rem] border border-white/10 bg-white p-7 text-slate-900 md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                Besoin de confirmation ?
              </p>

              <h3 className="mt-3 text-2xl font-black text-primary md:text-3xl">
                L’Ambassade peut vous orienter selon votre situation.
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                Si vous n’êtes pas sûr du type de visa ou des documents à
                préparer, contactez le service consulaire avant votre
                rendez-vous.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
              Demander orientation
              <Send size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

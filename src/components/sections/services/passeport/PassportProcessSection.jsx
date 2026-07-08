import {
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  HandCoins,
  PackageCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Choisir votre situation",
    desc: "Identifiez le type de demande qui correspond à votre cas.",
    icon: FileSearch,
  },
  {
    number: "02",
    title: "Préparer le dossier",
    desc: "Rassemblez les documents principaux avant de vous présenter.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Prendre rendez-vous",
    desc: "Planifiez votre visite auprès du service consulaire.",
    icon: CalendarDays,
  },
  {
    number: "04",
    title: "Présenter la demande",
    desc: "Apportez les originaux, copies et informations nécessaires.",
    icon: CheckCircle2,
  },
  {
    number: "05",
    title: "Suivi & retrait",
    desc: "Suivez l’évolution de votre dossier jusqu’au retrait du document.",
    icon: PackageCheck,
  },
];

export const PassportProcessSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(0,32,159,0.55),transparent_34%),radial-gradient(circle_at_88%_20%,rgba(210,16,52,0.35),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl mx-auto text-center">
          <div>
            <span className="inline-flex  mb-5 items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <HandCoins size={15} />
              Parcours consulaire
            </span>

            <h2 className=" mb-2 text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Un parcours clair, du choix de la demande au retrait.
            </h2>
          </div>

          <p className="text-sm leading-8 text-white/70 md:text-base">
            Ce processus vous aide à comprendre les grandes étapes avant,
            pendant et après votre rendez-vous consulaire.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={20} />
                  </div>

                  <span className="text-4xl font-black text-white/4">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-black">{step.title}</h3>

                <p className="mt-4 text-[13px] leading-7 text-white/65">
                  {step.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white p-7 text-slate-900 md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                Important
              </p>

              <h3 className="mt-3 text-2xl font-black text-primary md:text-3xl">
                La vérification officielle se fait lors du traitement
                consulaire.
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                Les informations affichées servent d’orientation. Des pièces
                complémentaires peuvent être demandées selon votre dossier.
              </p>
            </div>

            <Link
              to="/services/rendez-vous"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
              Prendre rendez-vous
              <CalendarDays size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

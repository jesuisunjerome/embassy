import {
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  PackageCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const timeline = [
  {
    title: "Préparation",
    desc: "Identifier votre situation et réunir les documents principaux.",
    icon: FileSearch,
  },
  {
    title: "Dossier",
    desc: "Présenter les pièces justificatives lors de votre rendez-vous.",
    icon: ClipboardCheck,
  },
  {
    title: "Rendez-vous",
    desc: "Planifier votre passage auprès du service consulaire.",
    icon: CalendarDays,
  },
  {
    title: "Traitement",
    desc: "Votre dossier est vérifié selon les procédures consulaires.",
    icon: CheckCircle2,
  },
  {
    title: "Retrait",
    desc: "Récupérer votre document lorsque le traitement est terminé.",
    icon: PackageCheck,
  },
];

export const PassportTimelineSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_90%_25%,rgba(210,16,52,0.38),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-4xl">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Déroulement
          </span>

          <h2 className="mt-6 text-2xl font-black leading-tight md:text-4xl">
            Votre demande avance étape par étape.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
            De la préparation au retrait, chaque phase vous aide à mieux
            comprendre le parcours consulaire.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-white/15 lg:block" />

          <div className="grid gap-5">
            {timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="relative grid gap-5 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:bg-white/15 lg:grid-cols-[90px_1fr_auto] lg:items-center">
                  <div className="flex items-center gap-4 lg:block">
                    <div className="flex size-16 items-center justify-center rounded-2xl bg-white text-primary shadow-xl">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-black text-white/20 lg:mt-4 lg:block">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black">{item.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">
                      {item.desc}
                    </p>
                  </div>

                  {index === 0 && (
                    <Link
                      to="/services/rendez-vous"
                      className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-black text-primary">
                      Commencer
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

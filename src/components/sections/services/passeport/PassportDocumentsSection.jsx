import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export const PassportDocumentsSection = ({ selectedSituation }) => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
              <ClipboardCheck size={15} />
              Documents requis
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
              Préparez votre dossier avant votre rendez-vous.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Les pièces à fournir peuvent varier selon votre situation. Pour
              votre demande actuelle, voici les documents principaux à préparer.
            </p>

            <div className="mt-8 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <div className="flex gap-4">
                <AlertCircle className="mt-1 shrink-0 text-secondary" />
                <p className="text-sm leading-7 text-slate-600">
                  Apportez les originaux et les copies lorsque cela est
                  possible. Des pièces complémentaires peuvent être demandées
                  après vérification du dossier.
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-100">
            <div className="bg-primary p-7 text-white">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-white/50">
                Situation sélectionnée
              </p>

              <h3 className="mt-3 text-3xl font-black">
                {selectedSituation.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/70">
                {selectedSituation.desc}
              </p>
            </div>

            <div className="p-6 md:p-7">
              <div className="grid gap-3">
                {selectedSituation.documents.map((doc) => (
                  <div
                    key={doc}
                    className="flex items-start gap-3 rounded-2xl bg-[#F7F8FB] p-4">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-secondary"
                    />

                    <p className="text-sm font-bold leading-6 text-slate-600">
                      {doc}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/services/rendez-vous"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white transition hover:bg-primary/90">
                Prendre rendez-vous
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

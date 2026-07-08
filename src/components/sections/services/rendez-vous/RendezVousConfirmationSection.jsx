import { CheckCircle2, Download, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const RendezVousConfirmationSection = ({ appointment }) => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-5xl rounded-[2.75rem] bg-primary p-8 text-center text-white shadow-2xl md:p-14">
        <CheckCircle2 size={70} className="mx-auto" />

        <p className="mt-6 text-xs font-black uppercase tracking-[0.28em] text-white/50">
          Rendez-vous enregistré
        </p>

        <h2 className="mt-4 text-4xl font-black md:text-6xl">
          Votre cita a été générée.
        </h2>

        <div className="mx-auto mt-8 max-w-2xl rounded-[2rem] bg-white p-6 text-left text-slate-900">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase text-slate-400">
                Folio
              </p>
              <p className="mt-1 text-xl font-black text-primary">
                {appointment.folio}
              </p>
            </div>

            <div>
              <p className="text-xs font-black uppercase text-slate-400">
                Service
              </p>
              <p className="mt-1 font-black text-primary">
                {appointment.service}
              </p>
            </div>

            <div>
              <p className="text-xs font-black uppercase text-slate-400">
                Date
              </p>
              <p className="mt-1 font-black text-primary">{appointment.date}</p>
            </div>

            <div>
              <p className="text-xs font-black uppercase text-slate-400">
                Heure
              </p>
              <p className="mt-1 font-black text-primary">{appointment.time}</p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/70">
          Conservez ce folio pour le suivi de votre rendez-vous. Présentez-vous
          avec les documents originaux et les copies nécessaires.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
            <Download size={18} />
            Télécharger confirmation
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white">
            <Mail size={18} />
            Contacter l’Ambassade
          </Link>
        </div>
      </div>
    </section>
  );
};

import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const mockAppointment = {
  folio: "HTI-RDV-2026-54821",
  service: "Passeport",
  date: "vendredi 4 octobre 2026",
  time: "10:30 AM",
  status: "Confirmé",
  documents: "À préparer",
};

export const SuiviRendezVousSection = () => {
  const [folio, setFolio] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();

    if (!folio.trim()) {
      setError("Veuillez entrer un folio de rendez-vous.");
      setResult(null);
      return;
    }

    if (folio.trim().toUpperCase() !== mockAppointment.folio) {
      setError("Aucun rendez-vous trouvé avec ce folio.");
      setResult(null);
      return;
    }

    setError("");
    setResult(mockAppointment);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-white px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
            <Search size={15} />
            Suivi de rendez-vous
          </span>

          <h1 className="mt-6 text-4xl font-black leading-tight text-primary md:text-6xl">
            Consultez le statut de votre rendez-vous.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Entrez votre folio pour retrouver les informations principales de
            votre rendez-vous consulaire.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] bg-primary p-7 text-white shadow-2xl shadow-primary/20 md:p-9">
            <ShieldCheck size={46} className="text-white/70" />

            <h2 className="mt-6 text-3xl font-black">
              Où trouver votre folio ?
            </h2>

            <p className="mt-4 text-sm leading-8 text-white/70">
              Le folio est généré après la confirmation de votre rendez-vous.
              Exemple :
            </p>

            <div className="mt-6 rounded-[2rem] bg-white p-5 text-primary">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                Exemple de folio
              </p>
              <p className="mt-2 text-2xl font-black">HTI-RDV-2026-54821</p>
            </div>

            <div className="mt-7 rounded-[2rem] bg-white/10 p-5">
              <p className="text-sm leading-7 text-white/70">
                Conservez ce code. Il vous permet de vérifier votre rendez-vous
                et de présenter une référence lors de votre visite.
              </p>
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-white p-6 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-100 md:p-8">
            <form onSubmit={handleSearch}>
              <label className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                Folio de rendez-vous
              </label>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  value={folio}
                  onChange={(e) => setFolio(e.target.value)}
                  placeholder="HTI-RDV-2026-54821"
                  className="min-h-14 flex-1 rounded-2xl border border-slate-200 px-5 text-sm font-bold text-primary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                />

                <button
                  type="submit"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-black text-white transition hover:bg-primary/90">
                  Rechercher
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>

            {error && (
              <div className="mt-6 flex gap-3 rounded-2xl bg-red-50 p-4 text-red-700">
                <AlertCircle size={20} className="shrink-0" />
                <p className="text-sm font-bold">{error}</p>
              </div>
            )}

            {result && (
              <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-100 bg-[#F7F8FB]">
                <div className="bg-primary p-6 text-white">
                  <CheckCircle2 size={42} className="text-white/80" />
                  <h3 className="mt-4 text-3xl font-black">
                    Rendez-vous confirmé
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Folio : {result.folio}
                  </p>
                </div>

                <div className="grid gap-4 p-6 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4">
                    <CalendarDays size={22} className="text-secondary" />
                    <p className="mt-3 text-xs font-black uppercase text-slate-400">
                      Date
                    </p>
                    <p className="font-black text-primary">{result.date}</p>
                  </div>

                  <div className="rounded-2xl bg-white p-4">
                    <Clock3 size={22} className="text-secondary" />
                    <p className="mt-3 text-xs font-black uppercase text-slate-400">
                      Heure
                    </p>
                    <p className="font-black text-primary">{result.time}</p>
                  </div>

                  <div className="rounded-2xl bg-white p-4">
                    <FileCheck2 size={22} className="text-secondary" />
                    <p className="mt-3 text-xs font-black uppercase text-slate-400">
                      Service
                    </p>
                    <p className="font-black text-primary">{result.service}</p>
                  </div>

                  <div className="rounded-2xl bg-white p-4">
                    <ShieldCheck size={22} className="text-secondary" />
                    <p className="mt-3 text-xs font-black uppercase text-slate-400">
                      Statut
                    </p>
                    <p className="font-black text-primary">{result.status}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

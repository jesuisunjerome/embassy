import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  FileSearch,
  LoaderCircle,
  LockKeyhole,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const dossiers = {
  "HT-MX-2024-892A": {
    service: "Renouvellement de passeport biométrique",
    type: "Passeport",
    status: "En traitement",
    updatedAt: "14 Novembre 2024",
    progress: 60,
    agent: "Section consulaire",
    reference: "HT-MX-2024-892A",
    steps: [
      {
        title: "Dossier reçu",
        desc: "Les documents requis ont été vérifiés avec succès.",
        date: "12 Octobre 2024",
        state: "done",
      },
      {
        title: "Validation consulaire",
        desc: "Votre demande est en cours d’analyse par la section compétente.",
        date: "14 Novembre 2024",
        state: "active",
      },
      {
        title: "Production du document",
        desc: "Le document sera préparé par les autorités compétentes.",
        state: "pending",
      },
      {
        title: "Prêt pour retrait",
        desc: "Une notification sera envoyée lorsque le document sera disponible.",
        state: "pending",
      },
    ],
  },
  "VISA-HT-2024-221": {
    service: "Visa diplomatique",
    type: "Visa",
    status: "Disponible",
    updatedAt: "08 Novembre 2024",
    progress: 100,
    agent: "Bureau des visas",
    reference: "VISA-HT-2024-221",
    steps: [
      {
        title: "Demande reçue",
        desc: "Les informations consulaires ont été enregistrées.",
        date: "01 Novembre 2024",
        state: "done",
      },
      {
        title: "Validation diplomatique",
        desc: "Le dossier a été validé par la section compétente.",
        date: "03 Novembre 2024",
        state: "done",
      },
      {
        title: "Émission du visa",
        desc: "Le visa officiel a été généré avec succès.",
        date: "06 Novembre 2024",
        state: "done",
      },
      {
        title: "Disponible pour retrait",
        desc: "Votre document est prêt à être récupéré à l’Ambassade.",
        date: "08 Novembre 2024",
        state: "done",
      },
    ],
  },
  "ETAT-2024-774": {
    service: "Acte de naissance",
    type: "État civil",
    status: "Analyse initiale",
    updatedAt: "10 Novembre 2024",
    progress: 25,
    agent: "État civil",
    reference: "ETAT-2024-774",
    steps: [
      {
        title: "Demande soumise",
        desc: "Le formulaire a été transmis avec succès.",
        date: "10 Novembre 2024",
        state: "done",
      },
      {
        title: "Analyse des documents",
        desc: "Les pièces justificatives sont en cours d’analyse.",
        date: "11 Novembre 2024",
        state: "active",
      },
      {
        title: "Validation administrative",
        desc: "Validation par l’administration consulaire.",
        state: "pending",
      },
      {
        title: "Document disponible",
        desc: "L’acte pourra être retiré à l’Ambassade.",
        state: "pending",
      },
    ],
  },
};

const statusStyles = {
  "En traitement": "bg-amber-100 text-amber-700",
  Disponible: "bg-emerald-100 text-emerald-700",
  "Analyse initiale": "bg-blue-100 text-blue-700",
};

export const StatusTrackerSection = () => {
  const [query, setQuery] = useState("HT-MX-2024-892A");
  const [selectedKey, setSelectedKey] = useState("HT-MX-2024-892A");
  const [error, setError] = useState("");

  const currentDossier = useMemo(() => dossiers[selectedKey], [selectedKey]);

  const handleSearch = () => {
    const cleaned = query.trim().toUpperCase();

    if (!dossiers[cleaned]) {
      setError("Aucun dossier trouvé avec cette référence.");
      return;
    }

    setSelectedKey(cleaned);
    setQuery(cleaned);
    setError("");
  };

  return (
    <section className="relative overflow-hidden bg-slate-700 px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(0,32,159,0.55),transparent_30%),radial-gradient(circle_at_90%_15%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[10px] font-black tracking-widest text-white">
              <LockKeyhole size={15} />
              Portail sécurisé
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Suivi Consulaire
            </h2>
          </div>

          <div>
            <p className="text-xl font-black text-white">
              Vérifiez l’état de votre dossier directement en ligne.
            </p>
            <p className="mt-4 max-w-xl text-xs leading-8 text-white/65 md:text-sm">
              Consultez en temps réel l’évolution de vos démarches consulaires
              sans quitter cette plateforme sécurisée.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl">
          <div className="grid lg:grid-cols-[420px_1fr]">
            <div className="border-b border-white/10 p-6 md:p-8 lg:border-b-0 lg:border-r">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-3xl bg-white text-primary">
                  <Search size={20} />
                </div>

                <div>
                  <h3 className="text-xl font-black text-white">
                    Recherche sécurisée
                  </h3>
                  <p className="text-xs text-white/55">
                    Référence, folio ou numéro de dossier.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Ex: HT-MX-2024-892A"
                    className="h-14 w-full rounded-xl border border-white/10 bg-white/10 px-5 pr-12 text-xs font-bold text-white outline-none transition placeholder:text-white/35 focus:border-white/35 focus:ring-4 focus:ring-white/10"
                  />

                  <FileSearch
                    size={20}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-white/45"
                  />
                </div>

                {error && (
                  <p className="rounded-2xl bg-secondary/20 px-4 py-3 text-sm font-bold text-white">
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSearch}
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-black text-primary shadow-xl transition hover:-translate-y-0.5 hover:bg-slate-100">
                  Vérifier le statut
                  <ArrowUpRight size={18} />
                </button>
              </div>

              <div className="mt-8 rounded-xl bg-white p-5 text-slate-900">
                <div className="mb-4 flex items-center gap-3">
                  <ShieldCheck size={20} className="text-primary" />
                  <p className="text-sm font-black text-primary">
                    Références de test
                  </p>
                </div>

                <div className="space-y-2">
                  {Object.entries(dossiers).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setQuery(key);
                        setSelectedKey(key);
                        setError("");
                      }}
                      className={`w-full rounded-xl px-4 py-3 text-left transition ${
                        selectedKey === key
                          ? "bg-primary text-white"
                          : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}>
                      <p className="text-xs font-black">{key}</p>
                      <p className="mt-1 text-xs opacity-75">{item.service}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 text-slate-900 md:p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  {/* <span className="mb-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-primary">
                    Dossier officiel
                  </span> */}

                  <div
                    className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-black ${
                      statusStyles[currentDossier.status]
                    }`}>
                    <CheckCircle2 size={16} />
                    <div className="flex items-center text-xs">
                      {currentDossier.status}
                    </div>
                  </div>

                  <h3 className="mt-3 max-w-sm text-2xl font-black text-primary md:text-xl">
                    {currentDossier.service}
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[320px]">
                  <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Service
                    </p>
                    <p className="mt-1 text-xs font-black text-primary">
                      {currentDossier.type}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Mise à jour
                    </p>
                    <p className="mt-1 text-xs font-black text-primary">
                      {currentDossier.updatedAt}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-10 rounded-2xl bg-slate-100 p-5">
                <div className="mb-3 flex justify-between text-sm">
                  <span className="font-bold text-slate-500">
                    Progression officielle
                  </span>
                  <span className="font-black text-primary text-sm">
                    {currentDossier.progress}%
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-700"
                    style={{ width: `${currentDossier.progress}%` }}
                  />
                </div>
              </div>

              <div className="relative">
                <div className="absolute bottom-4 left-4 top-2 w-0.5 bg-slate-100" />

                <div className="space-y-8">
                  {currentDossier.steps.map((step) => (
                    <div key={step.title} className="relative flex gap-5">
                      <div
                        className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ${
                          step.state === "done"
                            ? "bg-emerald-500 text-white"
                            : step.state === "active"
                              ? "bg-primary text-white ring-4 ring-primary/15"
                              : "bg-slate-200 text-slate-400"
                        }`}>
                        {step.state === "done" ? (
                          <Check size={13} />
                        ) : step.state === "active" ? (
                          <LoaderCircle size={13} className="animate-spin" />
                        ) : (
                          <Clock3 size={13} />
                        )}
                      </div>

                      <div>
                        <div className="mb-1 flex flex-wrap items-center gap-3">
                          <h4
                            className={`text-sm font-black ${
                              step.state === "pending"
                                ? "text-slate-400"
                                : "text-primary"
                            }`}>
                            {step.title}
                          </h4>

                          {step.date && (
                            <span className="text-xs font-bold text-slate-400">
                              {step.date}
                            </span>
                          )}
                        </div>

                        <p
                          className={`text-sm leading-7 ${
                            step.state === "pending"
                              ? "text-slate-400"
                              : "text-slate-600"
                          }`}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 rounded-2xl bg-slate-100 p-5">
                <p className="text-sm font-bold leading-7 text-slate-500">
                  Les informations affichées sont données à titre indicatif.
                  Pour toute question urgente, contactez directement
                  l’Ambassade.
                </p>

                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-black text-secondary">
                  Contacter l’Ambassade
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

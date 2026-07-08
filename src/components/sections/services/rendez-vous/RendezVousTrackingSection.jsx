import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  FileSearch,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const appointments = {
  "HTI-RDV-2026-54821": {
    folio: "HTI-RDV-2026-54821",
    service: "Passeport",
    type: "Renouvellement de passeport",
    status: "Confirmé",
    updatedAt: "Aujourd’hui",
    date: "vendredi 4 octobre 2026",
    time: "10:30 AM",
    places: 11,
    location: "Ambassade d’Haïti au Mexique",
    progress: 70,
    steps: [
      {
        title: "Rendez-vous enregistré",
        desc: "Votre créneau a été confirmé dans le système.",
        date: "Aujourd’hui",
        state: "done",
      },
      {
        title: "Folio généré",
        desc: "Conservez ce folio pour le suivi de votre visite.",
        date: "Aujourd’hui",
        state: "done",
      },
      {
        title: "Documents à préparer",
        desc: "Présentez-vous avec les originaux et copies nécessaires.",
        state: "active",
      },
      {
        title: "Visite consulaire",
        desc: "Votre dossier sera vérifié lors de votre passage à l’Ambassade.",
        state: "pending",
      },
    ],
  },
  "HTI-RDV-2026-77421": {
    folio: "HTI-RDV-2026-77421",
    service: "Visa",
    type: "Orientation visa",
    status: "En attente",
    updatedAt: "Hier",
    date: "lundi 7 octobre 2026",
    time: "09:00 AM",
    places: 5,
    location: "Section consulaire",
    progress: 45,
    steps: [
      {
        title: "Rendez-vous demandé",
        desc: "Votre demande de créneau a été enregistrée.",
        date: "Hier",
        state: "done",
      },
      {
        title: "Vérification initiale",
        desc: "Les informations de la demande sont en cours de vérification.",
        state: "active",
      },
      {
        title: "Confirmation finale",
        desc: "Une confirmation sera affichée lorsque le créneau sera validé.",
        state: "pending",
      },
      {
        title: "Visite consulaire",
        desc: "Présentez-vous avec les documents indiqués.",
        state: "pending",
      },
    ],
  },
  "HTI-RDV-2026-99108": {
    folio: "HTI-RDV-2026-99108",
    service: "État civil",
    type: "Acte de naissance",
    status: "Terminé",
    updatedAt: "12 septembre 2026",
    date: "mercredi 18 septembre 2026",
    time: "02:00 PM",
    places: 0,
    location: "Bureau d’état civil",
    progress: 100,
    steps: [
      {
        title: "Rendez-vous enregistré",
        desc: "Votre rendez-vous a été confirmé.",
        date: "10 septembre 2026",
        state: "done",
      },
      {
        title: "Visite effectuée",
        desc: "Vous vous êtes présenté au service consulaire.",
        date: "18 septembre 2026",
        state: "done",
      },
      {
        title: "Dossier traité",
        desc: "La demande a été traitée par la section compétente.",
        date: "20 septembre 2026",
        state: "done",
      },
      {
        title: "Clôturé",
        desc: "Le rendez-vous est terminé.",
        date: "20 septembre 2026",
        state: "done",
      },
    ],
  },
};

const statusStyles = {
  Confirmé: "bg-emerald-100 text-emerald-700",
  "En attente": "bg-amber-100 text-amber-700",
  Terminé: "bg-blue-100 text-blue-700",
};

export const RendezVousTrackingSection = () => {
  const [query, setQuery] = useState("HTI-RDV-2026-54821");
  const [selectedKey, setSelectedKey] = useState("HTI-RDV-2026-54821");
  const [error, setError] = useState("");

  const currentAppointment = useMemo(
    () => appointments[selectedKey],
    [selectedKey],
  );

  const handleSearch = () => {
    const cleaned = query.trim().toUpperCase();

    if (!appointments[cleaned]) {
      setError("Aucun rendez-vous trouvé avec ce folio.");
      return;
    }

    setSelectedKey(cleaned);
    setQuery(cleaned);
    setError("");
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(0,32,159,0.55),transparent_30%),radial-gradient(circle_at_90%_15%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <LockKeyhole size={15} />
              Portail sécurisé
            </span>

            <h1 className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Suivi de rendez-vous
            </h1>
          </div>

          <div>
            <p className="text-xl font-black text-white">
              Vérifiez l’état de votre rendez-vous consulaire.
            </p>
            <p className="mt-4 text-sm leading-8 text-white/65">
              Entrez votre folio pour consulter les informations de votre
              créneau, le statut et les étapes avant votre visite.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl">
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
                    Folio ou référence de rendez-vous.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Ex: HTI-RDV-2026-54821"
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
                  Vérifier le rendez-vous
                  <ArrowUpRight size={18} />
                </button>
              </div>

              <div className="mt-8 rounded-xl bg-white p-5 text-slate-900">
                <div className="mb-4 flex items-center gap-3">
                  <ShieldCheck size={20} className="text-primary" />
                  <p className="text-sm font-black text-primary">
                    Folios de démonstration
                  </p>
                </div>

                <div className="space-y-2">
                  {Object.entries(appointments).map(([key, item]) => (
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
                      <p className="mt-1 text-xs opacity-75">
                        {item.service} · {item.date}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 text-slate-900 md:p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <div
                    className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-black ${
                      statusStyles[currentAppointment.status]
                    }`}>
                    <CheckCircle2 size={16} />
                    <div className="flex items-center text-xs">
                      {currentAppointment.status}
                    </div>
                  </div>

                  <h3 className="mt-3 max-w-xl text-2xl font-black text-primary md:text-3xl">
                    {currentAppointment.type}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-slate-400">
                    Folio : {currentAppointment.folio}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[340px]">
                  <div className="rounded-xl bg-slate-100 p-4">
                    <CalendarDays size={20} className="text-secondary" />
                    <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Date
                    </p>
                    <p className="mt-1 text-xs font-black text-primary">
                      {currentAppointment.date}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-100 p-4">
                    <Clock3 size={20} className="text-secondary" />
                    <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Heure
                    </p>
                    <p className="mt-1 text-xs font-black text-primary">
                      {currentAppointment.time}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-8 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-slate-100 p-5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Service
                  </p>
                  <p className="mt-2 text-sm font-black text-primary">
                    {currentAppointment.service}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100 p-5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Lieu
                  </p>
                  <p className="mt-2 text-sm font-black text-primary">
                    {currentAppointment.location}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100 p-5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Mise à jour
                  </p>
                  <p className="mt-2 text-sm font-black text-primary">
                    {currentAppointment.updatedAt}
                  </p>
                </div>
              </div>

              <div className="mb-10 rounded-2xl bg-slate-100 p-5">
                <div className="mb-3 flex justify-between text-sm">
                  <span className="font-bold text-slate-500">
                    Progression du rendez-vous
                  </span>
                  <span className="text-sm font-black text-primary">
                    {currentAppointment.progress}%
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-700"
                    style={{ width: `${currentAppointment.progress}%` }}
                  />
                </div>
              </div>

              <div className="relative">
                <div className="absolute bottom-4 left-4 top-2 w-0.5 bg-slate-100" />

                <div className="space-y-8">
                  {currentAppointment.steps.map((step) => (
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
                  <Mail size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

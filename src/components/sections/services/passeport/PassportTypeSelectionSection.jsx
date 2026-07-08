import {
  AlertTriangle,
  Baby,
  CheckCircle2,
  FileWarning,
  Plane,
  RefreshCcw,
  ShieldAlert,
} from "lucide-react";
import { useState } from "react";
import { ProcessProgress } from "../../shared/ProcessProgress";

const passportTypes = [
  {
    id: "first-time",
    title: "Premier passeport",
    subtitle: "Première demande",
    desc: "Pour les citoyens haïtiens qui n’ont jamais obtenu de passeport.",
    icon: Plane,
    badge: "Recommandé",
    documents: [
      "Acte de naissance original",
      "Pièce d’identité valide",
      "Deux photos d’identité récentes",
      "Justificatif de résidence",
    ],
    notes: [
      "Les documents doivent être lisibles et complets.",
      "Des pièces complémentaires peuvent être demandées selon le dossier.",
    ],
  },
  {
    id: "renewal",
    title: "Renouvellement",
    subtitle: "Passeport expiré ou proche expiration",
    desc: "Pour renouveler un passeport expiré, détérioré ou arrivant bientôt à expiration.",
    icon: RefreshCcw,
    documents: [
      "Ancien passeport haïtien",
      "Acte de naissance",
      "Pièce d’identité valide",
      "Deux photos d’identité récentes",
    ],
    notes: [
      "Présentez l’ancien passeport lors de votre rendez-vous.",
      "Vérifiez que vos informations personnelles sont correctes.",
    ],
  },
  {
    id: "minor",
    title: "Mineur",
    subtitle: "Demande pour enfant",
    desc: "Pour les demandes de passeport concernant les enfants mineurs.",
    icon: Baby,
    documents: [
      "Acte de naissance de l’enfant",
      "Pièces d’identité des parents",
      "Autorisation parentale",
      "Photos d’identité de l’enfant",
    ],
    notes: [
      "La présence des parents ou représentants légaux peut être requise.",
      "Des documents additionnels peuvent être exigés selon la situation familiale.",
    ],
  },
  {
    id: "lost",
    title: "Perte ou vol",
    subtitle: "Document perdu ou volé",
    desc: "Pour signaler une perte, un vol ou demander une orientation urgente.",
    icon: FileWarning,
    urgent: true,
    documents: [
      "Déclaration de perte ou de vol",
      "Copie du passeport si disponible",
      "Pièce d’identité alternative",
      "Acte de naissance",
    ],
    notes: [
      "Contactez rapidement l’Ambassade en cas de situation urgente.",
      "Une déclaration officielle peut être nécessaire avant toute nouvelle demande.",
    ],
  },
];

export const PassportTypeSelectionSection = () => {
  const [selectedType, setSelectedType] = useState(passportTypes[0]);

  const SelectedIcon = selectedType.icon;

  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-20 md:px-8 md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <ProcessProgress activeStep={1} />

        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
              Type de demande
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
              Sélectionnez votre situation.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-slate-600">
            Le choix du type de demande permet d’afficher les documents et
            recommandations les plus adaptés à votre dossier.
          </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            {passportTypes.map((type) => {
              const Icon = type.icon;
              const active = selectedType.id === type.id;

              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`group rounded-[2rem] border p-5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-6 ${
                    active
                      ? "border-primary bg-white shadow-2xl shadow-slate-900/10"
                      : "border-transparent bg-white/70 hover:bg-white"
                  }`}>
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex size-13 shrink-0 items-center justify-center rounded-2xl md:size-14 ${
                        active
                          ? "bg-primary text-white"
                          : type.urgent
                            ? "bg-secondary/10 text-secondary"
                            : "bg-primary/10 text-primary"
                      }`}>
                      <Icon size={24} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black text-primary md:text-xl">
                          {type.title}
                        </h3>

                        {type.badge && (
                          <span className="rounded-full bg-secondary/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-secondary">
                            {type.badge}
                          </span>
                        )}

                        {type.urgent && (
                          <span className="rounded-full bg-red-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-red-600">
                            Urgent
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm font-bold text-slate-400">
                        {type.subtitle}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {type.desc}
                      </p>
                    </div>

                    <div
                      className={`mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? "border-primary bg-primary text-white"
                          : "border-slate-200 text-transparent"
                      }`}>
                      <CheckCircle2 size={16} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-100">
            <div className="bg-primary p-6 text-white md:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-3xl bg-white text-primary">
                  <SelectedIcon size={28} />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-white/50">
                    Demande sélectionnée
                  </p>

                  <h3 className="mt-2 text-3xl font-black">
                    {selectedType.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-white/70">
                    {selectedType.desc}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 p-5 md:p-6 xl:grid-cols-2">
              <div className="rounded-[2rem] bg-[#F7F8FB] p-5 md:p-6">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                  Documents à préparer
                </p>

                <div className="mt-5 space-y-3">
                  {selectedType.documents.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-start gap-3 rounded-2xl bg-white p-4">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <p className="text-sm font-bold leading-6 text-slate-600">
                        {doc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-[#F7F8FB] p-5 md:p-6">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                  Notes importantes
                </p>

                <div className="mt-5 space-y-3">
                  {selectedType.notes.map((note) => (
                    <div
                      key={note}
                      className="flex items-start gap-3 rounded-2xl bg-white p-4">
                      {selectedType.urgent ? (
                        <AlertTriangle
                          size={18}
                          className="mt-0.5 shrink-0 text-secondary"
                        />
                      ) : (
                        <ShieldAlert
                          size={18}
                          className="mt-0.5 shrink-0 text-primary"
                        />
                      )}

                      <p className="text-sm leading-6 text-slate-600">{note}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-primary/10 p-4">
                  <p className="text-sm font-bold leading-7 text-primary">
                    Lorsque vous aurez réuni les documents, continuez vers la
                    pré-validation du dossier.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

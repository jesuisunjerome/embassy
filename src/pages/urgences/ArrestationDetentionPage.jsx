import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CircleSlash2,
  ExternalLink,
  Gavel,
  Globe2,
  Handshake,
  Languages,
  Mail,
  Map,
  MapPinCheck,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { emergencyContact } from "../../helpers/data/emergencyData";

const rights = [
  {
    icon: Scale,
    title: "Droit à l’information",
    text: "Demandez clairement les raisons de l’arrestation ou de la détention.",
  },
  {
    icon: Phone,
    title: "Droit de contacter l’Ambassade",
    text: "Demandez à informer l’Ambassade d’Haïti dès que possible.",
  },
  {
    icon: Gavel,
    title: "Droit à un avocat",
    text: "Vous pouvez demander une assistance juridique ou une liste d’avocats.",
  },
  {
    icon: Languages,
    title: "Droit à un interprète",
    text: "Si vous ne comprenez pas la langue, demandez une aide linguistique.",
  },
];

const actionSteps = [
  {
    number: "01",
    icon: "🧘",
    title: "Rester calme",
    desc: "Évitez toute confrontation et coopérez sans signer un document que vous ne comprenez pas.",
  },
  {
    number: "02",
    icon: "📞",
    title: "Demander à informer l’Ambassade",
    desc: "Indiquez que vous êtes citoyen haïtien et souhaitez une assistance consulaire.",
  },
  {
    number: "03",
    icon: "⚖️",
    title: "Demander un avocat",
    desc: "Notez le nom de l’avocat, l’autorité responsable et le lieu de détention.",
  },
  {
    number: "04",
    icon: "📝",
    title: "Conserver les informations",
    desc: "Retenez la date, l’heure, les accusations éventuelles et les coordonnées disponibles.",
  },
];

const embassyCan = [
  "Contacter les autorités locales dans le cadre consulaire.",
  "Informer votre famille ou vos proches si vous le souhaitez.",
  "Fournir une liste d’avocats si disponible.",
  "Suivre votre situation selon les règles applicables.",
];

const embassyCannot = [
  "Faire libérer une personne détenue.",
  "Payer une caution, une amende ou des frais juridiques.",
  "Intervenir dans une procédure judiciaire locale.",
  "Obtenir un traitement privilégié auprès des autorités.",
];

export const ArrestationDetentionPage = () => {
  const phoneClean = emergencyContact.phone.replaceAll(" ", "");
  const mapAddress = encodeURIComponent(emergencyContact.address);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_12%,rgba(0,32,159,0.7),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(210,16,52,0.35),transparent_36%)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:46px_46px]" />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

        <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            {/* <Link
              to="/urgences"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-white/70 backdrop-blur transition hover:bg-white hover:text-primary">
              <ArrowLeft size={17} />
              Retour aux urgences
            </Link> */}

            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <ShieldAlert size={16} />
              Arrestation ou détention
            </span>

            <h1 className="mt-8 max-w-5xl text-3xl font-black leading-tight md:text-6xl lg:text-5xl">
              Connaissez vos droits et demandez une assistance consulaire.
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
              En cas d’arrestation ou de détention, restez calme, demandez à
              contacter l’Ambassade et notez les informations importantes.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
                Appeler l’Ambassade
                <Phone size={18} />
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur">
                Envoyer un email
                <Mail size={18} />
              </a>
            </div>
          </div>

          <aside className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
            <div className="bg-primary p-8">
              <Scale size={54} className="text-white/90" />

              <h2 className="mt-6 text-2xl font-black">
                Première demande à faire
              </h2>

              <p className="mt-4 text-sm leading-8 text-white/75">
                Demandez à communiquer avec votre Ambassade et à bénéficier
                d’une assistance juridique conforme aux règles locales.
              </p>
            </div>

            <div className="space-y-3 p-6">
              <a
                href={`tel:${phoneClean}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <Phone className="text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-slate-400">
                    Téléphone d’urgence
                  </p>
                  <p className="font-black text-[13px]">
                    {emergencyContact.phone}
                  </p>
                </div>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <MapPinCheck className="mt-1 shrink-0 text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-white/40">
                    Adresse
                  </p>
                  <p className="text-[13px] font-black leading-6">
                    {emergencyContact.address}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-black text-secondary">
                    Ouvrir Maps
                    <ExternalLink size={13} />
                  </span>
                </div>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-primary px-5 py-5 text-white md:px-8">
        <div className="flex  items-start gap-2 justify-center">
          <ShieldAlert className="mt-1 shrink-0" />
          <p className="text-sm leading-7">
            L’Ambassade peut apporter une assistance consulaire, mais ne peut
            pas intervenir dans une décision judiciaire locale.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl mx-auto text-center">
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Droits fondamentaux
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight text-primary md:text-4xl">
              Les droits à demander immédiatement.
            </h2>

            <p className="text-sm leading-8 text-slate-600 md:text-base">
              Ces informations servent d’orientation générale. Les règles
              applicables dépendent des autorités locales et de la situation.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {rights.map((right) => {
              const Icon = right.icon;

              return (
                <div
                  key={right.title}
                  className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="absolute -right-10 -top-10 size-36 rounded-full bg-primary/5 blur-2xl transition group-hover:bg-secondary/10" />
                  <div className="relative flex size-16 items-center justify-center rounded-3xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="relative mt-6 text-lg font-black text-primary">
                    {right.title}
                  </h3>

                  <p className="relative mt-4 text-[13px] leading-7 text-slate-600">
                    {right.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Plan d’action immédiat
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Que faire maintenant ?
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600 md:text-base">
              Suivez ces étapes pour protéger vos droits, faciliter la
              communication et permettre une assistance consulaire claire.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {actionSteps.map((step) => (
                <div
                  key={step.number}
                  className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  {/* <div className="absolute -right-6 -top-8 text-[120px] font-black text-slate-100 transition group-hover:scale-110">
                    {step.number}
                  </div> */}

                  <div className="absolute -right-10 bottom-0 size-40 rounded-full bg-primary/5 blur-3xl transition group-hover:bg-secondary/10" />

                  <div className="relative">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                      {step.icon}
                    </div>

                    <h3 className="mt-6 text-lg font-black text-primary">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-[13px] leading-7 text-slate-600">
                      {step.desc}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-black text-secondary">
                      Étape {step.number}
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-100">
              <div className="relative aspect-video overflow-hidden">
                <img
                  alt="Assistance consulaire"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1200&q=90"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                <div className="absolute bottom-4 left-4 rounded-full bg-primary px-4 py-2 text-sm font-black text-white shadow-lg">
                  Protection consulaire
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-black text-primary">
                  Informations à retenir
                </h3>

                <div className="mt-6 space-y-4">
                  {[
                    "Lieu de détention",
                    "Nom de l’autorité responsable",
                    "Nom de l’avocat ou contact fourni",
                    "Date et heure de l’arrestation",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4">
                      <BadgeCheck
                        className="mt-1 shrink-0 text-secondary"
                        size={18}
                      />
                      <p className="text-[13px] font-bold leading-6 text-slate-600">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-primary/15 bg-primary/5 p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <ShieldCheck className="text-primary" size={18} />
                    <span className="text-[10px] font-black uppercase text-primary">
                      Note importante
                    </span>
                  </div>

                  <p className="text-[13px] leading-7 text-slate-600">
                    Ne signez aucun document que vous ne comprenez pas. Demandez
                    une traduction ou une assistance juridique.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-xl mx-auto text-center">
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Cadre consulaire
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Ce que l’Ambassade peut faire et ne peut pas faire.
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
              <div className="bg-primary p-8 text-white">
                <Handshake size={35} />
                <h3 className="mt-5 text-2xl font-black">
                  Assistance possible
                </h3>
              </div>

              <div className="space-y-4 p-7">
                {embassyCan.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl bg-emerald-50 p-4">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" />
                    <p className="text-[13px] font-bold leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
              <div className="bg-secondary p-8 text-white">
                <CircleSlash2 size={35} />
                <h3 className="mt-5 text-2xl font-black">
                  Limites de l’assistance
                </h3>
              </div>

              <div className="space-y-4 p-7">
                {embassyCannot.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl bg-red-50 p-4">
                    <CircleSlash2 className="mt-0.5 shrink-0 text-red-600" />
                    <p className="text-[13px] font-bold leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl">
            <div className="grid gap-6 p-7 md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">
                  Assistance immédiate
                </p>

                <h3 className="mt-3 text-3xl font-black">
                  Besoin d’informer l’Ambassade ?
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-white/65">
                  Contactez la section consulaire pour signaler votre situation
                  et recevoir une orientation.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
                  Appeler
                  <Phone size={18} />
                </a>

                <a
                  href={`mailto:${emergencyContact.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-black text-white">
                  Email
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

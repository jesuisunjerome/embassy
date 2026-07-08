import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardPlus,
  Clock3,
  ExternalLink,
  FileHeart,
  HeartPulse,
  Hospital,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { emergencyContact } from "../../helpers/data/emergencyData";

const alertSigns = [
  {
    icon: HeartPulse,
    title: "Douleur intense",
    desc: "Douleur soudaine, persistante ou inhabituelle.",
  },
  {
    icon: Activity,
    title: "Respiration difficile",
    desc: "Essoufflement important ou malaise respiratoire.",
  },
  {
    icon: Hospital,
    title: "Hospitalisation",
    desc: "Admission urgente ou situation médicale grave.",
  },
  {
    icon: FileHeart,
    title: "Suivi médical",
    desc: "Documents, diagnostic ou traitement à transmettre.",
  },
];

const actionSteps = [
  {
    number: "01",
    icon: "🚑",
    title: "Chercher des soins immédiats",
    desc: "Appelez les urgences locales ou rendez-vous à l’hôpital le plus proche.",
  },
  {
    number: "02",
    icon: "📋",
    title: "Conserver les documents",
    desc: "Gardez ordonnances, rapports, résultats d’examens et coordonnées de l’hôpital.",
  },
  {
    number: "03",
    icon: "👨‍👩‍👧",
    title: "Informer un proche",
    desc: "Prévenez une personne de confiance afin qu’elle puisse vous assister.",
  },
  {
    number: "04",
    icon: "🏛️",
    title: "Contacter l’Ambassade",
    desc: "Recevez une orientation consulaire selon votre situation médicale.",
  },
];

const medicalDocs = [
  "Rapport médical ou diagnostic",
  "Ordonnances et traitements en cours",
  "Coordonnées de l’hôpital ou du médecin",
  "Informations d’assurance ou personne à contacter",
];

export const UrgenceMedicalePage = () => {
  const phoneClean = emergencyContact.phone.replaceAll(" ", "");
  const mapAddress = encodeURIComponent(emergencyContact.address);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_12%,rgba(210,16,52,0.62),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(0,32,159,0.58),transparent_36%)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:46px_46px]" />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

        <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[62vh] lg:grid-cols-[1fr_430px] lg:items-center">
          <div>
            {/* <Link
              to="/urgences"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-white/70 backdrop-blur transition hover:bg-white hover:text-primary">
              <ArrowLeft size={17} />
              Retour aux urgences
            </Link> */}

            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-lg shadow-secondary/20">
              <HeartPulse size={16} />
              Urgence médicale
            </span>

            <h1 className="mt-8 max-w-5xl text-3xl font-black leading-tight md:text-6xl lg:text-5xl">
              Votre santé passe avant toute démarche.
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
              En cas de situation médicale grave, cherchez d’abord une aide
              médicale locale. L’Ambassade peut ensuite vous orienter dans le
              cadre consulaire.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-secondary">
                Appeler maintenant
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
            <div className="relative bg-secondary p-8">
              <Hospital size={40} className="text-white/90" />

              <h2 className="mt-6 text-3xl font-black">Priorité médicale</h2>

              <p className="mt-4 text-sm leading-8 text-white/75">
                En cas de danger vital, contactez immédiatement les services
                médicaux locaux avant toute démarche consulaire.
              </p>
            </div>

            <div className="grid gap-3 p-6">
              <a
                href={`tel:${phoneClean}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 transition hover:bg-primary hover:text-white">
                <Phone className="text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-slate-400">
                    Téléphone d’urgence
                  </p>
                  <p className="font-black text-sm">{emergencyContact.phone}</p>
                </div>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white hover:text-primary">
                <MapPin className="mt-1 shrink-0 text-secondary" />
                <div>
                  <p className="text-[9.5px] font-black uppercase text-white/40">
                    Adresse
                  </p>
                  <p className="text-sm font-black leading-6">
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

      <section className="bg-secondary px-5 py-5 text-white md:px-8">
        <div className="mx-auto flex items-center gap-2 justify-center">
          <Stethoscope className="mt-1 shrink-0" />
          <p className="text-sm font-bold leading-7">
            L’assistance consulaire ne remplace pas les services médicaux. En
            cas de danger immédiat, contactez d’abord un hôpital ou les urgences
            locales.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(16,185,129,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(0,32,159,0.05),transparent_30%)]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 max-w-xl mx-auto text-center">
            <span className="mb-5 inline-flex rounded-full bg-secondary/10 px-4 py-2 text-xs font-black  tracking-widest text-secondary">
              Signes d’alerte
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight text-primary md:text-4xl">
              Quand agir immédiatement ?
            </h2>

            <p className="text-sm leading-8 text-slate-500 md:text-base">
              Ces situations peuvent nécessiter une prise en charge médicale
              rapide avant toute démarche administrative.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {alertSigns.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  {/* <div className="absolute -right-10 -top-10 size-36 rounded-full bg-secondary/10 blur-2xl" /> */}

                  <div className="relative flex size-16 items-center justify-center rounded-3xl bg-secondary/10 text-secondary transition group-hover:bg-secondary/80 group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="relative mt-6 text-lg font-black text-primary">
                    {item.title}
                  </h3>

                  <p className="relative mt-4 text-[13px] leading-7 text-slate-500">
                    {item.desc}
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

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {actionSteps.map((step) => (
                <div
                  key={step.number}
                  className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  {/* <div className="absolute -right-6 -top-8 text-[120px] font-black text-slate-100 transition group-hover:scale-110">
                    {step.number}
                  </div> */}

                  <div className="relative">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary/10 text-2xl">
                      {step.icon}
                    </div>

                    <h3 className="mt-6 text-xl font-black text-primary">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-[13px] leading-7 text-slate-500">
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
                  alt="Assistance médicale"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=90"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                <div className="absolute bottom-4 left-4 rounded-full bg-secondary px-4 py-2 text-sm font-black text-white shadow-lg">
                  Assistance santé
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-black text-primary">
                  Informations utiles
                </h3>

                <div className="mt-6 space-y-2">
                  {medicalDocs.map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 rounded-2xl bg-[#F7F8FB] p-4">
                      <BadgeCheck
                        className="mt-1 shrink-0 text-secondary"
                        size={18}
                      />
                      <p className="text-[13px] leading-6 text-slate-500">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-secondary/20 bg-secondary/5 p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <ShieldCheck className="text-secondary" size={18} />
                    <span className="text-[9.5px] font-black uppercase text-secondary">
                      Note importante
                    </span>
                  </div>

                  <p className="text-sm leading-7 text-slate-500">
                    L’Ambassade peut orienter, mais ne remplace pas les
                    médecins, hôpitaux, assurances ou services d’urgence locaux.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-secondary/5 p-8">
            <ShieldCheck className="text-secondary" size={40} />

            <h2 className="mt-5 text-2xl font-black text-primary">
              Ce que l’Ambassade peut faire
            </h2>

            <ul className="mt-7 space-y-4">
              {[
                "Faciliter le contact avec votre famille.",
                "Orienter vers les démarches consulaires utiles.",
                "Recevoir certaines informations de situation.",
                "Assurer un suivi consulaire selon la gravité du cas.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="text-secondary" />
                  <span className="text-sm text-slate-500">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-primary p-8 text-white">
            <ClipboardPlus size={40} />

            <h2 className="mt-5 text-2xl font-black">
              Documents médicaux utiles
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/70">
              Les documents médicaux peuvent aider à expliquer votre situation
              lors d’un contact consulaire ou familial.
            </p>

            <a
              href={`mailto:${emergencyContact.email}`}
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary">
              Envoyer informations
              <Mail size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-200 max-w-7xl md:max-w-full mx-auto">
        <div className="relative overflow-hidden bg-primary py-28">
          <div className="absolute inset-0 opacity-10">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV_oyve5XViCLPUUvzGkXROeRan3UG5OYi_NL7CVO1Go1IkWwazM5MS_a7Q_dp14iEXQu_3jTRPZlKcWyy33Xl5_w8OXUMYeUkpqSTmiiyRa6gCjXJCFuyG9gBjw6qmgxdH3v-7edxP1JEqSeDm01sqSlaU6mkKLMC04Eo87x2JBQN5QPlI8ueN-o0WFpll9OxM2W5xT320-222JDPhML6OVwqIzBoz_lH2ah658s8M3TGcdJYVrdbDYAwdrVqo-RdFRw4Cpey908"
              alt=""
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-5">
            <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              {/* LEFT */}

              <div>
                <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white backdrop-blur">
                  Assistance consulaire
                </span>

                <h2 className="mt-8 text-2xl font-black leading-tight text-white md:text-5xl">
                  Besoin d’assistance consulaire ?
                </h2>

                <p className="mt-7 max-w-2xl md:text-base text-sm leading-8 text-white/75">
                  Contactez l’Ambassade pour recevoir des informations, une
                  orientation et un accompagnement adaptés à votre situation
                  médicale.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href={`tel:${phoneClean}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-black text-primary transition hover:-translate-y-1">
                    Appeler maintenant
                    <Phone size={18} />
                  </a>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/20">
                    Nous contacter
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              {/* RIGHT */}

              <div className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <p className="text-4xl font-black text-white">24/7</p>

                    <p className="mt-2 text-[9.5px] font-black uppercase tracking-wider text-white/60">
                      Assistance
                    </p>
                  </div>

                  <div>
                    <p className="text-4xl font-black text-white">32</p>

                    <p className="mt-2 text-[9.5px] font-black uppercase tracking-wider text-white/60">
                      États couverts
                    </p>
                  </div>

                  <div>
                    <p className="text-4xl font-black text-white">24h</p>

                    <p className="mt-2 text-[9.5px] font-black uppercase tracking-wider text-white/60">
                      Réponse
                    </p>
                  </div>
                </div>

                <div className="my-8 h-px bg-white/10" />

                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-secondary" />
                    Orientation consulaire
                  </div>

                  <div className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-secondary" />
                    Assistance d’urgence
                  </div>

                  <div className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-secondary" />
                    Contact avec les proches
                  </div>

                  <div className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-secondary" />
                    Suivi consulaire
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

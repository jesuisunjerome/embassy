import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Siren,
  TriangleAlert,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { emergencyContact } from "../../helpers/data/emergencyData";

const incidentTypes = [
  {
    icon: "🚗",
    title: "Accident routier",
    desc: "Collision, dommage matériel, blessure ou situation sur la voie publique.",
  },
  {
    icon: "⚠️",
    title: "Agression",
    desc: "Violence, menace, vol avec violence ou situation nécessitant un signalement.",
  },
  {
    icon: "🏥",
    title: "Hospitalisation",
    desc: "Prise en charge médicale après incident, accident ou situation critique.",
  },
  {
    icon: "👤",
    title: "Disparition inquiétante",
    desc: "Perte de contact prolongée avec un ressortissant haïtien au Mexique.",
  },
];

const actions = [
  {
    step: "01",
    title: "Sécuriser",
    desc: "Éloignez-vous du danger et vérifiez si quelqu’un est blessé.",
  },
  {
    step: "02",
    title: "Appeler",
    desc: "Contactez la police, l’ambulance ou les services d’urgence locaux.",
  },
  {
    step: "03",
    title: "Documenter",
    desc: "Conservez photos, rapports, témoins et informations utiles.",
  },
  {
    step: "04",
    title: "Informer",
    desc: "Prévenez une personne de confiance si la situation le permet.",
  },
  {
    step: "05",
    title: "Ambassade",
    desc: "Signalez la situation pour recevoir une orientation consulaire.",
  },
];

const embassyCan = [
  "Orienter le citoyen ou sa famille selon la situation.",
  "Faciliter certains contacts consulaires.",
  "Informer sur les démarches possibles.",
  "Assurer un suivi consulaire dans les cas sensibles.",
];

const embassyCannot = [
  "Remplacer la police ou les services de secours.",
  "Garantir une indemnisation.",
  "Payer les frais médicaux, juridiques ou administratifs.",
  "Intervenir hors du cadre consulaire.",
];

export const AccidentPage = () => {
  const phoneClean = emergencyContact.phone.replaceAll(" ", "");
  const mapAddress = encodeURIComponent(emergencyContact.address);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_12%,rgba(210,16,52,0.65),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(0,32,159,0.58),transparent_36%)]" />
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
              <TriangleAlert size={16} />
              Accident ou situation critique
            </span>

            <h1 className="mt-8 max-w-2xl text-3xl font-black leading-tight md:text-6xl lg:text-5xl">
              Sécurisez la situation et signalez l’incident.
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
              En cas d’accident, agression, disparition ou événement grave,
              contactez d’abord les secours puis informez l’Ambassade pour
              recevoir une orientation consulaire.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-secondary transition hover:-translate-y-0.5 hover:bg-slate-100">
                Appeler maintenant
                <Phone size={18} />
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
                Signaler par email
                <Mail size={18} />
              </a>
            </div>
          </div>

          <aside className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur">
            <div className="relative bg-secondary p-8">
              <Siren size={40} className="text-white/90" />

              <h2 className="mt-6 text-2xl font-black">Priorité absolue</h2>

              <p className="mt-4 text-sm leading-8 text-white/75">
                Si une personne est en danger, contactez d’abord la police, les
                secours ou les services médicaux locaux.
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
                  <p className="font-black text-[13px">
                    {emergencyContact.phone}
                  </p>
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

      {/* TYPES */}
      <section className="bg-white px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Type d’incident
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Quelle situation souhaitez-vous signaler ?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-600">
              Chaque situation demande une réaction différente. Identifiez le
              cas principal afin de préparer les informations utiles.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {incidentTypes.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl bg-[#F7F8FB] p-7 ring-1 ring-slate-100 transition hover:-translate-y-2 hover:bg-white hover:shadow-2xl">
                {/* <div className="absolute -right-8 -top-8 text-[110px] opacity-10 transition group-hover:scale-110">
                  {item.icon}
                </div> */}

                <div className="relative text-4xl">{item.icon}</div>

                <h3 className="relative mt-8 text-xl font-black text-primary">
                  {item.title}
                </h3>

                <p className="relative mt-4 text-[13px] leading-7 text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIONS TIMELINE */}
      <section className="bg-[#F7F8FB] px-5 py-28 md:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black  tracking-widest text-white">
            Plan d’action
          </span>

          <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
            Que faire immédiatement ?
          </h2>

          <div className="mt-16 grid gap-10 lg:grid-cols-5">
            {actions.map((item, index) => (
              <div key={item.step} className="relative">
                {index !== actions.length - 1 && (
                  <div className="absolute left-[60%] top-8 hidden h-[2px] w-full bg-secondary/20 lg:block" />
                )}

                <div className="relative z-10 flex size-16 items-center justify-center rounded-full bg-secondary text-xl font-black text-white shadow-xl">
                  {item.step}
                </div>

                <h3 className="mt-6 text-lg font-black text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENTO EVIDENCES */}
      <section className="bg-white px-5 py-28 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Preuves à conserver
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Gardez les informations importantes.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              Ces éléments peuvent aider les autorités, l’assurance, les proches
              ou l’Ambassade à comprendre la situation.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-4">
            <div className="rounded-3xl bg-secondary p-8 text-white lg:col-span-2 lg:row-span-2">
              <Camera size={44} />

              <h3 className="mt-6 text-2xl font-black">Photos & vidéos</h3>

              <p className="mt-4 text-sm leading-8 text-white/75">
                Conservez toutes les preuves visuelles de l’incident : lieu,
                dégâts, blessures visibles ou éléments importants.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F8FB] p-6 ring-1 ring-slate-100">
              <UsersRound size={28} className="text-secondary" />
              <h4 className="mt-4 font-black text-primary">Témoins</h4>
              <p className="mt-2 text-[13px] text-slate-500">
                Noms, téléphones et contacts.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F8FB] p-6 ring-1 ring-slate-100">
              <ClipboardList size={28} className="text-secondary" />
              <h4 className="mt-4 font-black text-primary">Assurance</h4>
              <p className="mt-2 text-[13px] text-slate-500">
                Police, dossier ou contact.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F8FB] p-6 ring-1 ring-slate-100">
              <FileText size={28} className="text-secondary" />
              <h4 className="mt-4 font-black text-primary">Rapports</h4>
              <p className="mt-2 text-[13px] text-slate-500">
                Police, hôpital ou autorité.
              </p>
            </div>

            <div className="rounded-3xl bg-primary p-6 text-white lg:col-span-2">
              <MapPin size={30} />

              <h4 className="mt-4 text-lg font-black">Localisation exacte</h4>

              <p className="mt-3 text-[13px] text-white/75">
                Adresse, coordonnées GPS et lieu précis de l’incident.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMBASSADE COMPARISON */}
      <section className="bg-[#F7F8FB] px-5 py-28 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-xl mx-auto text-center">
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Cadre consulaire
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Ce que l’Ambassade peut faire et ses limites.
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
              <ShieldAlert className="text-secondary" size={44} />

              <h3 className="mt-5 text-2xl font-black text-primary">
                Assistance possible
              </h3>

              <ul className="mt-7 space-y-4">
                {embassyCan.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="shrink-0 text-secondary" />
                    <span className="text-sm text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-primary p-8 text-white shadow-xl">
              <HeartPulse size={44} />

              <h3 className="mt-5 text-2xl font-black">Limites importantes</h3>

              <ul className="mt-7 space-y-4">
                {embassyCannot.map((item) => (
                  <li key={item} className="flex gap-3">
                    <BadgeCheck className="shrink-0 text-white/80" />
                    <span className="text-sm text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PRIORITY SECTION */}
      <section className="bg-white px-5 py-28 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Sécurité & signalement
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight text-primary md:text-4xl">
              Votre sécurité est notre priorité.
            </h2>

            <p className="mt-6 md:text-base text-sm leading-8 text-slate-600">
              Dans les situations critiques, l’Ambassade peut vous orienter et
              vous accompagner dans les démarches essentielles après
              l’intervention des services compétents.
            </p>

            <a
              href={`tel:${phoneClean}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-black text-white">
              Contacter maintenant
              <Phone size={18} />
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=90"
              alt="Assistance consulaire"
              className="h-100 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-slate-200 max-w-7xl md:max-w-full mx-auto">
        <div className="relative overflow-hidden bg-primary py-32 text-center">
          <div className="absolute inset-0 opacity-10">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV_oyve5XViCLPUUvzGkXROeRan3UG5OYi_NL7CVO1Go1IkWwazM5MS_a7Q_dp14iEXQu_3jTRPZlKcWyy33Xl5_w8OXUMYeUkpqSTmiiyRa6gCjXJCFuyG9gBjw6qmgxdH3v-7edxP1JEqSeDm01sqSlaU6mkKLMC04Eo87x2JBQN5QPlI8ueN-o0WFpll9OxM2W5xT320-222JDPhML6OVwqIzBoz_lH2ah658s8M3TGcdJYVrdbDYAwdrVqo-RdFRw4Cpey908"
              alt=""
            />
          </div>

          <div className="absolute -bottom-52 left-1/2 h-130 w-300 -translate-x-1/2 rounded-[100%] bg-white/10" />

          <div className="relative z-10 mx-auto max-w-5xl px-5">
            <h2 className="text-4xl font-black leading-tight text-white md:text-6xl">
              Besoin d’une assistance immédiate ?
            </h2>

            <p className="mx-auto mt-7 max-w-xl md:text-base text-sm leading-8 text-white/75">
              Contactez l’Ambassade pour recevoir des informations, une
              orientation et un accompagnement adaptés à votre situation.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-black text-secondary transition hover:-translate-y-1">
                Appeler maintenant
                <Phone size={18} />
              </a>

              <a
                href={`mailto:${emergencyContact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/20">
                Signaler l’incident
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

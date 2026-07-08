import {
  ArrowUpRight,
  CalendarDays,
  FileBadge2,
  Handshake,
  HeartHandshake,
  IdCard,
  Mail,
  MapPin,
  PhoneCall,
  Plane,
  ShieldAlert,
  Stamp,
} from "lucide-react";
import { Link } from "react-router-dom";

const address =
  "Sierra Vertientes 840, Lomas de Chapultepec, Miguel Hidalgo, 11000 Ciudad de México, CDMX";

const encodedAddress = encodeURIComponent(address);

const mainActions = [
  {
    title: "Urgence consulaire",
    desc: "Perte de documents, situation sensible ou assistance prioritaire.",
    icon: ShieldAlert,
    href: "tel:+525555402316",
    type: "external",
    featured: true,
    label: "Appeler maintenant",
  },
  {
    title: "Prendre rendez-vous",
    desc: "Planifiez votre visite pour une démarche consulaire.",
    icon: CalendarDays,
    href: "/services/rendez-vous",
    type: "internal",
    label: "Réserver",
  },
  {
    title: "Écrire à l’Ambassade",
    desc: "Envoyez une demande officielle par courrier électronique.",
    icon: Mail,
    href: "mailto:sos@ambassade-haiti.mx?subject=Demande%20d'information",
    type: "external",
    label: "Envoyer un email",
  },
  {
    title: "Localisation",
    desc: "Ouvrir l’adresse de l’Ambassade sur la carte.",
    icon: MapPin,
    href: `https://www.openstreetmap.org/search?query=${encodedAddress}`,
    type: "external",
    label: "Ouvrir la carte",
  },
];

const services = [
  {
    title: "Passeport",
    desc: "Renouvellement, premier passeport et document de voyage.",
    icon: Plane,
    path: "/services/passeport",
  },
  {
    title: "Visa",
    desc: "Conditions d’entrée et informations pour voyageurs.",
    icon: IdCard,
    path: "/services/visa",
  },
  {
    title: "État civil",
    desc: "Naissance, mariage, décès et documents familiaux.",
    icon: FileBadge2,
    path: "/services/etat-civil",
  },
  {
    title: "Légalisation",
    desc: "Authentification de documents et actes officiels.",
    icon: Stamp,
    path: "/services/legalisation",
  },
  {
    title: "Coopération",
    desc: "Partenariats, institutions et relations bilatérales.",
    icon: Handshake,
    path: "/relations-haiti-mexique",
  },
  {
    title: "Communauté",
    desc: "Ressources pour étudiants, familles et associations.",
    icon: HeartHandshake,
    path: "/communaute",
  },
];

function ActionCard({ item }) {
  const Icon = item.icon;

  const className = `group rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
    item.featured
      ? "bg-secondary text-white shadow-2xl shadow-secondary/20"
      : "bg-white text-slate-900 ring-1 ring-slate-100"
  }`;

  const content = (
    <>
      <div
        className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
          item.featured
            ? "bg-white text-secondary"
            : "bg-primary/10 text-primary"
        }`}>
        <Icon size={25} />
      </div>

      <h3
        className={`text-lg font-black ${item.featured ? "text-white" : "text-primary"}`}>
        {item.title}
      </h3>

      <p
        className={`mt-4 text-[13px] leading-7 ${item.featured ? "text-white/75" : "text-slate-500"}`}>
        {item.desc}
      </p>

      <span
        className={`mt-7 inline-flex items-center gap-2 text-sm font-black ${item.featured ? "text-white" : "text-secondary"}`}>
        {item.label}
        <ArrowUpRight
          size={17}
          className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </span>
    </>
  );

  if (item.type === "internal") {
    return (
      <Link to={item.href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={item.href}
      target={item.href.startsWith("http") ? "_blank" : undefined}
      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={className}>
      {content}
    </a>
  );
}

export const ContactOrientationHubSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-flex rounded-full mb-5 bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Centre d’orientation
          </span>
          <div className="mb-12">
            <h2 className="text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Dites-nous ce dont vous avez besoin.
            </h2>
            <p className="max-w-2xl text-sm leading-8 text-slate-600">
              Accédez directement au bon service, au bon canal de contact ou à
              la bonne information sans perdre de temps.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {mainActions.map((item) => (
            <ActionCard key={item.title} item={item} />
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl bg-primary text-white">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="p-8 md:p-12">
              <p className="text-[9.5px] font-black uppercase tracking-[0.28em] text-white/50">
                Accès par démarche
              </p>

              <h3 className="mt-4 text-2xl font-black leading-tight md:text-5xl">
                Trouvez rapidement la page qui correspond à votre demande.
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/70">
                Chaque démarche dispose d’une page dédiée avec les informations,
                documents requis et étapes principales.
              </p>
            </div>

            <div className="grid gap-3 bg-white/10 p-6 md:grid-cols-2 md:p-8">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.title}
                    to={service.path}
                    className="group rounded-xl bg-white p-5 text-slate-900 transition hover:-translate-y-1 hover:shadow-2xl">
                    <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon size={21} />
                    </div>

                    <h4 className="font-black text-primary">{service.title}</h4>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {service.desc}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-black text-secondary">
                      Consulter
                      <ArrowUpRight
                        size={15}
                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* <div className="mt-8 rounded-[2.5rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-secondary">
                Coordonnées officielles
              </p>

              <h3 className="mt-3 text-2xl font-black text-primary">
                Ambassade de la République d’Haïti au Mexique
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
                {address}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+525555402316"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white">
                <PhoneCall size={17} />
                Appeler
              </a>

              <a
                href="mailto:sos@ambassade-haiti.mx?subject=Demande%20d'information"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-4 text-sm font-black text-primary">
                <Mail size={17} />
                Écrire
              </a>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

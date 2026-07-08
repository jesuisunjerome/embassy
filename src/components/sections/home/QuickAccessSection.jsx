import {
  AlertTriangle,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  FileBadge2,
  FileSignature,
  IdCard,
  Plane,
  ScrollText,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Passeports & titres de voyage",
    desc: "Renouvellement, premier passeport et documents de voyage d’urgence.",
    path: "/services/passeport",
    icon: Plane,
    featured: true,
    points: ["Suivi en ligne", "Documents sécurisés", "Assistance dédiée"],
  },
  {
    title: "Prise de rendez-vous",
    desc: "Planifiez votre visite consulaire et préparez vos démarches.",
    path: "/services/rendez-vous",
    icon: CalendarDays,
  },
  {
    title: "Visa",
    desc: "Informations pour voyages, affaires et missions officielles.",
    path: "/services/visa",
    icon: IdCard,
  },
  {
    title: "État civil",
    desc: "Naissance, mariage, décès et documents familiaux.",
    path: "/services/etat-civil",
    icon: FileBadge2,
  },
  {
    title: "Urgence consulaire",
    desc: "Assistance prioritaire pour les citoyens haïtiens en difficulté.",
    path: "/urgences",
    icon: AlertTriangle,
    urgent: true,
  },
  {
    title: "Légalisation & notariat",
    desc: "Authentification, certifications et actes officiels.",
    path: "/services/legalisation",
    icon: FileSignature,
  },
];

export const QuickAccessSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-20">
      <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_20%_10%,rgba(0,32,159,0.08),transparent_35%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-sm ring-1 ring-slate-100">
              Services consulaires
            </span>

            <h2 className="mt-6 max-w-2xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Vos démarches essentielles, au même endroit.
            </h2>
          </div>

          <div className="lg:pl-10">
            <p className="max-w-2xl text-sm leading-8 text-slate-600 md:text-base">
              Un accès clair aux services prioritaires de l’Ambassade :
              passeports, visas, état civil, légalisations, rendez-vous et
              assistance consulaire.
            </p>

            <Link
              to="/services"
              className="mt-7 inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
              Voir tous les services
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            if (service.featured) {
              return (
                <Link
                  key={service.title}
                  to={service.path}
                  className="group relative overflow-hidden rounded-2xl bg-primary p-7 text-white shadow-2xl shadow-primary/20 transition duration-500 hover:-translate-y-1 lg:col-span-2 lg:row-span-1">
                  <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10" />
                  <div className="absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-secondary/30 blur-2xl" />

                  <div className="relative">
                    <div className="mb-10 flex items-center justify-between">
                      <div className="flex size-16 items-center justify-center rounded-3xl bg-white text-primary">
                        <Icon size={30} />
                      </div>

                      <ArrowUpRight className="text-white/60 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                    </div>

                    <h3 className="max-w-md text-3xl font-black leading-tight">
                      {service.title}
                    </h3>

                    <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
                      {service.desc}
                    </p>

                    <div className="mt-10 grid gap-3 sm:grid-cols-3">
                      {service.points.map((point) => (
                        <div
                          key={point}
                          className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                          <CheckCircle2 size={18} className="mb-3" />
                          <p className="text-xs font-bold text-white/85">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={service.title}
                to={service.path}
                className={`group relative overflow-hidden rounded-2xl p-6 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  service.urgent
                    ? "bg-secondary text-white hover:shadow-secondary/20"
                    : "bg-white text-slate-900 hover:shadow-slate-900/10"
                }`}>
                <div
                  className={`mb-8 flex size-14 items-center justify-center rounded-3xl ${
                    service.urgent
                      ? "bg-white text-secondary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={26} />
                </div>

                <h3
                  className={`text-xl font-black leading-tight ${
                    service.urgent ? "text-white" : "text-primary"
                  }`}>
                  {service.title}
                </h3>

                <p
                  className={`mt-4 text-sm leading-7 ${
                    service.urgent ? "text-white/78" : "text-slate-500"
                  }`}>
                  {service.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-sm font-black">
                  <span>
                    {service.urgent ? "Obtenir de l’aide" : "Consulter"}
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </Link>
            );
          })}
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur">
            <div>
              <div className="flex size-12 bg-primary/10 text-primary shrink-0 items-center justify-center rounded-2xl">
                <ScrollText size={24} />
              </div>

              <div className="my-8">
                <p className="font-black text-primary">
                  Avant votre visite à l’Ambassade
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  Vérifiez les documents requis et préparez vos pièces avant
                  votre rendez-vous consulaire.
                </p>
              </div>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-black text-white transition hover:bg-primary/90 md:mt-0">
              Préparer ma démarche
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

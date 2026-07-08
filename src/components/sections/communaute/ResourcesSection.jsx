import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  Languages,
  Scale,
} from "lucide-react";
import { Link } from "react-router-dom";

const resources = [
  {
    title: "Démarches consulaires",
    desc: "Passeport, état civil, légalisation, rendez-vous et suivi de dossier.",
    icon: FileText,
    path: "/services",
  },
  {
    title: "Études & universités",
    desc: "Orientation académique, vie étudiante et intégration universitaire.",
    icon: GraduationCap,
    path: "/communaute",
  },
  {
    title: "Logement & installation",
    desc: "Conseils pratiques pour l’arrivée, l’installation et la vie quotidienne.",
    icon: Home,
    path: "/communaute",
  },
  {
    title: "Travail & opportunités",
    desc: "Ressources pour professionnels, entrepreneurs et talents haïtiens.",
    icon: BriefcaseBusiness,
    path: "/communaute",
  },
  {
    title: "Santé & assistance",
    desc: "Orientation en cas de situation prioritaire ou besoin d’accompagnement.",
    icon: HeartPulse,
    path: "/urgences",
  },
  {
    title: "Traduction & documents",
    desc: "Informations utiles pour documents, certificats et démarches officielles.",
    icon: Languages,
    path: "/services/legalisation",
  },
  {
    title: "Orientation juridique",
    desc: "Informations générales et canaux d’orientation en cas de besoin.",
    icon: Scale,
    path: "/contact",
  },
];

export const ResourcesSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Ressources utiles
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Un point d’accès rapide pour trouver la bonne orientation.
            </h2>
          </div>

          <p className="text-sm leading-8 text-slate-600">
            Retrouvez les principales ressources pour vos démarches, votre
            installation, vos études, votre vie professionnelle et vos besoins
            prioritaires au Mexique.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {resources.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`group rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  index === 0
                    ? "bg-primary text-white md:col-span-2"
                    : "bg-white"
                }`}>
                <div
                  className={`mb-7 flex size-14 items-center justify-center rounded-xl ${
                    index === 0
                      ? "bg-white text-primary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={25} />
                </div>

                <h3
                  className={`text-xl font-black ${
                    index === 0 ? "text-white" : "text-primary"
                  }`}>
                  {item.title}
                </h3>

                <p
                  className={`mt-4 text-sm leading-7 ${
                    index === 0 ? "text-white/75" : "text-slate-500"
                  }`}>
                  {item.desc}
                </p>

                <span
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-black ${
                    index === 0 ? "text-white" : "text-secondary"
                  }`}>
                  Accéder
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import {
  ArrowUpRight,
  Building2,
  FileBadge2,
  Handshake,
  Mail,
  Plane,
  ShieldAlert,
} from "lucide-react";
import { Link } from "react-router-dom";

const departments = [
  {
    title: "Section consulaire",
    desc: "Passeports, visas, état civil, légalisations et rendez-vous.",
    icon: Plane,
    email: "sos@ambassade-haiti.mx",
    featured: true,
  },
  {
    title: "Urgence consulaire",
    desc: "Assistance prioritaire en cas de perte de documents ou situation critique.",
    icon: ShieldAlert,
    email: "sos@ambassade-haiti.mx",
  },
  {
    title: "Coopération",
    desc: "Demandes institutionnelles, partenariats et relations bilatérales.",
    icon: Handshake,
    email: "contact@ambassade-haiti.mx",
  },
  {
    title: "Administration",
    desc: "Demandes générales, suivi administratif et orientation interne.",
    icon: Building2,
    email: "contact@ambassade-haiti.mx",
  },
  {
    title: "État civil",
    desc: "Naissance, mariage, décès et documents familiaux.",
    icon: FileBadge2,
    email: "sos@ambassade-haiti.mx",
  },
];

export const EmbassyDepartmentsSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-4xl">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Services de contact
          </span>

          <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Trouvez rapidement le bon interlocuteur.
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-600">
            Selon votre demande, contactez directement la section concernée afin
            d’obtenir une orientation plus précise.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {departments.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={`mailto:${item.email}?subject=${encodeURIComponent(
                  item.title,
                )}`}
                className={`group rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  item.featured
                    ? "bg-primary text-white md:col-span-2 lg:col-span-2"
                    : "bg-[#F7F8FB]"
                }`}>
                <div
                  className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
                    item.featured
                      ? "bg-white text-primary"
                      : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={25} />
                </div>

                <h3
                  className={`text-xl font-black ${
                    item.featured ? "text-white" : "text-primary"
                  }`}>
                  {item.title}
                </h3>

                <p
                  className={`mt-4 text-sm leading-7 ${
                    item.featured ? "text-white/75" : "text-slate-500"
                  }`}>
                  {item.desc}
                </p>

                <span
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-black ${
                    item.featured ? "text-white" : "text-secondary"
                  }`}>
                  <Mail size={16} />
                  Écrire
                  <ArrowUpRight
                    size={16}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-[#F7F8FB] p-8 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-black text-primary">
                Vous ne savez pas quelle section contacter ?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                Utilisez le formulaire général, nous orienterons votre demande.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white transition hover:bg-primary/90">
              Formulaire général
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

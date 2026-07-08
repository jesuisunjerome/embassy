import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  Plane,
} from "lucide-react";
import { Link } from "react-router-dom";

const visaTypes = [
  {
    title: "Visa touristique",
    desc: "Pour les voyages de courte durée, visites familiales ou déplacements personnels.",
    icon: Plane,
    featured: true,
  },
  {
    title: "Visa étudiant",
    desc: "Pour les personnes souhaitant poursuivre des études ou une formation.",
    icon: GraduationCap,
  },
  {
    title: "Visa affaires",
    desc: "Pour les déplacements professionnels, réunions ou missions institutionnelles.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Visa humanitaire",
    desc: "Pour les situations particulières nécessitant une orientation consulaire.",
    icon: HeartHandshake,
  },
];

export const VisaTypesSection = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
              Types de visa
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
              Identifiez le visa adapté à votre situation.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-slate-600">
            Les conditions peuvent varier selon la nationalité, le motif du
            voyage et la durée du séjour.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {visaTypes.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`rounded-[2rem] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  item.featured
                    ? "bg-primary text-white shadow-2xl shadow-primary/15"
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
                  className={`text-2xl font-black ${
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
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-[2.5rem] bg-[#F7F8FB] p-8 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-black text-primary">
                Vous n’êtes pas sûr du type de visa ?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                Contactez l’Ambassade pour recevoir une orientation adaptée.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
              Demander orientation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

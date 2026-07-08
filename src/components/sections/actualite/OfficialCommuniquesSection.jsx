import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const communiques = [
  {
    title: "Avis aux usagers des services consulaires",
    desc: "Informations relatives aux horaires, rendez-vous et documents requis.",
    date: "18 Juin 2026",
  },
  {
    title: "Note officielle à la communauté haïtienne",
    desc: "Message institutionnel concernant les démarches prioritaires.",
    date: "10 Juin 2026",
  },
  {
    title: "Communication administrative",
    desc: "Orientation générale pour les demandes en cours de traitement.",
    date: "03 Juin 2026",
  },
];

export const OfficialCommuniquesSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 mb-5 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <ShieldCheck size={15} />
            Communiqués officiels
          </span>
          <div className="mb-12">
            <h2 className="text-2xl font-black mb-3 leading-tight tracking-tight text-primary md:text-4xl">
              Annonces formelles de l’Ambassade.
            </h2>
            <p className="text-base leading-8 text-slate-600">
              Retrouvez les notes, avis et communications officielles publiées
              par la mission diplomatique.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {communiques.map((item, index) => (
            <article
              key={item.title}
              className={`rounded-[2rem] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                index === 0
                  ? "bg-primary text-white shadow-2xl shadow-primary/15"
                  : "bg-[#F7F8FB]"
              }`}>
              <div
                className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
                  index === 0
                    ? "bg-white text-primary"
                    : "bg-primary/10 text-primary"
                }`}>
                <FileText size={25} />
              </div>

              <p
                className={`text-xs font-black uppercase tracking-widest ${
                  index === 0 ? "text-white/55" : "text-secondary"
                }`}>
                {item.date}
              </p>

              <h3
                className={`mt-4 text-xl font-black leading-tight ${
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

              <Link
                to="/actualites"
                className={`mt-7 inline-flex items-center gap-2 text-sm font-black ${
                  index === 0 ? "text-white" : "text-secondary"
                }`}>
                Lire le communiqué
                <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

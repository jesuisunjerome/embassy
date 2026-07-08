import {
  ArrowRight,
  CarFront,
  Cross,
  FileWarning,
  ShieldAlert,
} from "lucide-react";
import { Link } from "react-router-dom";

const cards = [
  {
    title: "Passeport perdu ou volé",
    subtitle: "Document de voyage",
    desc: "Déclarez la perte ou le vol et obtenez une orientation consulaire rapide.",
    cta: "Déclarer la perte",
    path: "/urgences/perte-passeport",
    icon: FileWarning,
    color: "red",
    className: "border-b-red-600",
  },
  {
    title: "Arrestation ou détention",
    subtitle: "Assistance consulaire",
    desc: "Comprenez vos droits et les démarches à suivre avec les autorités locales.",
    cta: "Connaître mes droits",
    path: "/urgences/arrestation-detention",
    icon: ShieldAlert,
    color: "blue",
    className: "border-b-blue-700",
  },
  {
    title: "Urgence médicale",
    subtitle: "Santé & assistance",
    desc: "Recevez une orientation en cas d’hospitalisation ou situation médicale grave.",
    cta: "Obtenir de l’aide",
    path: "/urgences/urgence-medicale",
    icon: Cross,
    color: "green",
    className: "border-b-emerald-600",
  },
  {
    title: "Accident ou situation critique",
    subtitle: "Accident grave",
    desc: "Signalez un accident, une disparition, une agression ou un événement critique.",
    cta: "Signaler l’incident",
    path: "/urgences/accident",
    icon: CarFront,
    color: "orange",
    className: "border-b-orange-500",
  },
];

const styles = {
  red: {
    icon: "bg-red-50 text-red-700 ring-red-100",
    text: "text-red-700",
    glow: "bg-red-500/10",
    soft: "from-red-50",
  },
  blue: {
    icon: "bg-blue-50 text-blue-700 ring-blue-100",
    text: "text-blue-700",
    glow: "bg-blue-500/10",
    soft: "from-blue-50",
  },
  green: {
    icon: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    text: "text-emerald-700",
    glow: "bg-emerald-500/10",
    soft: "from-emerald-50",
  },
  orange: {
    icon: "bg-orange-50 text-orange-600 ring-orange-100",
    text: "text-orange-600",
    glow: "bg-orange-500/10",
    soft: "from-orange-50",
  },
};

export const EmergencyTypesSection = () => {
  return (
    <section className="relative -mt-8 overflow-hidden rounded-t-[2rem] bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(0,32,159,0.06),transparent_30%),radial-gradient(circle_at_90%_12%,rgba(210,16,52,0.06),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <div className="mx-auto mb-4 flex max-w-sm items-center justify-center gap-3 text-secondary">
            <span className="h-px flex-1 bg-secondary/30" />
            <p className="text-xs font-black uppercase tracking-[0.22em]">
              Choisissez votre situation
            </p>
            <span className="h-px flex-1 bg-secondary/30" />
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-primary md:text-5xl">
            Comment pouvons-nous vous aider ?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            Chaque situation nécessite une réponse différente. Sélectionnez le
            cas qui correspond à votre besoin.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            const s = styles[card.color];

            return (
              <Link
                key={card.path}
                to={card.path}
                className={`group relative flex min-h-[360px] flex-col overflow-hidden rounded-[2rem] border border-slate-100 border-b-4 ${card.className} bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl`}>
                <div
                  className={`absolute -right-12 top-8 size-40 rounded-full ${s.glow} blur-2xl`}
                />

                <div
                  className={`absolute inset-0 bg-gradient-to-br ${s.soft} via-transparent to-transparent opacity-70`}
                />

                <div className="absolute right-6 top-8 opacity-[0.04] transition group-hover:scale-110 group-hover:opacity-[0.08]">
                  <Icon size={130} />
                </div>

                <div
                  className={`relative flex size-18 items-center justify-center rounded-[1.6rem] ${s.icon} shadow-sm ring-1`}>
                  <Icon size={32} />
                </div>

                <div className="relative mt-9">
                  <p
                    className={`text-xs font-black uppercase tracking-[0.22em] ${s.text}`}>
                    {card.subtitle}
                  </p>

                  <h3 className="mt-4 text-2xl font-black leading-tight text-primary">
                    {card.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {card.desc}
                  </p>
                </div>

                <div
                  className={`relative mt-auto inline-flex items-center gap-2 pt-8 text-sm font-black ${s.text}`}>
                  {card.cta}
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

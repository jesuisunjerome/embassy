import { AlertTriangle, ArrowUpRight, Info, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

const alerts = [
  {
    level: "Priorité élevée",
    title: "Avis important aux usagers consulaires",
    desc: "Vérifiez vos documents avant toute démarche et respectez les horaires de rendez-vous.",
    icon: ShieldAlert,
    color: "secondary",
  },
  {
    level: "Information",
    title: "Mise à jour des procédures",
    desc: "Certaines démarches peuvent nécessiter des documents complémentaires.",
    icon: Info,
    color: "primary",
  },
  {
    level: "Prévention",
    title: "Assistance en situation urgente",
    desc: "En cas de perte de documents ou situation critique, contactez la section consulaire.",
    icon: AlertTriangle,
    color: "amber",
  },
];

export const ImportantAlertsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.07),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-xl mx-auto text-center">
          <span className="inline-flex mb-5 items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <ShieldAlert size={15} />
            Alertes & informations
          </span>

          <div className="mb-12">
            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Informations importantes à consulter.
            </h2>
            <p className="text-sm leading-8 text-slate-600">
              Les avis prioritaires permettent d’informer rapidement les
              citoyens sur les démarches, horaires, urgences ou changements
              administratifs.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {alerts.map((alert, index) => {
            const Icon = alert.icon;

            return (
              <article
                key={alert.title}
                className={`rounded-2xl p-7 transition duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  index === 0
                    ? "bg-secondary text-white shadow-2xl shadow-secondary/15"
                    : "bg-white"
                }`}>
                <div
                  className={`mb-7 flex size-14 items-center justify-center rounded-2xl ${
                    index === 0
                      ? "bg-white text-secondary"
                      : alert.color === "amber"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={25} />
                </div>

                <p
                  className={`text-[9.5px] font-black uppercase tracking-[0.22em] ${
                    index === 0 ? "text-white/55" : "text-secondary"
                  }`}>
                  {alert.level}
                </p>

                <h3
                  className={`mt-4 text-xl font-black leading-tight ${
                    index === 0 ? "text-white" : "text-primary"
                  }`}>
                  {alert.title}
                </h3>

                <p
                  className={`mt-4 text-[13px] leading-7 ${
                    index === 0 ? "text-white/75" : "text-slate-500"
                  }`}>
                  {alert.desc}
                </p>

                <Link
                  to="/services"
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-black ${
                    index === 0 ? "text-white" : "text-secondary"
                  }`}>
                  Voir les démarches
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

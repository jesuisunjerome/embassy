import {
  AlertTriangle,
  ArrowUpRight,
  FileWarning,
  HeartPulse,
  PhoneForwarded,
  ShieldAlert,
} from "lucide-react";
import { Link } from "react-router-dom";

const emergencyItems = [
  {
    title: "Perte de documents",
    desc: "Orientation en cas de perte de passeport, pièce d’identité ou documents importants.",
    icon: FileWarning,
    path: "/urgences/perte-passeport",
  },
  {
    title: "Urgence médicale",
    desc: "Canaux d’orientation en situation de santé prioritaire ou besoin d’assistance.",
    icon: HeartPulse,
    path: "/urgences/urgence-medicale",
  },
  {
    title: "Assistance consulaire",
    desc: "Contact avec la section consulaire pour situations sensibles ou urgentes.",
    icon: ShieldAlert,
    path: "/urgences",
  },
];

export const EmergencySupportSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-2xl bg-slate-950 text-white">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative p-8 md:p-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(210,16,52,0.40),transparent_32%)]" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                  <AlertTriangle size={15} />
                  Urgences communautaires
                </span>

                <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-4xl">
                  Une aide prioritaire quand la situation l’exige.
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-8 text-white/70 md:text-base">
                  En cas de situation critique, l’Ambassade oriente les citoyens
                  haïtiens vers les canaux appropriés d’assistance consulaire,
                  médicale ou administrative.
                </p>

                <a
                  href="tel:+525555402316"
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                  <PhoneForwarded size={18} />
                  Appeler l’urgence consulaire
                </a>
              </div>
            </div>

            <div className="grid gap-4 bg-white/10 p-6 md:p-8">
              {emergencyItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.title}
                    to={item.path}
                    className="group rounded-2xl bg-white p-6 text-slate-900 transition hover:-translate-y-1 hover:shadow-2xl">
                    <div className="flex items-start gap-4">
                      <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                        <Icon size={24} />
                      </div>

                      <div>
                        <h3 className="text-xl font-black text-primary">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-slate-500">
                          {item.desc}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-secondary">
                          Voir les informations
                          <ArrowUpRight
                            size={17}
                            className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

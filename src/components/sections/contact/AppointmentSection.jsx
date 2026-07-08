import {
  ArrowUpRight,
  CalendarCheck,
  Clock3,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    title: "Choisir le service",
    desc: "Passeport, visa, légalisation, état civil ou autre démarche.",
    icon: FileText,
  },
  {
    title: "Préparer les documents",
    desc: "Vérifiez les pièces nécessaires avant votre visite.",
    icon: ShieldCheck,
  },
  {
    title: "Réserver un créneau",
    desc: "Planifiez votre rendez-vous selon les disponibilités.",
    icon: CalendarCheck,
  },
];

export const AppointmentSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-2xl bg-primary text-white">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-8 md:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                <Clock3 size={15} />
                Rendez-vous consulaire
              </span>

              <h2 className="mt-6 text-2xl font-black leading-tight md:text-4xl">
                Préparez votre visite à l’Ambassade.
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/75 md:text-base">
                Pour limiter l’attente et faciliter le traitement de votre
                demande, préparez vos documents avant de vous présenter.
              </p>

              <Link
                to="/services/rendez-vous"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Prendre rendez-vous
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="grid gap-4 bg-white/10 p-6 md:p-8">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.title}
                    className="rounded-xl bg-white p-6 text-slate-900">
                    <div className="flex items-start gap-4">
                      <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon size={24} />
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-primary">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-xs leading-7 text-slate-500">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

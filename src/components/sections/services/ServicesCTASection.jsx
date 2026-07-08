import { ArrowUpRight, CalendarDays, FileSearch, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const ServicesCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid overflow-hidden rounded-[2.75rem] border border-white/10 bg-white/10 backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 md:p-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-white/70">
              <FileSearch size={15} />
              Suivi consulaire
            </span>

            <h2 className="mt-6 max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Votre démarche commence ici.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
              Préparez vos documents, prenez rendez-vous et contactez la section
              consulaire pour recevoir une orientation adaptée à votre
              situation.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/services/rendez-vous"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Prendre rendez-vous
                <CalendarDays size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
                Demander orientation
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 bg-white/5 p-6 md:p-8">
            {[
              {
                icon: CalendarDays,
                title: "Rendez-vous",
                desc: "Planifiez votre visite selon la démarche choisie.",
              },
              {
                icon: FileSearch,
                title: "Suivi",
                desc: "Conservez vos références pour suivre votre dossier.",
              },
              {
                icon: Mail,
                title: "Assistance",
                desc: "Contactez l’Ambassade pour toute orientation.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] bg-white/10 p-5">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-black text-white">{item.title}</h3>

                  <p className="mt-2 text-sm leading-7 text-white/65">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-white/10 px-8 py-6 text-center lg:col-span-2">
            <p className="text-xs font-black uppercase tracking-[0.35em] text-white/35">
              L’Union Fait La Force
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

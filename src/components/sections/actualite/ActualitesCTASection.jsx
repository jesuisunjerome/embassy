import { ArrowUpRight, Bell, CalendarDays, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const ActualitesCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(0,32,159,0.55),transparent_30%),radial-gradient(circle_at_88%_20%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 backdrop-blur-xl md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                <Bell size={15} />
                Information officielle
              </span>

              <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-4xl">
                Restez connecté à l’actualité de l’Ambassade.
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75">
                Consultez les communiqués, suivez les événements et contactez la
                mission pour toute information institutionnelle ou consulaire.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                  Contacter l’Ambassade
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
                  Services consulaires
                </Link>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                {
                  icon: Mail,
                  title: "Communiqués",
                  desc: "Annonces formelles et informations prioritaires.",
                },
                {
                  icon: CalendarDays,
                  title: "Événements",
                  desc: "Activités institutionnelles et communautaires.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/10 p-6 backdrop-blur">
                    <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
                      <Icon size={22} />
                    </div>

                    <h3 className="font-black text-white">{item.title}</h3>

                    <p className="mt-2 text-sm leading-7 text-white/70">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[9.5px] font-black uppercase tracking-widest text-white/40">
            L’Union Fait La Force
          </p>
        </div>
      </div>
    </section>
  );
};

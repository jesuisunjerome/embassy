import { ArrowUpRight, Compass, Mail, Plane } from "lucide-react";
import { Link } from "react-router-dom";

export const HaitiCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 backdrop-blur-xl md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                <Compass size={15} />
                Haïti vous attend
              </span>

              <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight md:text-4xl">
                Découvrez Haïti autrement.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
                Patrimoine, culture, tourisme et opportunités : explorez les
                multiples visages d’une nation caribéenne unique.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/haiti/tourisme"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                  Explorer le tourisme
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
                  Contacter l’Ambassade
                </Link>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                {
                  icon: Plane,
                  title: "Tourisme",
                  desc: "Destinations, patrimoine et paysages caribéens.",
                },
                {
                  icon: Mail,
                  title: "Informations",
                  desc: "Orientation institutionnelle et ressources officielles.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-[2rem] bg-white/10 p-6 backdrop-blur">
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

          <p className="mt-12 border-t border-white/10 pt-8 text-center text-xs font-black uppercase tracking-[0.35em] text-white/35">
            L’Union Fait La Force
          </p>
        </div>
      </div>
    </section>
  );
};

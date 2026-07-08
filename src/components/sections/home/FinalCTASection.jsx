import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    value: "95+",
    label: "Années de relations diplomatiques",
  },
  {
    value: "5",
    label: "Services consulaires prioritaires",
  },
  {
    value: "24/7",
    label: "Assistance d’urgence consulaire",
  },
];

export const FinalCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_25%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.30),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-[10px] font-black tracking-widest text-white">
                République d’Haïti
              </span>

              <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-white md:text-4xl">
                Au service des citoyens, de la coopération et de l’avenir.
              </h2>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-white/75">
                L’Ambassade de la République d’Haïti au Mexique accompagne la
                communauté haïtienne, facilite les démarches consulaires et
                renforce les liens institutionnels entre nos deux nations.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/ambassade"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
                  Découvrir l’Ambassade
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
                  Nous contacter
                </Link>
              </div>
            </div>

            <div className="grid gap-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2zl bg-white/10 p-6 backdrop-blur transition rounded-xl hover:bg-white/15">
                  <p className="text-3xl font-black tracking-tight text-white">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-center">
            <p className="text-[9.5px] font-black uppercase tracking-widest text-white/40">
              L’Union Fait La Force
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

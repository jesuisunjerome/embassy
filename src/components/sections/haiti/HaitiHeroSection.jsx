import { ArrowUpRight, Compass, Mountain, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=90";

export const HaitiHeroSection = () => {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Paysage d’Haïti"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/80 to-slate-950/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_30%,rgba(210,16,52,0.42),transparent_32%)]" />

      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto flex min-h-[82vh] max-w-7xl items-center px-5 py-24 md:px-8">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white shadow-2xl shadow-secondary/20">
            <Sparkles size={15} />
            Découvrir Haïti
          </span>

          <h1 className="mt-8 max-w-5xl text-3xl font-black leading-[1.02] tracking-tight text-white md:text-5xl">
            Haïti, la Perle{" "}
            <span className="text-tertiary-fixed-dim">des Caraïbes.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            Terre d’histoire, de culture, de résilience et d’opportunités, Haïti
            invite à découvrir un patrimoine unique, des paysages remarquables
            et une identité profondément vivante.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/haiti/heritage-page"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
              Histoire & patrimoine
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/haiti/tourisme"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Explorer le tourisme
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden max-w-xs border-l border-white/25 pl-5 text-sm leading-relaxed text-white/70 lg:block">
        <div className="mb-3 flex items-center gap-2 text-white">
          <Mountain size={18} />
          <span className="font-black">Patrimoine vivant</span>
        </div>
        <p>
          Des montagnes du Nord aux côtes caribéennes, Haïti porte une mémoire
          exceptionnelle et une énergie créative unique.
        </p>
      </div>

      <div className="absolute bottom-8 left-8 hidden items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur lg:flex">
        <Compass size={18} />
        Culture · Nature · Histoire · Opportunités
      </div>
    </section>
  );
};

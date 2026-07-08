import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Embajada_de_Hait%C3%AD_en_la_Ciudad_de_M%C3%A9xico.jpg";

export const HeroSection = () => {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Relations diplomatiques entre Haïti et le Mexique"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/85 to-primary/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-linear(circle_at_75%_35%,rgba(210,16,52,0.45),transparent_32%)]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/85 via-transparent to-slate-950/20" />

      <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto flex min-h-[82vh] max-w-7xl items-center px-5 py-20">
        <div className="max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            {/* <span className="h-px w-14 bg-white/50" /> */}
            <span className="text-[10px]  bg-secondary px-4 py-2 rounded-full font-black  tracking-widest text-white">
              Haïti × Mexique
            </span>
          </div>

          <h1 className="max-w-xl text-3xl font-black leading-[1.1] tracking-wider text-white md:text-4xl lg:text-5xl">
            Représentant de la{" "}
            <span className="text-tertiary-fixed-dim">République d'Haïti</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
            Représentation officielle au service des citoyens haïtiens, du
            dialogue diplomatique et du renforcement des liens historiques,
            culturels et économiques entre Haïti et le Mexique.
          </p>

          <div className="mt-10 mb-15 flex gap-3">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-md md:rounded-full bg-white p-4 md:px-7 md:py-4 text-xs md:text-sm font-black text-primary shadow-2xl transition hover:-translate-y-0.5 hover:bg-slate-100">
              Services consulaires
              <ArrowRight size={18} className="hidden md:block" />
            </Link>

            <Link
              to="/services/rendez-vous"
              className="inline-flex items-center justify-center gap-2 border border-white/30 rounded-md md:rounded-full bg-white/10 p-4 md:px-7 md:py-4 text-xs md:text-sm font-black text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-secondary/90">
              <CalendarDays size={18} className="hidden md:block" />
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 max-w-xs border-l border-white/25 pl-5 text-xs md:text-sm leading-relaxed text-white/70">
        <p className="font-semibold text-white">L’Union Fait La Force</p>
        <p className="mt-1">
          Un portail institutionnel dédié à la communauté, à la coopération et à
          la culture.
        </p>
      </div>
    </section>
  );
};

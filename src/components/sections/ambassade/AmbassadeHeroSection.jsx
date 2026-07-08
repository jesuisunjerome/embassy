import { ArrowRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Embajada_de_Hait%C3%AD_en_la_Ciudad_de_M%C3%A9xico.jpg";

export const AmbassadeHeroSection = () => {
  return (
    <section className="relative isolate min-h-[75vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Ambassade d'Haïti au Mexique"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/90 to-primary/40" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/80 via-transparent to-slate-950/20" />

      <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto flex min-h-[75vh] max-w-7xl items-center px-5 py-24 md:px-8">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[10px] font-black tracking-widest text-white">
            <Building2 size={14} />
            Institution officielle
          </span>

          <h1 className="mt-8 text-2xl max-w-2xl font-black leading-tight tracking-tight text-white md:text-5xl">
            L’Ambassade de la République{" "}
            <span className="text-tertiary-fixed-dim">d’Haïti au Mexique</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            Représentation diplomatique officielle chargée de renforcer les
            relations entre Haïti et le Mexique, d’accompagner les citoyens
            haïtiens et de promouvoir la coopération bilatérale.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
              Contacter l’Ambassade
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Services consulaires
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

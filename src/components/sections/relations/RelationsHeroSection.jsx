import { ArrowUpRight, Handshake, Landmark } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1800&q=90";

export const RelationsHeroSection = () => {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Relations diplomatiques entre Haïti et le Mexique"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_25%,rgba(210,16,52,0.45),transparent_32%)]" />

      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto flex min-h-[78vh] max-w-7xl items-center px-5 py-24 md:px-8">
        <div className="max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Handshake size={15} />
            Haïti × Mexique
          </span>

          <h1 className="mt-8 max-w-3xl text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
            Une relation diplomatique fondée sur{" "}
            <span className="text-tertiary-fixed-dim">
              l’histoire, l’amitié et la coopération.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/78 md:text-base">
            Depuis l’établissement des relations officielles, Haïti et le
            Mexique entretiennent un dialogue marqué par le respect mutuel, la
            solidarité régionale, la culture et les opportunités de
            collaboration.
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
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Contacter la mission
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden max-w-xs border-l border-white/25 pl-5 text-sm leading-relaxed text-white/70 lg:block">
        <div className="mb-3 flex items-center gap-2 text-white">
          <Landmark size={18} />
          <span className="font-black">Dialogue bilatéral</span>
        </div>
        <p>
          Une passerelle entre les Caraïbes et l’Amérique latine, au service des
          peuples, de la coopération et de la mémoire partagée.
        </p>
      </div>
    </section>
  );
};

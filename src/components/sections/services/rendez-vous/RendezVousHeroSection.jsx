import { ArrowRight, CalendarDays, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=90";

export const RendezVousHeroSection = () => {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Prendre rendez-vous avec l’Ambassade"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/25" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_34%,rgba(210,16,52,0.45),transparent_32%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1fr_430px]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <CalendarDays size={15} />
            Rendez-vous consulaire
          </span>

          <h1 className="mt-8 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-5xl">
            Planifiez votre visite à l’Ambassade.
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-lg">
            Choisissez le service concerné, préparez vos documents et consultez
            les informations utiles avant votre déplacement.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#prendre-rendez-vous"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
              Commencer
              <ArrowRight size={18} />
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Demander orientation
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-[2.7rem] bg-white/10 blur-xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white p-7 text-slate-900 shadow-2xl">
            <p className="text-[9.5px] font-black uppercase tracking-[0.22em] text-secondary">
              Avant votre visite
            </p>

            <h2 className="mt-4 text-2xl font-black leading-tight text-primary">
              Préparez votre dossier avant de vous présenter.
            </h2>

            <div className="mt-7 space-y-2">
              {[
                "Choisir le service consulaire",
                "Vérifier les documents requis",
                "Confirmer les informations de contact",
                "Arriver avec originaux et copies",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <CheckCircle2 size={19} className="shrink-0 text-primary" />

                  <p className="md:text-sm text-[13px] font-bold text-slate-600">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

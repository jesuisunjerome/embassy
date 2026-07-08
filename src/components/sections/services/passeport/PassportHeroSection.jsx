import {
  ArrowUpRight,
  CalendarDays,
  FileCheck2,
  Plane,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=90";

export const PassportHeroSection = () => {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Service de passeport"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/90 to-primary/25" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_34%,rgba(210,16,52,0.45),transparent_32%)]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-transparent to-slate-950/20" />
      <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto grid min-h-[82vh] max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1fr_430px]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Plane size={15} />
            Service passeport
          </span>

          <h1 className="mt-8 max-w-5xl text-3xl font-black leading-[1.05] tracking-tight text-white md:text-5xl">
            Passeports & documents{" "}
            <span className="text-tertiary-fixed-dim">de voyage.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            Retrouvez les informations essentielles pour préparer une demande,
            un renouvellement ou une orientation liée aux documents de voyage.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/services/rendez-vous"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
              Prendre rendez-vous
              <CalendarDays size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Demander orientation
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-2xl bg-white/10 blur-xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl">
            <p className="text-[9.5px] font-black uppercase tracking-[0.22em] text-secondary">
              Avant de commencer
            </p>

            <h2 className="mt-4 text-xl font-black leading-tight text-primary">
              Préparez votre dossier avec soin.
            </h2>

            <div className="mt-7 space-y-1">
              {[
                "Vérifier votre identité",
                "Préparer les documents requis",
                "Respecter les formats demandés",
                "Prendre rendez-vous si nécessaire",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <FileCheck2 size={15} />
                  </div>

                  <p className="text-[13px] font-bold text-slate-600">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-secondary/10 p-3">
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 shrink-0 text-secondary" />
                <p className="text-[13px] leading-7 text-slate-600">
                  Les informations peuvent varier selon votre situation.
                  Vérifiez toujours les indications officielles avant votre
                  visite.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

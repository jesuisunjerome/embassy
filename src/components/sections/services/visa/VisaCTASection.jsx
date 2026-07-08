import { ArrowRight, CalendarDays, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const VisaCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-24 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.4),transparent_35%)]" />

      <div className="relative mx-auto max-w-6xl text-center">
        <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/70">
          Service consulaire
        </span>

        <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
          Prêt à préparer votre demande de visa ?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/75">
          Notre équipe est disponible pour vous orienter concernant les
          procédures, les documents requis et les conditions applicables à votre
          situation.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/services/rendez-vous"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
            Prendre rendez-vous
            <CalendarDays size={18} />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
            Nous contacter
            <Mail size={18} />
          </Link>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-3xl font-black">Orientation</h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Assistance pour identifier la procédure adaptée.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-3xl font-black">Information</h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Conditions, documents et étapes expliqués clairement.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-3xl font-black">Accompagnement</h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Un soutien dédié aux voyageurs et à la communauté haïtienne.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

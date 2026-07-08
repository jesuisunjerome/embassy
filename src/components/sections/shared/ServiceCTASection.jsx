import { ArrowRight, CalendarDays, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const ServiceCTASection = ({ service }) => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.4),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Service consulaire
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
            Prêt à commencer votre démarche ?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/75">
            Notre équipe consulaire est disponible pour vous orienter, répondre
            à vos questions et vous accompagner dans la préparation de votre
            dossier.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to={`${service.appointmentPath}?service=${service.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
              Prendre rendez-vous
              <CalendarDays size={18} />
            </Link>

            <Link
              to={service.contactPath}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
              Nous contacter
              <Mail size={18} />
            </Link>
          </div>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-3xl font-black">Orientation</h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Assistance pour identifier la procédure adaptée à votre situation.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-3xl font-black">Information</h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Conditions, documents et étapes expliqués de manière claire.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-3xl font-black">Accompagnement</h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Un soutien dédié aux citoyens haïtiens et aux voyageurs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

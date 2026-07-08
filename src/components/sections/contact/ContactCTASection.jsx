import { ArrowRight, CalendarDays, Mail, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const ContactCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(210,16,52,0.35),transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 md:p-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <ShieldCheck size={15} />
              Assistance officielle
            </span>

            <h2 className="mt-6 max-w-4xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Nous sommes là pour vous orienter.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75">
              Que votre demande concerne un service consulaire, une urgence, une
              collaboration institutionnelle ou une information générale,
              l’Ambassade vous accompagne vers le bon interlocuteur.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/services/rendez-vous"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Prendre rendez-vous
                <CalendarDays size={18} />
              </Link>

              <a
                href="mailto:sos@ambassade-haiti.mx?subject=Demande%20d'information"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black text-white transition hover:bg-white/20">
                Écrire à l’Ambassade
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="grid gap-4 bg-white/5 p-6 md:p-8">
            {[
              {
                title: "Démarches consulaires",
                desc: "Passeport, visa, état civil, légalisation et suivi.",
              },
              {
                title: "Urgences",
                desc: "Orientation prioritaire en situation sensible.",
              },
              {
                title: "Coopération",
                desc: "Relations institutionnelles, culturelles et communautaires.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white/10 p-5">
                <h3 className="font-black text-white">{item.title}</h3>

                <p className="mt-2 text-sm leading-7 text-white/65">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 px-8 py-6 text-center lg:col-span-2">
            <p className="text-[9.5px] font-black uppercase tracking-widest text-white/40">
              L’Union Fait La Force
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

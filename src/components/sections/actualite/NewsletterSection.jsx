import { ArrowUpRight, Mail, Send } from "lucide-react";

export const NewsletterSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-white md:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.14),transparent_28%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.35),transparent_32%)]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
                <Mail size={15} />
                Newsletter officielle
              </span>

              <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-4xl">
                Restez informé des annonces importantes.
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/75">
                Recevez les communiqués, informations consulaires et activités
                institutionnelles de l’Ambassade.
              </p>
            </div>

            <form className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <div className="flex flex-col gap-3 md:flex-row">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="h-14 flex-1 rounded-2xl border border-white/10 bg-white/10 px-5 text-sm font-bold text-white outline-none placeholder:text-white/40 focus:border-white/40"
                />

                <button
                  type="submit"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-black text-primary transition hover:bg-slate-100">
                  S’abonner
                  <Send size={17} />
                </button>
              </div>

              <p className="mt-4 text-xs leading-6 text-white/50">
                Vous pourrez vous désabonner à tout moment. Les informations
                sont utilisées uniquement pour la communication
                institutionnelle.
              </p>
            </form>
          </div>

          <div className="relative mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-8">
            {["Communiqués", "Événements", "Services consulaires"].map(
              (item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black text-white/75">
                  {item}
                  <ArrowUpRight size={13} />
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

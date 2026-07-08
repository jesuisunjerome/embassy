import { Clock3, Mail, MapPin, PhoneCall, Send } from "lucide-react";

export const ContactFormSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Formulaire de contact
          </span>

          <h2 className="mt-6 text-2xl font-black text-primary md:text-4xl">
            Envoyez-nous votre demande.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-600">
            Notre équipe examinera votre demande et vous orientera vers le
            service compétent.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl bg-[#F7F8FB] shadow-sm lg:grid-cols-[1fr_380px]">
          <div className="p-8 md:p-12">
            <form className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Nom complet"
                  className="h-14 rounded-2xl border border-slate-200 px-5 outline-none transition focus:border-primary"
                />

                <input
                  type="email"
                  placeholder="Adresse email"
                  className="h-14 rounded-2xl border border-slate-200 px-5 outline-none transition focus:border-primary"
                />
              </div>

              <input
                type="text"
                placeholder="Sujet"
                className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition focus:border-primary"
              />

              <select className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition focus:border-primary">
                <option>Choisissez un service</option>
                <option>Consulat</option>
                <option>Passeport</option>
                <option>Visa</option>
                <option>État civil</option>
                <option>Urgence</option>
              </select>

              <textarea
                rows={7}
                placeholder="Décrivez votre demande..."
                className="w-full rounded-2xl border border-slate-200 p-5 outline-none transition focus:border-primary"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white transition hover:bg-primary/90">
                Envoyer la demande
                <Send size={16} />
              </button>
            </form>
          </div>

          <div className="bg-primary p-8 text-white md:p-10">
            <h3 className="text-3xl font-black">
              Besoin d’assistance rapide ?
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Pour les situations urgentes ou les demandes prioritaires,
              utilisez directement les coordonnées officielles.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <PhoneCall className="shrink-0 text-secondary" />
                <div>
                  <p className="font-black">Téléphone</p>
                  <p className="text-white/70">+52 55 5540 2316</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="shrink-0 text-secondary" />
                <div>
                  <p className="font-black">Email</p>
                  <p className="text-white/70">sos@ambassade-haiti.mx</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="shrink-0 text-secondary" />
                <div>
                  <p className="font-black">Adresse</p>
                  <p className="text-white/70">
                    Sierra Vertientes 840, Lomas de Chapultepec, CDMX
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock3 className="shrink-0 text-secondary" />
                <div>
                  <p className="font-black">Horaires</p>
                  <p className="text-white/70">Lun - Ven · 09:00 - 17:00</p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-[2rem] bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-white/50">
                Temps de réponse
              </p>

              <p className="mt-3 text-4xl font-black">&lt; 24h</p>

              <p className="mt-2 text-sm text-white/70">
                Pour les demandes générales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

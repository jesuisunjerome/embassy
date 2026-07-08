import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";

const heroImage =
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Embajada_de_Hait%C3%AD_en_la_Ciudad_de_M%C3%A9xico.jpg";

const address =
  "Sierra Vertientes 840, Lomas de Chapultepec, Miguel Hidalgo, 11000 Ciudad de México, CDMX";

const encodedAddress = encodeURIComponent(address);

export const ContactHeroSection = () => {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="Ambassade d’Haïti au Mexique"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/88 to-primary/25" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_34%,rgba(210,16,52,0.45),transparent_32%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="mx-auto grid min-h-[82vh] max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1fr_430px]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <Mail size={15} />
            Contact officiel
          </span>

          <h1 className="mt-8 max-w-5xl text-3xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-5xl">
            Contacter l’Ambassade{" "}
            <span className="text-tertiary-fixed-dim">d’Haïti au Mexique.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            Pour vos démarches consulaires, demandes d’information, situations
            prioritaires ou collaborations institutionnelles, notre mission vous
            oriente vers le bon canal.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/services/rendez-vous"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:-translate-y-0.5 hover:bg-slate-100">
              Prendre rendez-vous
              <CalendarDays size={18} />
            </Link>

            <a
              href="tel:+525555402316"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:bg-secondary/90">
              <PhoneCall size={18} />
              Urgence consulaire
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-2xl bg-white/10 blur-xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white p-5 text-slate-900 shadow-2xl">
            <p className="text-[9.5px] font-black uppercase tracking-widest text-secondary">
              Coordonnées principales
            </p>

            <h2 className="mt-4 text-2xl font-black leading-tight text-primary">
              Ambassade de la République d’Haïti
            </h2>

            <div className="mt-3 space-y-2">
              <a
                href={`https://www.openstreetmap.org/search?query=${encodedAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-2 rounded-2xl bg-slate-50 p-4 transition hover:bg-primary hover:text-white">
                <MapPin
                  className="mt-1 shrink-0 text-secondary group-hover:text-white"
                  size={20}
                />
                <p className="text-xs leading-5 text-slate-500 group-hover:text-white/75">
                  {address}
                </p>
              </a>

              <a
                href="tel:+525555402316"
                className="group flex items-center gap-2 rounded-2xl bg-slate-50 p-4 transition hover:bg-primary hover:text-white">
                <PhoneCall
                  className="mt-1 shrink-0 text-secondary group-hover:text-white"
                  size={20}
                />
                <p className="text-xs font-bold text-slate-600 group-hover:text-white">
                  +52 55 5540 2316
                </p>
              </a>

              <a
                href="mailto:sos@ambassade-haiti.mx?subject=Demande%20d'information&body=Bonjour,%0A%0AJe%20souhaite%20obtenir%20des%20informations%20concernant..."
                className="group flex items-center gap-2 rounded-2xl bg-slate-50 p-4 transition hover:bg-primary hover:text-white">
                <Mail
                  className="mt-1 shrink-0 text-secondary group-hover:text-white"
                  size={20}
                />
                <p className="text-xs font-bold text-slate-600 group-hover:text-white">
                  sos@ambassade-haiti.mx
                </p>
              </a>
            </div>

            <a
              href={`https://www.openstreetmap.org/search?query=${encodedAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-black text-secondary">
              Ouvrir la localisation
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

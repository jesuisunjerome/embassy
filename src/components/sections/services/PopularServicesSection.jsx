import {
  ArrowUpRight,
  CalendarDays,
  FileBadge2,
  Plane,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import { Link } from "react-router-dom";

const popularServices = [
  {
    title: "Passeport",
    desc: "Renouvellement, premier passeport et documents de voyage.",
    path: "/services/passeport",
    icon: Plane,
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=90",
    featured: true,
  },
  {
    title: "Rendez-vous",
    desc: "Planifiez votre visite consulaire.",
    path: "/services/rendez-vous",
    icon: CalendarDays,
  },
  {
    title: "État civil",
    desc: "Naissance, mariage, décès et actes familiaux.",
    path: "/services/etat-civil",
    icon: FileBadge2,
  },
  {
    title: "Légalisation",
    desc: "Authentification de documents officiels.",
    path: "/services/legalisation",
    icon: Stamp,
  },
];

export const PopularServicesSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-4xl">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
            Services les plus demandés
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
            Accédez plus vite aux démarches essentielles.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Link
            to={popularServices[0].path}
            className="group relative min-h-[560px] overflow-hidden rounded-[2.5rem] bg-primary">
            <img
              src={popularServices[0].image}
              alt={popularServices[0].title}
              className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-primary/55 to-transparent" />

            <div className="absolute bottom-0 p-8 text-white">
              <div className="mb-6 flex size-16 items-center justify-center rounded-3xl bg-white text-primary">
                <Plane size={28} />
              </div>

              <h3 className="text-4xl font-black">
                {popularServices[0].title}
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-8 text-white/75">
                {popularServices[0].desc}
              </p>

              <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-primary">
                Commencer
                <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>

          <div className="grid gap-5">
            {popularServices.slice(1).map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  to={service.path}
                  className="group rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-2xl">
                  <div className="flex items-start gap-5">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon size={25} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-primary">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {service.desc}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-secondary">
                        Voir la démarche
                        <ArrowUpRight
                          size={17}
                          className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}

            <div className="rounded-[2rem] bg-primary p-7 text-white">
              <ShieldCheck size={34} className="text-white/70" />

              <h3 className="mt-5 text-2xl font-black">
                Besoin d’orientation ?
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/70">
                Consultez le centre de contact pour trouver le bon canal selon
                votre demande.
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-primary">
                Être orienté
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

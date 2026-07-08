import { ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

const featuredEvent = {
  title: "Rencontre avec la communauté haïtienne",
  date: "28 Juin 2026",
  location: "Ciudad de México",
  attendees: "150+ participants",
  image:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=90",
};

const events = [
  {
    title: "Journée culturelle haïtienne",
    date: "12 Juillet 2026",
    city: "Puebla",
  },
  {
    title: "Conférence académique",
    date: "18 Juillet 2026",
    city: "Monterrey",
  },
  {
    title: "Forum économique",
    date: "24 Juillet 2026",
    city: "Guadalajara",
  },
  {
    title: "Réunion communautaire",
    date: "30 Juillet 2026",
    city: "CDMX",
  },
];

export const EventsSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <CalendarDays size={15} />
            Agenda institutionnel
          </span>

          <h2 className="text-2xl font-black tracking-tight text-primary md:text-4xl">
            Événements & activités.
          </h2>
        </div>

        <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[420px] overflow-hidden">
              <img
                src={featuredEvent.image}
                alt={featuredEvent.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-8 md:p-12">
              <p className="text-[9.5px] font-black uppercase tracking-widest text-secondary">
                Prochain événement
              </p>

              <h3 className="mt-5 text-3xl font-black leading-tight text-primary">
                {featuredEvent.title}
              </h3>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-center gap-3 text-slate-500">
                  <CalendarDays size={18} />
                  {featuredEvent.date}
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                  <MapPin size={18} />
                  {featuredEvent.location}
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                  <Users size={18} />
                  {featuredEvent.attendees}
                </div>
              </div>

              <Link
                to="/actualites"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white">
                Voir l’événement
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <article
              key={event.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
              <CalendarDays size={22} className="mb-5 text-secondary" />

              <p className="text-[9.5px] font-black uppercase tracking-widest text-slate-400">
                {event.date}
              </p>

              <h3 className="mt-3 text-[16px] font-black text-primary">
                {event.title}
              </h3>

              <p className="mt-3 text-sm text-slate-500">{event.city}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

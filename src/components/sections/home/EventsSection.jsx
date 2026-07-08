import { ArrowUpRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const events = [
  {
    day: "12",
    month: "NOV",
    title: "Rencontre culturelle haïtienne",
    location: "Ciudad de México",
    time: "18:00",
    tag: "Culture",
  },
  {
    day: "25",
    month: "NOV",
    title: "Journée d’information consulaire",
    location: "Ambassade d’Haïti",
    time: "10:00",
    tag: "Consulat",
  },
  {
    day: "08",
    month: "DÉC",
    title: "Forum Haïti–Mexique",
    location: "Mexico",
    time: "09:30",
    tag: "Coopération",
  },
];

export const EventsSection = () => {
  return (
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] bg-secondary px-4 py-2 rounded-full font-black tracking-widest text-white">
              Événements
            </span>

            <h2 className="mt-4 max-w-3xl text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Rendez-vous institutionnels et culturels.
            </h2>
          </div>

          <Link
            to="/evenements"
            className="inline-flex items-center gap-2 text-sm font-black text-primary transition hover:text-secondary">
            Voir le calendrier
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.title}
              className="group rounded-2xl border border-slate-100 bg-[#F7F8FB] p-6 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-slate-900/10">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div className="rounded-2xl bg-primary px-5 py-4 text-center text-white">
                  <p className="text-2xl font-black leading-none">
                    {event.day}
                  </p>
                  <p className="mt-1 text-[10px] font-black tracking-widest text-white/70">
                    {event.month}
                  </p>
                </div>

                <span className="rounded-full bg-secondary/10 px-4 py-2 text-xs font-black text-secondary">
                  {event.tag}
                </span>
              </div>

              <h3 className="text-xl font-bold leading-tight text-primary">
                {event.title}
              </h3>

              <div className="mt-6 space-y-3 text-xs text-slate-500">
                <p className="flex items-center gap-2">
                  <MapPin size={16} className="text-secondary" />
                  {event.location}
                </p>

                <p className="flex items-center gap-2">
                  <Clock size={16} className="text-secondary" />
                  {event.time}
                </p>
              </div>

              <Link
                to="/evenements"
                className="mt-8 inline-flex items-center gap-2 text-sm font-black text-secondary">
                Détails
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

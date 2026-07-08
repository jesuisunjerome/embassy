import {
  CalendarDays,
  Mail,
  MapPin,
  PhoneCall,
  ArrowUpRight,
} from "lucide-react";

const address =
  "Sierra Vertientes 840, Lomas de Chapultepec, Miguel Hidalgo, 11000 Ciudad de México, CDMX";

const encodedAddress = encodeURIComponent(address);

const actions = [
  {
    title: "Téléphone",
    value: "+52 55 5540 2316",
    icon: PhoneCall,
    href: "tel:+525555402316",
  },
  {
    title: "Email",
    value: "sos@ambassade-haiti.mx",
    icon: Mail,
    href: "mailto:sos@ambassade-haiti.mx",
  },
  {
    title: "Adresse",
    value: "Voir la localisation",
    icon: MapPin,
    href: `https://www.openstreetmap.org/search?query=${encodedAddress}`,
    external: true,
  },
  {
    title: "Rendez-vous",
    value: "Prendre rendez-vous",
    icon: CalendarDays,
    href: "/services/rendez-vous",
    internal: true,
  },
];

export const QuickContactSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            Contact rapide
          </span>

          <h2 className="mt-6 text-2xl font-black text-primary md:text-4xl">
            Choisissez le moyen le plus rapide.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {actions.map((item) => {
            const Icon = item.icon;

            const content = (
              <>
                <div className="mb-7 flex size-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <Icon size={28} />
                </div>

                <p className="text-[9.5px] font-black uppercase tracking-widest text-slate-400">
                  {item.title}
                </p>

                <h3 className="mt-3 text-lg font-black text-primary">
                  {item.value}
                </h3>

                <div className="mt-6 flex items-center gap-2 text-sm font-black text-secondary">
                  Accéder
                  <ArrowUpRight size={16} />
                </div>
              </>
            );

            if (item.internal) {
              return (
                <a
                  key={item.title}
                  href={item.href}
                  className="group rounded-[2rem] bg-[#F7F8FB] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                  {content}
                </a>
              );
            }

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group rounded-[2rem] bg-[#F7F8FB] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

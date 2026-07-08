import {
  BriefcaseBusiness,
  Building2,
  Handshake,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";

const people = {
  ambassador: {
    name: "AMBROISE Gasmaelo",
    role: "Ambassadeur Extraordinaire et Plénipotentiaire",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=90",
  },
  minister: {
    name: "EMMANUEL David Bien-Aimé",
    role: "Ministre Conseiller",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=90",
  },
};

const representatives = [
  {
    name: "SÉNATUS Jean Dor Bernard",
    role: "Premier Secrétaire",
    area: "Affaires politiques",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=90",
    icon: Handshake,
  },
  {
    name: "EXY Ralph Pierre Rhode",
    role: "Chef de la Section Consulaire",
    area: "Passeports • Visas • État civil",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=90",
    icon: Building2,
  },
  {
    name: "APPOLON Orlando",
    role: "Attaché Culturel",
    area: "Culture • Communauté",
    image:
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=90",
    icon: Users,
  },
  {
    name: "APOLLON FLORES Lordan Ryan",
    role: "Attaché Administratif",
    area: "Administration • Documentation",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=90",
    icon: BriefcaseBusiness,
  },
];

function MiniPersonCard({ person, compact = false }) {
  return (
    <article className="group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className={`shrink-0 overflow-hidden rounded-full ${
          compact ? "size-20" : "size-24"
        }`}>
        <img
          src={person.image}
          alt={person.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0">
        <p className="text-[9.5px] font-black uppercase tracking-[0.18em] text-secondary">
          {person.role}
        </p>
        <h3 className="mt-1 truncate text-[16px] font-black text-primary">
          {person.name}
        </h3>
        {person.area && (
          <p className="mt-1 text-xs font-semibold text-slate-500">
            {person.area}
          </p>
        )}
      </div>
    </article>
  );
}

function RepresentativeCard({ person }) {
  const Icon = person.icon;

  return (
    <article className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start gap-4">
        <div className="size-20 shrink-0 overflow-hidden rounded-full">
          <img
            src={person.image}
            alt={person.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon size={18} />
          </div>

          <p className="text-[9.5px] font-black uppercase tracking-[0.16em] text-secondary">
            {person.role}
          </p>

          <h3 className="mt-1 text-sm font-black text-primary">
            {person.name}
          </h3>

          <p className="mt-1 text-xs font-semibold text-slate-500">
            {person.area}
          </p>
        </div>
      </div>
    </article>
  );
}

export const OrgChartSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <ShieldCheck size={15} />
              Organigramme
            </span>

            <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Représentants de la mission diplomatique.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-slate-600">
            Une structure hiérarchisée autour de la représentation officielle,
            des services consulaires, de la coopération, de la culture et de
            l’administration.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT FEATURED */}
          <div className="rounded-2xl bg-primary p-6 text-white shadow-2xl shadow-primary/15">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={people.ambassador.image}
                alt={people.ambassador.name}
                className="h-[430px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />

              <div className="absolute bottom-0 p-7">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/65">
                  Direction de la mission
                </p>
                <h3 className="mt-3 text-3xl font-black">
                  {people.ambassador.name}
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  {people.ambassador.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-primary">
              <Mail size={16} />
              Contact institutionnel
            </button>
          </div>

          {/* RIGHT ORG COMPACT */}
          <div className="rounded-2xl bg-white/70 p-5 shadow-sm ring-1 ring-slate-100 backdrop-blur md:p-6">
            <div className="grid gap-5">
              <MiniPersonCard person={people.minister} />

              {/* Connector visual */}
              <div className="hidden items-center gap-3 px-8 lg:flex">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                  Sections
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {representatives.map((person) => (
                  <RepresentativeCard key={person.role} person={person} />
                ))}
              </div>

              <div className="rounded-[1.75rem] bg-slate-50 p-5">
                <p className="text-sm font-black text-primary">
                  Organisation fonctionnelle
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Les informations nominatives peuvent être actualisées selon la
                  composition officielle de la mission diplomatique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

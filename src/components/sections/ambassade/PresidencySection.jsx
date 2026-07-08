import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Flag,
  Globe2,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const profile = {
  name: "Jovenel Moïse",
  role: "Président de la République d’Haïti",
  photo:
    "https://i0.wp.com/haitiantimes.com/wp-content/uploads/2025/07/e105f8a9-4168-40c3-9c14-3388d3ed9d10-scaled.jpg?fit=780%2C958&ssl=1",
  bio: "La Présidence de la République incarne la continuité de l’État haïtien, la souveraineté nationale et la représentation institutionnelle d’Haïti auprès de ses partenaires internationaux.",
};

const highlights = [
  { icon: Flag, label: "République", value: "Haïti" },
  { icon: CalendarDays, label: "Indépendance", value: "1804" },
  { icon: Globe2, label: "Diplomatie", value: "Coopération" },
  { icon: ShieldCheck, label: "Mission", value: "Citoyens" },
];

export const PresidencySection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.07),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.07),transparent_30%)]" />
      {/* <div className="absolute right-8 top-10 hidden text-[12rem] font-black leading-none text-primary/[0.035] lg:block">
        1804
      </div> */}
      <div className="mb-12 mx-auto max-w-2xl text-center">
        <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
          Présidence
        </span>

        <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
          La Présidence de la République d’Haïti
        </h2>

        <p className="text-base leading-8 text-slate-600">{profile.bio}</p>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative">
          <div className="absolute -left-8 -top-8 size-72 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute -bottom-10 right-10 size-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl bg-slate-950 shadow-2xl">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-[560px] w-full object-cover opacity-90"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

            <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white backdrop-blur">
              <Landmark size={15} />
              République d’Haïti
            </div>

            <div className="absolute bottom-7 left-7 right-7">
              <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                <Building2 size={26} />
              </div>

              <h3 className="mt-5 text-3xl font-black text-white">
                {profile.name}
              </h3>

              <p className="mt-2 text-sm font-bold text-white/65">
                {profile.role}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-3xl bg-[#F7F8FB] p-5 ring-1 ring-slate-100">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={18} />
                  </div>

                  <p className="mt-4 text-[9.5px] font-black uppercase tracking-[0.18em] text-slate-400">
                    {item.label}
                  </p>

                  <h3 className="mt-2 text-lg font-black text-primary">
                    {item.value}
                  </h3>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-3xl border border-secondary/20 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <BadgeCheck className="text-secondary" size={20} />
              <span className="text-[9.5px] font-black uppercase tracking-[0.2em] text-secondary">
                Note institutionnelle
              </span>
            </div>

            <p className="text-[13px] leading-6 text-slate-500">
              Cette section peut être mise à jour avec la photo officielle, le
              nom et le message du Chef de l’État lorsque les informations
              officielles sont publiées.
            </p>
          </div>

          <Link
            to="/relations-haiti-mexique"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-[13px] font-black text-white transition hover:-translate-y-0.5 hover:bg-primary/90">
            Relations diplomatiques
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

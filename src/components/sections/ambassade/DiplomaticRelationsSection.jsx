import { ArrowUpRight, Flag, Handshake, Landmark } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  {
    title: "Relations bilatérales",
    desc: "Renforcement du dialogue politique et institutionnel entre Haïti et le Mexique.",
    icon: Handshake,
  },
  {
    title: "Coopération",
    desc: "Partenariats dans les domaines de l’éducation, de la culture et du développement.",
    icon: Landmark,
  },
  {
    title: "Diplomatie",
    desc: "Promotion des intérêts d’Haïti auprès des institutions mexicaines.",
    icon: Flag,
  },
];

export const DiplomaticRelationsSection = () => {
  return (
    <section className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="text-xs font-black tracking-widest text-white px-4 py-2 bg-secondary rounded-full">
              Relations Haïti – Mexique
            </span>

            <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Une coopération construite sur l’histoire et l’amitié.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Depuis plusieurs décennies, Haïti et le Mexique entretiennent des
              relations fondées sur le respect mutuel, la solidarité et la
              coopération. L’Ambassade joue un rôle essentiel dans le
              développement de ces liens.
            </p>

            <Link
              to="/relations-haiti-mexique"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white transition hover:bg-primary/90">
              Découvrir les relations bilatérales
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-slate-100 p-7 shadow-sm ring-1 ring-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-lg font-black text-primary">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[13px] leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

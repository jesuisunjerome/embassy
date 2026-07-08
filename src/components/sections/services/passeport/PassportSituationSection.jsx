import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { passportSituations } from "../../../../helpers/data/passportData";

export const PassportSituationSection = ({
  selectedSituation,
  setSelectedSituation,
}) => {
  const SelectedIcon = selectedSituation.icon;

  return (
    <section className="relative overflow-hidden bg-[#f1f1f1] px-5 py-20 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(0,32,159,0.08),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl mx-auto text-center">
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white mb-5">
              Choisir votre situation
            </span>

            <h2 className="mb-2 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Quel type de demande souhaitez-vous préparer ?
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-8 text-slate-600">
            Sélectionnez votre situation pour afficher les documents principaux
            et les informations utiles avant votre rendez-vous.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_390px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {passportSituations.map((item) => {
              const Icon = item.icon;
              const active = selectedSituation.id === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSituation(item)}
                  className={`group rounded-3xl border p-6 text-left transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    active
                      ? "border-primary bg-primary text-white shadow-2xl shadow-primary/20"
                      : "border-slate-100 bg-white hover:border-primary/20"
                  }`}>
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${
                        active
                          ? "bg-white text-primary"
                          : item.urgent
                            ? "bg-secondary/10 text-secondary"
                            : "bg-primary/10 text-primary"
                      }`}>
                      <Icon size={25} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-xl font-black ${
                            active ? "text-white" : "text-primary"
                          }`}>
                          {item.title}
                        </h3>

                        {item.badge && (
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                              active
                                ? "bg-white/15 text-white"
                                : "bg-secondary/10 text-secondary"
                            }`}>
                            {item.badge}
                          </span>
                        )}

                        {item.urgent && (
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                              active
                                ? "bg-white/15 text-white"
                                : "bg-red-50 text-red-600"
                            }`}>
                            Urgent
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-1 text-sm font-bold ${
                          active ? "text-white/65" : "text-slate-400"
                        }`}>
                        {item.subtitle}
                      </p>

                      <p
                        className={`mt-3 text-sm leading-7 ${
                          active ? "text-white/75" : "text-slate-500"
                        }`}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="overflow-hidden rounded-3xl bg-slate-900 text-white shadow-2xl">
            <div className="bg-primary p-8">
              <div className="flex size-16 items-center justify-center rounded-3xl bg-white text-primary">
                <SelectedIcon size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-black">
                {selectedSituation.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                {selectedSituation.desc}
              </p>
            </div>

            <div className="p-7">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40">
                Documents principaux
              </p>

              <div className="mt-5 space-y-3">
                {selectedSituation.documents.map((doc) => (
                  <div
                    key={doc}
                    className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-secondary"
                    />
                    <p className="text-[13px] font-bold leading-6 text-white/75">
                      {doc}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/services/rendez-vous"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                Prendre rendez-vous
                <ArrowRight size={18} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

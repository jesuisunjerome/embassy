// import { HelpCircle } from "lucide-react";

// export const ServiceFAQSection = ({ service }) => {
//   return (
//     <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
//       <div className="mx-auto max-w-7xl">
//         <div className="mb-14 max-w-4xl mx-auto text-center">
//           <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
//             <HelpCircle size={15} />
//             Questions fréquentes
//           </span>

//           <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
//             Informations utiles avant votre démarche.
//           </h2>
//         </div>

//         <div className="grid gap-5 lg:grid-cols-4 md:grid-cols-2">
//           {service.faqs.map((faq) => (
//             <article
//               key={faq.question}
//               className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
//               <h3 className="text-lg font-black text-primary">
//                 {faq.question}
//               </h3>

//               <p className="mt-4 text-[13px] leading-7 text-slate-600">
//                 {faq.answer}
//               </p>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

export const ServiceFAQSection = ({ service }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#F7F8FB] px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 mx-auto max-w-xl text-center">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              <HelpCircle size={15} />
              Questions fréquentes
            </span>

            <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
              Informations utiles avant votre démarche.
            </h2>
          </div>

          <p className="md:text-base text-sm leading-8 text-slate-600">
            Retrouvez les réponses essentielles pour mieux préparer votre
            dossier avant de contacter le service consulaire.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-3xl bg-primary p-8 text-white shadow-2xl shadow-primary/20">
            <HelpCircle size={44} className="text-white/70" />

            <h3 className="mt-6 text-3xl font-black">
              Besoin d’une réponse rapide ?
            </h3>

            <p className="mt-4 text-sm leading-8 text-white/70">
              Cette section regroupe les questions les plus courantes. Pour une
              situation particulière, contactez directement l’Ambassade.
            </p>

            <div className="mt-8 rounded-2xl bg-white/10 p-5">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">
                Conseil
              </p>
              <p className="mt-3 text-sm leading-7 text-white/75">
                Préparez vos documents avant de prendre rendez-vous afin
                d’éviter un report de traitement.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, index) => {
              const open = openIndex === index;

              return (
                <article
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
                    open
                      ? "border-primary/20 shadow-xl shadow-primary/10"
                      : "border-slate-100"
                  }`}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-5 p-6 text-left">
                    <h3 className="text-lg font-black text-primary md:text-xl">
                      {faq.question}
                    </h3>

                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full transition ${
                        open
                          ? "bg-primary text-white"
                          : "bg-primary/10 text-primary"
                      }`}>
                      <ChevronDown
                        size={20}
                        className={`transition duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {open && (
                    <div className="px-6 pb-6">
                      <div className="border-t border-slate-100 pt-5">
                        <p className="text-sm leading-8 text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

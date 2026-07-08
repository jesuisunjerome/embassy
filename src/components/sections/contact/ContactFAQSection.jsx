import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Dois-je prendre rendez-vous avant de me présenter ?",
    answer:
      "Oui, il est recommandé de prendre rendez-vous pour les démarches consulaires afin de faciliter l’accueil et le traitement de votre demande.",
  },
  {
    question: "Quels documents dois-je préparer ?",
    answer:
      "Les documents dépendent du service demandé : passeport, visa, légalisation, état civil ou urgence consulaire.",
  },
  {
    question: "Puis-je contacter l’Ambassade en cas d’urgence ?",
    answer:
      "Oui, pour les situations prioritaires, utilisez le numéro d’urgence consulaire ou l’adresse email officielle.",
  },
  {
    question: "Comment suivre ma demande ?",
    answer:
      "Vous pouvez utiliser les canaux officiels de contact ou les services de suivi disponibles sur la plateforme.",
  },
];

export const ContactFAQSection = () => {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full mb-5 bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <HelpCircle size={15} />
            Questions fréquentes
          </span>

          <div>
            <h2 className="text-2xl mb-2 font-black leading-tight tracking-tight text-primary md:text-4xl">
              Avant de nous contacter.
            </h2>

            <p className="max-w-2xl text-sm leading-8 text-slate-600">
              Quelques réponses rapides pour mieux préparer votre demande.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-[16px] font-black text-primary">
                {faq.question}
              </h3>

              <p className="mt-4 text-[13px] leading-7 text-slate-500">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

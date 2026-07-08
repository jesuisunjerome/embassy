import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Qui doit demander un visa ?",
    answer:
      "Cela dépend de votre nationalité, du motif du voyage et de la durée du séjour. Il est recommandé de vérifier votre situation avant toute démarche.",
  },
  {
    question: "Quels documents dois-je préparer ?",
    answer:
      "Les documents peuvent inclure un passeport valide, un formulaire, des justificatifs de voyage, d’hébergement, de ressources ou tout autre document lié au motif du séjour.",
  },
  {
    question: "Puis-je demander une orientation avant mon rendez-vous ?",
    answer:
      "Oui. Si votre situation est particulière ou si vous n’êtes pas sûr du type de visa, contactez l’Ambassade pour être orienté.",
  },
  {
    question: "Les délais de traitement sont-ils fixes ?",
    answer:
      "Non. Les délais peuvent varier selon le type de demande, la période et la complexité du dossier.",
  },
  {
    question: "Dois-je prendre rendez-vous ?",
    answer:
      "Certaines démarches peuvent nécessiter un rendez-vous. Consultez les indications du service ou contactez l’Ambassade.",
  },
  {
    question: "Une demande incomplète peut-elle être refusée ?",
    answer:
      "Une demande incomplète peut retarder le traitement ou nécessiter des pièces complémentaires.",
  },
];

export const VisaFAQSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
            <HelpCircle size={15} />
            Questions fréquentes
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
            Avant votre demande de visa.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-xl font-black text-primary">
                {faq.question}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

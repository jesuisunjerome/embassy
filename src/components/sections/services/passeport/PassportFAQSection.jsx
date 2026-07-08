import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Puis-je renouveler un passeport expiré ?",
    answer:
      "Oui. Sélectionnez la situation “Passeport expiré” afin de consulter les documents principaux à préparer avant votre rendez-vous.",
  },
  {
    question: "Que faire en cas de perte ou de vol ?",
    answer:
      "Vous devez préparer une déclaration de perte ou de vol, ainsi qu’une pièce d’identité alternative si disponible.",
  },
  {
    question: "Puis-je faire une demande pour un mineur ?",
    answer:
      "Oui. La demande pour un mineur nécessite généralement l’acte de naissance de l’enfant, les pièces d’identité des parents et une autorisation parentale.",
  },
  {
    question: "Dois-je apporter les originaux ?",
    answer:
      "Oui, il est recommandé d’apporter les originaux et des copies. Des pièces complémentaires peuvent être demandées selon votre dossier.",
  },
  {
    question: "Le passeport détérioré doit-il être présenté ?",
    answer:
      "Oui, si possible. Le passeport détérioré permet de mieux vérifier la situation et d’orienter la demande.",
  },
  {
    question: "Comment prendre rendez-vous ?",
    answer:
      "Utilisez le bouton “Prendre rendez-vous” disponible sur cette page ou dans la section Services consulaires.",
  },
];

export const PassportFAQSection = () => {
  return (
    <section className="bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary">
            <HelpCircle size={15} />
            Questions fréquentes
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">
            Avant votre demande de passeport.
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

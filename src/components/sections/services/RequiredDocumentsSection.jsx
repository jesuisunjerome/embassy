import {
  AlertCircle,
  CheckCircle2,
  FileText,
  FolderOpen,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const documents = [
  "Pièce d’identité valide",
  "Acte de naissance",
  "Justificatif de résidence",
  "Photos d’identité récentes",
  "Formulaire rempli",
  "Copies des documents requis",
];

export const RequiredDocumentsSection = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <FolderOpen size={15} />
            Documents requis
          </span>

          <h2 className="mt-6 text-2xl font-black leading-tight tracking-tight text-primary md:text-4xl">
            Vérifiez vos pièces avant votre rendez-vous.
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-600">
            Les documents peuvent varier selon la démarche. Avant de vous
            présenter, consultez la page du service concerné et préparez les
            originaux ainsi que les copies nécessaires.
          </p>

          <div className="mt-8 rounded-2xl bg-red-100 p-5">
            <div className="flex gap-3">
              <AlertCircle className="mt-1 shrink-0 text-secondary" />
              <p className="text-xs leading-7 text-red-600">
                Une demande incomplète peut entraîner un report du traitement.
                Il est recommandé de vérifier les exigences avant toute visite.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-[#F7F8FB] p-6 shadow-sm ring-1 ring-slate-100">
          <div className="rounded-2xl bg-primary p-7 text-white">
            <FileText size={38} className="text-white/70" />

            <h3 className="mt-5 text-2xl font-black">
              Liste générale de préparation
            </h3>

            <p className="mt-3 text-xs leading-7 text-white/70">
              Cette liste sert d’orientation. Les exigences exactes dépendent du
              service demandé.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {documents.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl bg-white p-4">
                <CheckCircle2 size={18} className="shrink-0 text-secondary" />
                <p className="text-[13px] font-bold text-slate-600">{item}</p>
              </div>
            ))}
          </div>

          <Link
            to="/services/rendez-vous"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-[13px] font-black text-white">
            <ShieldCheck size={17} />
            Préparer mon rendez-vous
          </Link>
        </div>
      </div>
    </section>
  );
};

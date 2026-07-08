// import { CheckCircle2, Download, Mail, X } from "lucide-react";
// import { useEffect } from "react";
// import { Link } from "react-router-dom";

// export const RendezVousConfirmationModal = ({ appointment, onClose }) => {
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       onClose();
//     }, 12000);

//     return () => clearTimeout(timer);
//   }, [onClose]);

//   return (
//     <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-md">
//       <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl">
//         <button
//           type="button"
//           onClick={onClose}
//           className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-primary hover:text-white">
//           <X size={20} />
//         </button>

//         <div className="bg-primary px-7 py-10 text-center text-white md:px-10">
//           <CheckCircle2 size={64} className="mx-auto" />

//           <p className="mt-5 text-xs font-black uppercase tracking-[0.28em] text-white/50">
//             Rendez-vous enregistré
//           </p>

//           <h2 className="mt-3 text-3xl font-black md:text-5xl">
//             Votre cita a été générée.
//           </h2>

//           <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
//             Conservez votre folio pour le suivi. Cette fenêtre se fermera
//             automatiquement dans quelques secondes.
//           </p>
//         </div>

//         <div className="p-6 md:p-8">
//           <div className="rounded-[2rem] bg-[#F7F8FB] p-5">
//             <div className="grid gap-4 sm:grid-cols-2">
//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Folio
//                 </p>
//                 <p className="mt-1 text-xl font-black text-primary">
//                   {appointment.folio}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Service
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.service}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Date
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.date}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Heure
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.time}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//             <button
//               type="button"
//               className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
//               <Download size={18} />
//               Télécharger
//             </button>

//             <Link
//               to="/contact"
//               className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-black text-primary">
//               <Mail size={18} />
//               Contacter
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// import { CheckCircle2, Download, Mail, X } from "lucide-react";
// import { useEffect } from "react";
// import { Link } from "react-router-dom";

// export const RendezVousConfirmationModal = ({ appointment, onClose }) => {
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       onClose();
//     }, 12000);

//     return () => clearTimeout(timer);
//   }, [onClose]);

//   return (
//     <div className="fixed inset-0 z-120 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-md">
//       <div className="relative w-full max-w-3xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl">
//         <button
//           type="button"
//           onClick={onClose}
//           className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-white hover:text-primary">
//           <X size={20} />
//         </button>

//         <div className="bg-primary px-7 py-10 text-center text-white md:px-10">
//           <CheckCircle2 size={64} className="mx-auto" />

//           <p className="mt-5 text-xs font-black uppercase tracking-[0.28em] text-white/50">
//             Rendez-vous enregistré
//           </p>

//           <h2 className="mt-3 text-3xl font-black md:text-5xl">
//             Votre cita a été générée.
//           </h2>

//           <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
//             Conservez votre folio pour le suivi. Cette fenêtre se fermera
//             automatiquement dans quelques secondes.
//           </p>
//         </div>

//         <div className="p-6 md:p-8">
//           <div className="rounded-3xl bg-[#F7F8FB] p-5">
//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Folio
//                 </p>
//                 <p className="mt-1 text-sm font-black text-primary">
//                   {appointment.folio}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Service
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.service}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Places restantes
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.places} disponibles
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Date
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.date}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Heure
//                 </p>
//                 <p className="mt-1 font-black text-primary">
//                   {appointment.time}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase text-slate-400">
//                   Statut
//                 </p>
//                 <p className="mt-1 font-black text-primary">Confirmé</p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//             <button
//               type="button"
//               className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-black text-white">
//               <Download size={18} />
//               Télécharger
//             </button>

//             <Link
//               to="/contact"
//               className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-black text-primary">
//               <Mail size={18} />
//               Contacter
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import { CheckCircle2, Download, Mail, Search, X } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export const RendezVousConfirmationModal = ({ appointment, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 15000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-md">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-white hover:text-primary">
          <X size={20} />
        </button>

        <div className="bg-primary px-7 py-10 text-center text-white md:px-10">
          <CheckCircle2 size={64} className="mx-auto" />

          <p className="mt-5 text-xs font-black uppercase tracking-[0.28em] text-white/50">
            Rendez-vous enregistré
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-5xl">
            Votre rendez-vous a été généré.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            Conservez votre folio pour consulter l’état de votre rendez-vous.
            Cette fenêtre se fermera automatiquement dans quelques secondes.
          </p>
        </div>

        <div className="p-6 md:p-8">
          <div className="rounded-3xl bg-[#F7F8FB] p-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs font-black uppercase text-slate-400">
                  Folio
                </p>
                <p className="mt-1 text-sm font-black text-primary">
                  {appointment.folio}
                </p>
              </div>

              <div>
                <p className="text-xs font-black uppercase text-slate-400">
                  Service
                </p>
                <p className="mt-1 font-black text-primary">
                  {appointment.service}
                </p>
              </div>

              <div>
                <p className="text-xs font-black uppercase text-slate-400">
                  Places restantes
                </p>
                <p className="mt-1 font-black text-primary">
                  {appointment.places} disponibles
                </p>
              </div>

              <div>
                <p className="text-xs font-black uppercase text-slate-400">
                  Date
                </p>
                <p className="mt-1 font-black text-primary">
                  {appointment.date}
                </p>
              </div>

              <div>
                <p className="text-xs font-black uppercase text-slate-400">
                  Heure
                </p>
                <p className="mt-1 font-black text-primary">
                  {appointment.time}
                </p>
              </div>

              <div>
                <p className="text-xs font-black uppercase text-slate-400">
                  Statut
                </p>
                <p className="mt-1 font-black text-primary">Confirmé</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              to={`/suivi-rendez-vous?folio=${appointment.folio}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-black text-white">
              <Search size={18} />
              Suivre
            </Link>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-4 text-sm font-black text-primary">
              <Download size={18} />
              Télécharger
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-4 text-sm font-black text-primary sm:col-span-2 lg:col-span-1">
              <Mail size={18} />
              Contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

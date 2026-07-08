// import { Globe, Mail, MapPin, Share2 } from "lucide-react";
// import { Link } from "react-router-dom";
// import { mainNavigation, servicesNavigation } from "../helpers/data/navigation";

// export default function Footer() {
//   const address =
//     "Sierra Vertientes 840, Lomas de Chapultepec, Miguel Hidalgo, 11000 Ciudad de México, CDMX";

//   const mapAddress = encodeURIComponent(address);

//   return (
//     <footer className="w-full bg-white px-5 py-20">
//       <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 text-sm leading-relaxed md:grid-cols-4">
//         <div>
//           <span className="mb-6 block text-lg font-black text-primary">
//             Ambassade d&apos;Haïti
//           </span>

//           <p className="mb-6 text-slate-500">
//             Représentation diplomatique de la République d&apos;Haïti auprès des
//             États-Unis du Mexique.
//           </p>

//           <div className="flex gap-3">
//             <Link
//               to="/"
//               className="inline-flex size-10 items-center justify-center rounded-xl bg-slate-100 text-primary transition hover:bg-slate-200"
//               aria-label="Site officiel">
//               <Globe size={18} />
//             </Link>

//             <a
//               href="mailto:sos@ambassade-haiti.mx?subject=Urgence%20Consulaire&body=Bonjour,%20j'ai%20besoin%20d'assistance%20urgente."
//               className="inline-flex size-10 items-center justify-center rounded-xl bg-slate-100 text-primary transition hover:bg-slate-200"
//               aria-label="Email urgence consulaire">
//               <Mail size={18} />
//             </a>

//             <button
//               type="button"
//               className="inline-flex size-10 items-center justify-center rounded-xl bg-slate-100 text-primary transition hover:bg-slate-200"
//               aria-label="Partager">
//               <Share2 size={18} />
//             </button>
//           </div>
//         </div>

//         <div>
//           <h4 className="mb-6 text-lg font-black text-primary">Navigation</h4>

//           <ul className="space-y-2">
//             {mainNavigation.slice(1, 6).map((item) => (
//               <li key={item.path}>
//                 <Link
//                   to={item.path}
//                   className="text-slate-500 transition-colors hover:text-secondary hover:underline hover:decoration-secondary/30 hover:underline-offset-4">
//                   {item.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <h4 className="mb-6 text-lg font-black text-primary">
//             Services consulaires
//           </h4>

//           <ul className="space-y-2">
//             <li>
//               <Link
//                 to="/services"
//                 className="text-slate-500 transition-colors hover:text-secondary hover:underline hover:decoration-secondary/30 hover:underline-offset-4">
//                 Tous les services
//               </Link>
//             </li>

//             {servicesNavigation.map((item) => (
//               <li key={item.path}>
//                 <Link
//                   to={item.path}
//                   className="text-slate-500 transition-colors hover:text-secondary hover:underline hover:decoration-secondary/30 hover:underline-offset-4">
//                   {item.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <h4 className="mb-6 text-lg font-black text-primary">Localisation</h4>

//           <div className="mb-4 h-36 overflow-hidden rounded-2xl bg-slate-200">
//             <iframe
//               title="Ambassade d'Haïti au Mexique"
//               src={`https://www.google.com/maps?q=${mapAddress}&output=embed`}
//               className="h-full w-full border-0"
//               loading="lazy"
//             />
//           </div>

//           <p className="flex gap-2 text-xs leading-relaxed text-slate-500">
//             <MapPin size={15} className="mt-0.5 shrink-0 text-secondary" />
//             {address}
//           </p>
//         </div>
//       </div>

//       <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-slate-200 pt-8 md:flex-row">
//         <p className="text-center text-xs text-slate-500 md:text-left">
//           © 2024 Ambassade de la République d&apos;Haïti au Mexique. Tous droits
//           réservés.
//         </p>

//         <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
//           <span>Ministère des Affaires Étrangères</span>

//           <div className="flex items-center gap-2">
//             <span className="h-2 w-3 bg-[#00209F]" />
//             <span className="h-2 w-3 bg-[#D21034]" />
//             <span>L&apos;Union Fait La Force</span>
//           </div>

//           <span>Portail Gouvernemental</span>
//         </div>
//       </div>
//     </footer>
//   );
// }

import { ExternalLink, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { mainNavigation, servicesNavigation } from "../helpers/data/navigation";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const address =
    "Sierra Vertientes 840, Lomas de Chapultepec, Miguel Hidalgo, 11000 Ciudad de México, CDMX";

  const mapAddress = encodeURIComponent(address);

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-[#F7F8FB] px-5 pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.06),transparent_28%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.06),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr_0.9fr_1.3fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-white">
                HT
              </div>

              <div>
                <p className="text-lg font-black text-primary">
                  Ambassade d&apos;Haïti
                </p>
                <p className="text-xs font-bold text-slate-500">au Mexique</p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-8 text-slate-500">
              Représentation diplomatique de la République d&apos;Haïti auprès
              des États-Unis du Mexique.
            </p>

            <p className="mt-6 text-[10px] font-black uppercase tracking-widest text-secondary">
              L&apos;Union Fait La Force
            </p>

            <div className="mt-8">
              <p className="mb-4 text-lg font-black text-primary">
                Communauté numérique
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex size-10 items-center justify-center rounded-xl bg-slate-200 text-primary/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white"
                  aria-label="Facebook">
                  <FaFacebookF size={15} />
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex size-10 items-center justify-center rounded-xl bg-slate-200 text-primary/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white"
                  aria-label="Instagram">
                  <FaInstagram size={15} />
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex size-10 items-center justify-center rounded-xl bg-slate-200 text-primary/80 transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white"
                  aria-label="X">
                  <FaXTwitter size={15} />
                </a>

                {/* <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex size-10 items-center justify-center rounded-2xl bg-slate-200 text-primary/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF0000] hover:bg-[#FF0000] hore:text-white"
                  aria-label="YouTube">
                  <FaYoutube size={15} />
                </a> */}

                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex size-10 items-center justify-center rounded-xl bg-slate-200 text-primary/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                  aria-label="LinkedIn">
                  <FaLinkedinIn size={15} />
                </a>
              </div>

              <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
                Suivez l’Ambassade d’Haïti au Mexique sur ses plateformes
                officielles pour les actualités, communiqués et informations
                consulaires.
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-black text-primary">Navigation</h4>

            <ul className="space-y-3">
              {mainNavigation.slice(1, 6).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-slate-500 transition hover:text-secondary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-black text-primary">
              Services consulaires
            </h4>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/services"
                  className="text-sm font-medium text-slate-500 transition hover:text-secondary">
                  Tous les services
                </Link>
              </li>

              {servicesNavigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-slate-500 transition hover:text-secondary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-lg font-black text-primary">Localisation</h4>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-black text-secondary">
                Maps
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="mb-4 h-40 overflow-hidden rounded-2xl bg-slate-200">
              <iframe
                title="Ambassade d'Haïti au Mexique"
                src={`https://www.google.com/maps?q=${mapAddress}&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>

            <div className="space-y-3 text-slate-500 text-xs">
              <p className="flex gap-2 leading-relaxed">
                <MapPin size={16} className="mt-1 shrink-0 text-secondary" />
                {address}
              </p>

              <p className="flex items-center gap-2">
                <Phone size={16} className="text-secondary" />
                +52 55 5555 1234
              </p>

              <p className="flex items-center gap-2">
                <Mail size={16} className="text-secondary" />
                contact@ambassade-haiti.mx
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-slate-200 py-8 md:flex-row">
          <p className="text-center text-xs text-slate-500 md:text-left">
            © 2024 Ambassade de la République d&apos;Haïti au Mexique. Tous
            droits réservés.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>Ministère des Affaires Étrangères</span>

            <div className="flex items-center gap-2">
              <span className="h-2 w-3 bg-[#00209F]" />
              <span className="h-2 w-3 bg-[#D21034]" />
              <span>L&apos;Union Fait La Force</span>
            </div>

            <span>Portail Gouvernemental</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

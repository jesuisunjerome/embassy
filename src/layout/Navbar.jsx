// import { CalendarDays, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
// import { useEffect, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { mainNavigation, servicesNavigation } from "../helpers/data/navigation";

// const logoUrl =
//   "https://m.media-amazon.com/images/I/61+Bw2fNcWL._AC_SL1500_.jpg";

// const navItems = mainNavigation.filter((item) => item.path !== "/");

// const desktopLinkClass = ({ isActive }) =>
//   `px-4 py-2.5 text-sm font-bold transition ${
//     isActive ? "text-secondary" : "text-slate-600 hover:text-primary"
//   }`;

// const mobileLinkClass = ({ isActive }) =>
//   `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition ${
//     isActive ? "text-secondary" : "text-slate-700 hover:text-primary"
//   }`;

// export default function Navbar() {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const location = useLocation();

//   const isServicesActive = location.pathname.startsWith("/services");

//   useEffect(() => {
//     setMobileMenu(false);
//     setServicesOpen(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     document.body.style.overflow = mobileMenu ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileMenu]);

//   return (
//     <header className="sticky top-0 z-[70] border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
//       <div className="mx-auto flex max-w-8xl items-center justify-between gap-5 px-4 py-3">
//         <Link to="/" className="group flex min-w-0 items-center gap-3">
//           <div className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_10px_35px_rgba(15,23,42,0.12)] ring-1 ring-slate-200">
//             <img
//               src={logoUrl}
//               alt="Ambassade d’Haïti au Mexique"
//               className="size-12 rounded-full object-cover"
//             />
//             <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-tertiary-fixed-dim" />
//           </div>

//           <div className="min-w-0 leading-tight">
//             <p className="truncate text-lg font-black tracking-tight text-primary">
//               Ambassade d’Haïti
//             </p>
//             <p className="truncate text-xs font-semibold text-slate-500">
//               au Mexique
//             </p>
//           </div>
//         </Link>

//         <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
//           <NavLink to="/" className={desktopLinkClass}>
//             Accueil
//           </NavLink>

//           <NavLink to="/ambassade" className={desktopLinkClass}>
//             L’Ambassade
//           </NavLink>

//           <div className="group relative">
//             <NavLink
//               to="/services"
//               className={`flex items-center gap-1 px-4 py-2.5 text-sm font-bold transition ${
//                 isServicesActive
//                   ? "text-secondary"
//                   : "text-slate-600 hover:text-primary"
//               }`}>
//               Services
//               <ChevronDown
//                 size={16}
//                 className="transition-transform duration-300 group-hover:rotate-180"
//               />
//             </NavLink>

//             <div className="invisible absolute left-1/2 top-full z-[90] mt-5 w-150 -translate-x-1/2 translate-y-3 rounded-2xl border border-slate-100 bg-white opacity-0 shadow-[0_30px_80px_rgba(15,23,42,0.18)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
//               <div className="mb-3 rounded-2xl rounded-bl-none rounded-br-none bg-primary/80 p-5 text-white">
//                 <p className="text-[9px] font-black uppercase tracking-[0.22em] text-white/60">
//                   Services consulaires
//                 </p>
//                 <h3 className="mt-1 text-lg font-black">
//                   Démarches officielles pour la communauté haïtienne
//                 </h3>
//               </div>

//               <div className="grid grid-cols-3 gap-2 p-4">
//                 <NavLink
//                   to="/services"
//                   className={({ isActive }) =>
//                     `rounded-2xl p-4 font-bold transition ${
//                       isActive
//                         ? "text-secondary"
//                         : "bg-slate-50 text-primary hover:bg-slate-100"
//                     }`
//                   }>
//                   Tous les services
//                   <p className="mt-1 text-xs font-medium text-slate-500">
//                     Consulter l’ensemble des démarches.
//                   </p>
//                 </NavLink>

//                 {servicesNavigation.map((item) => {
//                   const Icon = item.icon;

//                   const colorStyles = {
//                     primary: "bg-primary/10 text-primary",
//                     purple: "bg-purple-100 text-purple-700",
//                     tertiary:
//                       "bg-tertiary-fixed-dim/10 text-tertiary-fixed-dim",
//                     secondary: "bg-secondary/10 text-secondary",
//                     slate: "bg-slate-100 text-slate-600",
//                     blue: "bg-blue-50 text-blue-700",
//                   };

//                   return (
//                     <NavLink
//                       key={item.path}
//                       to={item.path}
//                       className={({ isActive }) =>
//                         `group rounded-3xl border p-5 transition-all duration-300 ${
//                           isActive
//                             ? "border-secondary/20 bg-secondary/5"
//                             : "border-slate-100 bg-white hover:-translate-y-1 hover:shadow-xl"
//                         }`
//                       }>
//                       <div
//                         className={`mb-4 flex size-12 items-center justify-center rounded-2xl ${
//                           colorStyles[item.color]
//                         }`}>
//                         <Icon size={20} />
//                       </div>

//                       <h3 className="font-black text-primary">{item.label}</h3>

//                       <p className="mt-2 text-xs leading-relaxed text-slate-500">
//                         {item.description}
//                       </p>
//                     </NavLink>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {navItems
//             .filter(
//               (item) => item.path !== "/ambassade" && item.path !== "/contact",
//             )
//             .map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 className={desktopLinkClass}>
//                 {item.label}
//               </NavLink>
//             ))}
//         </nav>

//         <div className="hidden shrink-0 items-center gap-3 xl:flex">
//           <Link
//             to="/contact"
//             className="rounded-full border border-slate-200 px-5 py-3 text-sm font-black text-slate-700 transition hover:border-primary/30 hover:bg-slate-50 hover:text-primary">
//             Contact
//           </Link>

//           <Link
//             to="/services/rendez-vous"
//             className="inline-flex items-center gap-1 rounded-full bg-primary/80 px-5 py-3 text-sm font-black text-white shadow-xl shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/95">
//             <CalendarDays size={17} />
//             Rendez-vous
//           </Link>
//         </div>

//         <button
//           type="button"
//           onClick={() => setMobileMenu(true)}
//           className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-sm xl:hidden"
//           aria-label="Ouvrir le menu">
//           <Menu size={24} />
//         </button>
//       </div>

//       {mobileMenu && (
//         <div className="fixed inset-0 z-[100] xl:hidden">
//           <button
//             type="button"
//             className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
//             onClick={() => setMobileMenu(false)}
//             aria-label="Fermer le menu"
//           />

//           <aside className="relative ml-auto flex h-full w-[92%] max-w-md flex-col overflow-hidden bg-white shadow-2xl">
//             <div className="bg-primary p-5 text-white">
//               <div className="flex items-start justify-between gap-4">
//                 <Link to="/" className="flex items-center gap-3">
//                   <div className="size-13 rounded-full bg-white p-1 shadow-xl">
//                     <img
//                       src={logoUrl}
//                       alt="Ambassade d’Haïti au Mexique"
//                       className="h-full w-full rounded-full object-cover"
//                     />
//                   </div>

//                   <div>
//                     <p className="text-xs font-black uppercase tracking-[0.18em] text-white/70">
//                       République d’Haïti
//                     </p>
//                     <p className="text-lg font-black">Ambassade d’Haïti</p>
//                     <p className="text-sm text-white/75">au Mexique</p>
//                   </div>
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={() => setMobileMenu(false)}
//                   className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white"
//                   aria-label="Fermer le menu">
//                   <X size={22} />
//                 </button>
//               </div>

//               <Link
//                 to="/services/rendez-vous"
//                 className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-primary">
//                 <CalendarDays size={17} />
//                 Prendre rendez-vous
//               </Link>
//             </div>

//             <div className="flex-1 overflow-y-auto p-5">
//               <div className="space-y-2">
//                 <NavLink to="/" className={mobileLinkClass}>
//                   Accueil
//                   <ChevronRight size={16} />
//                 </NavLink>

//                 {navItems.map((item) => (
//                   <NavLink
//                     key={item.path}
//                     to={item.path}
//                     className={mobileLinkClass}>
//                     {item.label}
//                     <ChevronRight size={16} />
//                   </NavLink>
//                 ))}
//               </div>

//               <div className="mt-6 rounded-3xl bg-slate-50 p-4">
//                 <button
//                   type="button"
//                   onClick={() => setServicesOpen((prev) => !prev)}
//                   className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-black ${
//                     isServicesActive
//                       ? "text-secondary"
//                       : "bg-white text-primary shadow-sm"
//                   }`}>
//                   Services consulaires
//                   <ChevronDown
//                     size={17}
//                     className={`transition ${servicesOpen ? "rotate-180" : ""}`}
//                   />
//                 </button>

//                 {servicesOpen && (
//                   <div className="mt-3 space-y-1">
//                     <NavLink to="/services" className={mobileLinkClass}>
//                       Tous les services
//                       <ChevronRight size={16} />
//                     </NavLink>

//                     {servicesNavigation.map((item) => (
//                       <NavLink
//                         key={item.path}
//                         to={item.path}
//                         className={mobileLinkClass}>
//                         {item.label}
//                         <ChevronRight size={16} />
//                       </NavLink>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="border-t border-slate-100 p-5">
//               <Link
//                 to="/urgences"
//                 className="flex w-full items-center justify-center rounded-2xl bg-secondary px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-secondary/20">
//                 Urgence consulaire
//               </Link>
//             </div>
//           </aside>
//         </div>
//       )}
//     </header>
//   );
// }

import { CalendarDays, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNavigation, servicesNavigation } from "../helpers/data/navigation";

const logoUrl =
  "https://m.media-amazon.com/images/I/61+Bw2fNcWL._AC_SL1500_.jpg";

const navItems = mainNavigation.filter((item) => item.path !== "/");

const desktopLinkClass = ({ isActive }) =>
  `px-4 py-2.5 text-sm font-bold transition ${
    isActive ? "text-secondary" : "text-slate-600 hover:text-primary"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `flex items-center justify-between rounded-md p-4 text-[13px] font-bold transition ${
    isActive
      ? "bg-secondary/10 text-secondary"
      : "text-slate-700 hover:bg-slate-50 hover:text-primary"
  }`;

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/services");

  useEffect(() => {
    setMobileMenu(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  return (
    <header className="sticky top-0 z-90 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-5 px-4 py-3">
        <Link to="/" className="group flex min-w-0 items-center gap-3">
          <div className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_10px_35px_rgba(15,23,42,0.12)] ring-1 ring-slate-200">
            <img
              src={logoUrl}
              alt="Ambassade d’Haïti au Mexique"
              className="size-12 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-tertiary-fixed-dim" />
          </div>

          <div className="min-w-0 leading-tight">
            <p className="truncate text-lg font-black tracking-tight text-primary">
              Ambassade d’Haïti
            </p>
            <p className="truncate text-xs font-semibold text-slate-500">
              au Mexique
            </p>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
          <NavLink to="/" className={desktopLinkClass}>
            Accueil
          </NavLink>

          <NavLink to="/ambassade" className={desktopLinkClass}>
            L’Ambassade
          </NavLink>

          <div className="group relative">
            <NavLink
              to="/services"
              className={`flex items-center gap-1 px-4 py-2.5 text-sm font-bold transition ${
                isServicesActive
                  ? "text-secondary"
                  : "text-slate-600 hover:text-primary"
              }`}
            >
              Services
              <ChevronDown
                size={16}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </NavLink>

            <div className="invisible absolute left-1/2 top-full z-[90] mt-5 w-150 -translate-x-1/2 translate-y-3 rounded-2xl border border-slate-100 bg-white opacity-0 shadow-[0_30px_80px_rgba(15,23,42,0.18)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="mb-3 rounded-2xl rounded-b-none bg-primary/80 p-5 text-white">
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-white/60">
                  Services consulaires
                </p>
                <h3 className="mt-1 text-lg font-black">
                  Démarches officielles pour la communauté haïtienne
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `rounded-2xl p-4 font-bold transition ${
                      isActive
                        ? "text-secondary"
                        : "bg-slate-50 text-primary hover:bg-slate-100"
                    }`
                  }
                >
                  Tous les services
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    Consulter l’ensemble des démarches.
                  </p>
                </NavLink>

                {servicesNavigation.map((item) => {
                  const Icon = item.icon;

                  const colorStyles = {
                    primary: "bg-primary/10 text-primary",
                    purple: "bg-purple-100 text-purple-700",
                    tertiary:
                      "bg-tertiary-fixed-dim/10 text-tertiary-fixed-dim",
                    secondary: "bg-secondary/10 text-secondary",
                    slate: "bg-slate-100 text-slate-600",
                    blue: "bg-blue-50 text-blue-700",
                  };

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `group rounded-3xl border p-5 transition-all duration-300 ${
                          isActive
                            ? "border-secondary/20 bg-secondary/5"
                            : "border-slate-100 bg-white hover:-translate-y-1 hover:shadow-xl"
                        }`
                      }
                    >
                      <div
                        className={`mb-4 flex size-12 items-center justify-center rounded-2xl ${
                          colorStyles[item.color] ||
                          "bg-primary/10 text-primary"
                        }`}
                      >
                        <Icon size={20} />
                      </div>

                      <h3 className="font-black text-primary">{item.label}</h3>

                      <p className="mt-2 text-xs leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </div>

          {navItems
            .filter(
              (item) => item.path !== "/ambassade" && item.path !== "/contact",
            )
            .map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={desktopLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            to="/contact"
            className="rounded-full border border-slate-200 px-5 py-3 text-sm font-black text-slate-700 transition hover:border-primary/30 hover:bg-slate-50 hover:text-primary"
          >
            Contact
          </Link>

          <Link
            to="/services/rendez-vous"
            className="inline-flex items-center gap-1 rounded-full bg-primary/80 px-5 py-3 text-sm font-black text-white shadow-xl shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/95"
          >
            <CalendarDays size={17} />
            Rendez-vous
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenu(true)}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-sm xl:hidden"
          aria-label="Ouvrir le menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {mobileMenu && (
        <div className="fixed inset-0 z-[9999] h-dvh w-screen xl:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
            onClick={() => setMobileMenu(false)}
            aria-label="Fermer le menu"
          />

          <aside className="fixed right-0 top-0 flex h-screen min-h-dvh w-[94%] max-w-md flex-col overflow-hidden rounded-l-3xl bg-white shadow-2xl">
            <div className="relative overflow-hidden bg-primary p-5 text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(210,16,52,0.45),transparent_35%)]" />

              <div className="relative flex items-start justify-between gap-4">
                <Link to="/" className="flex items-center gap-3">
                  <div className="size-12 shrink-0 rounded-full bg-white p-1 shadow-xl">
                    <img
                      src={logoUrl}
                      alt="Ambassade d’Haïti au Mexique"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>

                  {/* <div className="min-w-0">
                    <p className="text-[9px] font-black uppercase tracking-[0.22em] text-white/60">
                      République d’Haïti
                    </p>
                    <p className="truncate text-lg font-black">
                      Ambassade d’Haïti
                    </p>
                    <p className="text-sm text-white/75">au Mexique</p>
                  </div> */}
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileMenu(false)}
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
                  aria-label="Fermer le menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* <div className="relative mt-5 grid grid-cols-2 gap-3">
                <Link
                  to="/services/rendez-vous"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-black text-primary">
                  <CalendarDays size={16} />
                  Rendez-vous
                </Link>

                <Link
                  to="/urgences"
                  className="flex items-center justify-center rounded-2xl bg-secondary px-4 py-3 text-xs font-black uppercase text-white">
                  Urgence
                </Link>
              </div> */}
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {/* <p className="mb-3 px-2 text-[9.5px] font-black uppercase tracking-[0.25em] text-slate-400">
                Navigation
              </p> */}

              <div className="space-y-2">
                <NavLink to="/" className={mobileLinkClass}>
                  Accueil
                  <ChevronRight size={16} />
                </NavLink>

                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={mobileLinkClass}
                  >
                    {item.label}
                    <ChevronRight size={16} />
                  </NavLink>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-slate-100 p-4">
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`flex w-full items-center justify-between rounded-md px-4 py-3 text-left text-sm font-black ${
                    isServicesActive
                      ? "bg-secondary/10 text-secondary"
                      : "bg-white text-primary shadow-sm"
                  }`}
                >
                  Services consulaires
                  <ChevronDown
                    size={17}
                    className={`transition ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {servicesOpen && (
                  <div className="mt-3 grid gap-2">
                    <NavLink to="/services" className={mobileLinkClass}>
                      Tous les services
                      <ChevronRight size={16} />
                    </NavLink>

                    {servicesNavigation.map((item) => {
                      const Icon = item.icon;

                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          className={({ isActive }) =>
                            `flex items-start gap-3 rounded-2xl p-4 transition ${
                              isActive
                                ? "bg-secondary/10 text-secondary"
                                : "bg-white text-slate-700 hover:bg-slate-100"
                            }`
                          }
                        >
                          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <Icon size={20} />
                          </div>

                          <div className="min-w-0">
                            <p className="font-black">{item.label}</p>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                              {item.description}
                            </p>
                          </div>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-slate-100 bg-white p-5">
              <p className="text-center text-[10px] font-black uppercase tracking-[0.28em] text-slate-400">
                L’Union Fait La Force
              </p>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

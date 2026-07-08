// import {
//   ArrowLeft,
//   CalendarDays,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { useMemo, useState } from "react";

// const monthNames = [
//   "Janvier",
//   "Février",
//   "Mars",
//   "Avril",
//   "Mai",
//   "Juin",
//   "Juillet",
//   "Août",
//   "Septembre",
//   "Octobre",
//   "Novembre",
//   "Décembre",
// ];

// const weekDays = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

// const slots = [
//   "09:00 AM",
//   "09:30 AM",
//   "10:00 AM",
//   "10:30 AM",
//   "11:00 AM",
//   "11:30 AM",
//   "01:30 PM",
//   "02:00 PM",
// ];

// const isSameDay = (a, b) =>
//   a &&
//   b &&
//   a.getFullYear() === b.getFullYear() &&
//   a.getMonth() === b.getMonth() &&
//   a.getDate() === b.getDate();

// const formatDateLong = (date) =>
//   new Intl.DateTimeFormat("fr-FR", {
//     weekday: "long",
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   }).format(date);

// const getMonthDays = (currentMonth) => {
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();

//   const firstDay = new Date(year, month, 1);
//   const lastDay = new Date(year, month + 1, 0);
//   const startPadding = firstDay.getDay();

//   const days = [];

//   for (let i = 0; i < startPadding; i++) {
//     days.push(null);
//   }

//   for (let day = 1; day <= lastDay.getDate(); day++) {
//     days.push(new Date(year, month, day));
//   }

//   return days;
// };

// const getAvailability = (date) => {
//   if (!date) return "empty";

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const normalized = new Date(date);
//   normalized.setHours(0, 0, 0, 0);

//   const day = date.getDay();

//   if (normalized < today) return "past";
//   if (day === 0 || day === 6) return "closed";

//   const dateNumber = date.getDate();

//   if (dateNumber % 9 === 0) return "full";
//   if (dateNumber % 5 === 0) return "limited";

//   return "open";
// };

// const getDayStyles = (status, selected) => {
//   if (selected) {
//     return "border-primary bg-primary text-white shadow-xl shadow-primary/20";
//   }

//   const styles = {
//     open: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-100",
//     limited:
//       "border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-400 hover:bg-amber-100",
//     full: "border-red-100 bg-red-50 text-red-500 opacity-70",
//     closed: "border-slate-100 bg-slate-100 text-slate-300",
//     past: "border-slate-100 bg-slate-50 text-slate-300",
//   };

//   return styles[status] || "border-slate-100 bg-white text-slate-400";
// };

// export const RendezVousCalendarSection = ({
//   selectedService,
//   setSelectedService,
//   setConfirmedAppointment,
// }) => {
//   const today = new Date();

//   const [currentMonth, setCurrentMonth] = useState(
//     new Date(today.getFullYear(), today.getMonth(), 1),
//   );
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [selectedSlot, setSelectedSlot] = useState("");

//   const ServiceIcon = selectedService.icon;

//   const monthDays = useMemo(() => getMonthDays(currentMonth), [currentMonth]);

//   const availableSlots = useMemo(() => {
//     if (!selectedDate) return [];

//     const status = getAvailability(selectedDate);

//     if (status === "closed" || status === "past" || status === "full") {
//       return [];
//     }

//     if (status === "limited") {
//       return slots.slice(0, 3);
//     }

//     return slots;
//   }, [selectedDate]);

//   const selectedDateLabel = selectedDate
//     ? formatDateLong(selectedDate)
//     : "Sélectionnez une date";

//   const changeMonth = (direction) => {
//     setCurrentMonth((prev) => {
//       const next = new Date(prev);
//       next.setMonth(prev.getMonth() + direction);
//       return next;
//     });

//     setSelectedDate(null);
//     setSelectedSlot("");
//   };

//   const selectDate = (date) => {
//     const status = getAvailability(date);

//     if (status === "closed" || status === "past" || status === "full") return;

//     setSelectedDate(date);
//     setSelectedSlot("");
//   };

//   const confirmAppointment = () => {
//     if (!selectedDate || !selectedSlot) return;

//     setConfirmedAppointment({
//       service: selectedService.title,
//       date: formatDateLong(selectedDate),
//       time: selectedSlot,
//       folio: `HTI-RDV-${new Date().getFullYear()}-${Math.floor(
//         10000 + Math.random() * 90000,
//       )}`,
//     });
//   };

//   return (
//     <section
//       id="calendrier"
//       className="scroll-mt-28 bg-[#F7F8FB] px-5 py-24 md:px-8">
//       <div className="mx-auto max-w-7xl">
//         <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//           <div>
//             <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
//               Calendrier consulaire
//             </span>

//             <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-6xl">
//               Choisissez votre créneau.
//             </h2>
//           </div>

//           <button
//             type="button"
//             onClick={() => setSelectedService(null)}
//             className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-primary shadow-sm">
//             <ArrowLeft size={17} />
//             Changer de service
//           </button>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
//           <div className="rounded-[2.5rem] bg-white p-5 shadow-xl ring-1 ring-slate-100 md:p-8">
//             <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
//               <div>
//                 <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">
//                   Mois sélectionné
//                 </p>

//                 <h3 className="mt-2 text-3xl font-black text-primary">
//                   {monthNames[currentMonth.getMonth()]}{" "}
//                   {currentMonth.getFullYear()}
//                 </h3>
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => changeMonth(-1)}
//                   className="flex size-11 items-center justify-center rounded-full border border-slate-200 text-primary transition hover:bg-primary hover:text-white">
//                   <ChevronLeft size={20} />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => changeMonth(1)}
//                   className="flex size-11 items-center justify-center rounded-full border border-slate-200 text-primary transition hover:bg-primary hover:text-white">
//                   <ChevronRight size={20} />
//                 </button>
//               </div>
//             </div>

//             <div className="mb-6 flex flex-wrap gap-3 text-[10px] font-black uppercase">
//               <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">
//                 Disponible
//               </span>
//               <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-700">
//                 Limité
//               </span>
//               <span className="rounded-full bg-red-50 px-3 py-1.5 text-red-600">
//                 Complet
//               </span>
//               <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-400">
//                 Fermé
//               </span>
//             </div>

//             <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black uppercase text-slate-400">
//               {weekDays.map((day) => (
//                 <span key={day}>{day}</span>
//               ))}
//             </div>

//             <div className="mt-3 grid grid-cols-7 gap-2">
//               {monthDays.map((date, index) => {
//                 if (!date) {
//                   return <div key={`empty-${index}`} />;
//                 }

//                 const status = getAvailability(date);
//                 const selected = isSameDay(date, selectedDate);
//                 const disabled =
//                   status === "closed" || status === "past" || status === "full";

//                 return (
//                   <button
//                     key={date.toISOString()}
//                     type="button"
//                     onClick={() => selectDate(date)}
//                     disabled={disabled}
//                     className={`min-h-20 rounded-2xl border p-2 text-left transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${getDayStyles(
//                       status,
//                       selected,
//                     )}`}>
//                     <span className="block text-sm font-black">
//                       {date.getDate()}
//                     </span>

//                     <span className="mt-2 block text-[9px] font-black uppercase opacity-70">
//                       {selected
//                         ? "Sélectionné"
//                         : status === "open"
//                           ? "Ouvert"
//                           : status === "limited"
//                             ? "Limité"
//                             : status === "full"
//                               ? "Complet"
//                               : status === "past"
//                                 ? "Passé"
//                                 : "Fermé"}
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <aside className="overflow-hidden rounded-[2.5rem] bg-slate-950 text-white shadow-2xl">
//             <div className="bg-primary p-7">
//               <div className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
//                 <ServiceIcon size={25} />
//               </div>

//               <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-white/45">
//                 Service sélectionné
//               </p>

//               <h3 className="mt-2 text-3xl font-black">
//                 {selectedService.title}
//               </h3>

//               <div className="mt-6 border-t border-white/15 pt-5">
//                 <p className="text-xs text-white/45">Date sélectionnée</p>
//                 <p className="mt-1 font-black capitalize">
//                   {selectedDateLabel}
//                 </p>
//               </div>
//             </div>

//             <div className="p-7">
//               <p className="text-xs font-black uppercase tracking-[0.22em] text-white/40">
//                 Créneaux disponibles
//               </p>

//               {availableSlots.length > 0 ? (
//                 <div className="mt-5 grid grid-cols-2 gap-3">
//                   {availableSlots.map((slot) => (
//                     <button
//                       key={slot}
//                       type="button"
//                       onClick={() => setSelectedSlot(slot)}
//                       className={`rounded-2xl px-4 py-3 text-sm font-black transition ${
//                         selectedSlot === slot
//                           ? "bg-white text-primary"
//                           : "bg-white/10 text-white hover:bg-white hover:text-primary"
//                       }`}>
//                       {slot}
//                     </button>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="mt-5 rounded-[1.75rem] bg-white/10 p-5">
//                   <CalendarDays size={24} className="text-secondary" />
//                   <p className="mt-3 text-sm leading-7 text-white/65">
//                     Sélectionnez une date disponible pour afficher les créneaux.
//                   </p>
//                 </div>
//               )}

//               <button
//                 type="button"
//                 onClick={confirmAppointment}
//                 disabled={!selectedDate || !selectedSlot}
//                 className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40">
//                 Confirmer le rendez-vous
//                 <CalendarDays size={18} />
//               </button>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </section>
//   );
// };

import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useMemo, useState } from "react";

const monthNames = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

const weekDays = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

const slots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "01:30 PM",
  "02:00 PM",
];

const isSameDay = (a, b) =>
  a &&
  b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatDateLong = (date) =>
  new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

const getMonthDays = (currentMonth) => {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPadding = firstDay.getDay();

  const days = [];

  for (let i = 0; i < startPadding; i++) days.push(null);
  for (let day = 1; day <= lastDay.getDate(); day++) {
    days.push(new Date(year, month, day));
  }

  return days;
};

const getAvailability = (date) => {
  if (!date) return "empty";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);

  const day = date.getDay();

  if (normalized < today) return "past";
  if (day === 0 || day === 6) return "closed";

  const dateNumber = date.getDate();

  if (dateNumber % 9 === 0) return "full";
  if (dateNumber % 5 === 0) return "limited";

  return "open";
};

const getPlaces = (date) => {
  const status = getAvailability(date);

  if (status === "open") return 12;
  if (status === "limited") return 3;

  return 0;
};

const getDayStyles = (status, selected) => {
  if (selected) {
    return "border-primary bg-primary text-white shadow-xl shadow-primary/20";
  }

  const styles = {
    open: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-100",
    limited:
      "border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-400 hover:bg-amber-100",
    full: "border-red-100 bg-red-50 text-red-500 opacity-70",
    closed: "border-slate-100 bg-slate-100 text-slate-300",
    past: "border-slate-100 bg-slate-50 text-slate-300",
  };

  return styles[status] || "border-slate-100 bg-white text-slate-400";
};

export const RendezVousCalendarSection = ({
  selectedService,
  setSelectedService,
  setConfirmedAppointment,
}) => {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");

  const ServiceIcon = selectedService.icon;

  const monthDays = useMemo(() => getMonthDays(currentMonth), [currentMonth]);

  const selectedDateLabel = selectedDate
    ? formatDateLong(selectedDate)
    : "Sélectionnez une date";

  const selectedPlaces = selectedDate ? getPlaces(selectedDate) : 0;

  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];

    const status = getAvailability(selectedDate);

    if (status === "closed" || status === "past" || status === "full") {
      return [];
    }

    if (status === "limited") {
      return slots.slice(0, 3);
    }

    return slots;
  }, [selectedDate]);

  const changeMonth = (direction) => {
    setCurrentMonth((prev) => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + direction);
      return next;
    });

    setSelectedDate(null);
    setSelectedSlot("");
  };

  const selectDate = (date) => {
    const status = getAvailability(date);

    if (status === "closed" || status === "past" || status === "full") return;

    setSelectedDate(date);
    setSelectedSlot("");
  };

  const confirmAppointment = () => {
    if (!selectedDate || !selectedSlot) return;

    setConfirmedAppointment({
      service: selectedService.title,
      date: formatDateLong(selectedDate),
      time: selectedSlot,
      places: getPlaces(selectedDate),
      folio: `HTI-RDV-${new Date().getFullYear()}-${Math.floor(
        10000 + Math.random() * 90000,
      )}`,
    });
  };

  return (
    <section
      id="calendrier"
      className="scroll-mt-28 bg-[#F7F8FB] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
              Calendrier consulaire
            </span>

            <h2 className="text-2xl font-black leading-tight text-primary md:text-4xl">
              Choisissez votre créneau.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedService(null)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-primary shadow-sm">
            <ArrowLeft size={17} />
            Changer de service
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-slate-100 md:p-8">
            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="md:text-[9.5px] text-[9px] font-black uppercase tracking-[0.22em] text-slate-400">
                  Mois sélectionné
                </p>

                <h3 className="mt-2 md:text-3xl text-2xl font-black text-primary">
                  {monthNames[currentMonth.getMonth()]}{" "}
                  {currentMonth.getFullYear()}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  className="flex md:size-11 size-10 items-center justify-center rounded-full border border-slate-200 text-primary transition hover:bg-primary hover:text-white">
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  className="flex md:size-11 size-10 items-center justify-center rounded-full border border-slate-200 text-primary transition hover:bg-primary hover:text-white">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="mb-6 flex flex-wrap gap-3 md:text-[10px] text-[9px] font-black uppercase">
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">
                Disponible
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-700">
                Limité
              </span>
              <span className="rounded-full bg-red-50 px-3 py-1.5 text-red-600">
                Complet
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-400">
                Fermé
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center md:text-[10px] text-[9px] font-black uppercase text-slate-400">
              {weekDays.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-7 gap-2">
              {monthDays.map((date, index) => {
                if (!date) return <div key={`empty-${index}`} />;

                const status = getAvailability(date);
                const selected = isSameDay(date, selectedDate);
                const disabled =
                  status === "closed" || status === "past" || status === "full";

                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    onClick={() => selectDate(date)}
                    disabled={disabled}
                    className={`md:min-h-20 rounded-2xl border p-2 text-left transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${getDayStyles(
                      status,
                      selected,
                    )}`}>
                    <span className="md:block flex items-center justify-center md:text-sm text-[9.5px] font-black">
                      {date.getDate()}
                    </span>

                    <span className="hidden mt-2 md:block text-[9px] font-black uppercase opacity-70">
                      {selected
                        ? "Sélectionné"
                        : status === "open"
                          ? `${getPlaces(date)} places`
                          : status === "limited"
                            ? `${getPlaces(date)} places`
                            : status === "full"
                              ? "Complet"
                              : status === "past"
                                ? "Passé"
                                : "Fermé"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl">
            <div className="bg-primary p-7">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary">
                <ServiceIcon size={25} />
              </div>

              <p className="mt-5 text-[9.5px] font-black uppercase tracking-[0.22em] text-white/45">
                Service sélectionné
              </p>

              <h3 className="mt-2 text-3xl font-black">
                {selectedService.title}
              </h3>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
                <div>
                  <p className="text-xs text-white/45">Date</p>
                  <p className="mt-1 font-black capitalize">
                    {selectedDateLabel}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/45">Places</p>
                  <p className="mt-1 font-black text-secondary">
                    {selectedDate ? `${selectedPlaces} disponibles` : "—"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7">
              <p className="text-[9.5px] font-black uppercase tracking-[0.22em] text-white/40">
                Créneaux disponibles
              </p>

              {availableSlots.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-2xl px-4 py-3 text-[13px] font-black transition ${
                        selectedSlot === slot
                          ? "bg-white text-primary"
                          : "bg-white/10 text-white hover:bg-white hover:text-primary"
                      }`}>
                      {slot}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-[1.75rem] bg-white/10 p-5">
                  <CalendarDays size={24} className="text-secondary" />
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Sélectionnez une date disponible pour afficher les créneaux.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={confirmAppointment}
                disabled={!selectedDate || !selectedSlot}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-primary transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40">
                Confirmer le rendez-vous
                <CalendarDays size={18} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

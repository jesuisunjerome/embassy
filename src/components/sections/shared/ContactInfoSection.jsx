import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import {
  ArrowUpRight,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  PhoneForwarded,
  ShieldAlert,
} from "lucide-react";
import { useEffect, useState } from "react";
import L from "leaflet";

const offices = [
  {
    id: "cdmx",
    type: "Ambassade",
    name: "Ambassade d’Haïti au Mexique",
    city: "Ciudad de México",
    address: "Sierra Vertientes 840, Lomas de Chapultepec, CDMX",
    phone: "+52 55 5540 2316",
    email: "sos@ambassade-haiti.mx",
    position: [19.4279, -99.2089],
  },
  {
    id: "guadalajara",
    type: "Consulat honoraire",
    name: "Consulat Honoraire d’Haïti",
    city: "Guadalajara",
    address: "Zapopan, Jalisco",
    phone: "À confirmer",
    email: "À confirmer",
    position: [20.6736, -103.344],
  },
  {
    id: "tapachula",
    type: "Consulat",
    name: "Consulat d’Haïti",
    city: "Tapachula",
    address: "Tapachula, Chiapas",
    phone: "À confirmer",
    email: "À confirmer",
    position: [14.9056, -92.2634],
  },
];

const contactCards = [
  {
    title: "Urgence consulaire",
    value: "+52 55 5540 2316",
    desc: "Assistance prioritaire pour les situations critiques.",
    href: "tel:+525555402316",
    icon: PhoneForwarded,
    featured: true,
  },
  {
    title: "Email officiel",
    value: "sos@ambassade-haiti.mx",
    desc: "Pour les demandes consulaires urgentes.",
    href: "mailto:sos@ambassade-haiti.mx?subject=Urgence%20Consulaire&body=Bonjour,%20j'ai%20besoin%20d'assistance%20urgente.",
    icon: Mail,
  },
  {
    title: "Horaires",
    value: "Lun – Ven · 09:00 – 17:00",
    desc: "Services consulaires sur rendez-vous.",
    icon: Clock3,
  },
];

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapFlyTo({ selected }) {
  const map = useMap();

  useEffect(() => {
    if (selected?.position) {
      map.flyTo(selected.position, 6, {
        duration: 0.8,
      });
    }
  }, [map, selected]);

  return null;
}

export const ContactInfoSection = () => {
  const [selected, setSelected] = useState(offices[0]);

  const handlePhoneClick = (e) => {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (!isMobile) {
      e.preventDefault();

      const confirmCall = window.confirm("¿Deseas llamar al +52 55 5540 2316?");

      if (confirmCall) {
        window.location.href = "tel:+525555402316";
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,32,159,0.55),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(210,16,52,0.38),transparent_30%)]" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00209F] via-white to-[#D21034]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-xl mx-auto text-center mb-12">
          <span className="inline-flex items-center mb-5 gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-widest text-white">
            <ShieldAlert size={15} />
            Réseau consulaire
          </span>

          <h2 className="text-2xl font-black tracking-tight md:text-3xl mb-3">
            Une assistance officielle, proche et accessible.
          </h2>
          <p className="text-sm text-white/70">
            Sélectionnez une représentation sur la carte ou dans la liste pour
            consulter ses coordonnées, son adresse et les informations de
            contact.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid content-start gap-4">
            {contactCards.map((item) => {
              const Icon = item.icon;

              const CardContent = (
                <>
                  <div
                    className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${
                      item.featured
                        ? "bg-white text-secondary"
                        : "bg-white/10 text-white"
                    }`}>
                    <Icon size={24} />
                  </div>

                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/45">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-[16px] font-black text-white">
                      {item.value}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-white/65">
                      {item.desc}
                    </p>
                  </div>
                </>
              );

              if (item.href) {
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={
                      item.title === "Urgence consulaire"
                        ? handlePhoneClick
                        : undefined
                    }
                    className={`group flex items-start gap-4 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 ${
                      item.featured
                        ? "bg-secondary shadow-2xl shadow-secondary/20"
                        : "border border-white/10 bg-white/10 backdrop-blur hover:bg-white/15"
                    }`}>
                    {CardContent}

                    <ArrowUpRight
                      size={18}
                      className="ml-auto shrink-0 text-white/45 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                    />
                  </a>
                );
              }

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                  {CardContent}
                </div>
              );
            })}

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="mb-3 px-2 text-xs font-black uppercase tracking-[0.22em] text-white/45">
                Représentations
              </p>

              <div className="space-y-2">
                {offices.map((office) => (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setSelected(office)}
                    className={`w-full rounded-xl  p-4 text-left transition ${
                      selected.id === office.id
                        ? "bg-white text-slate-900"
                        : "bg-white/10 text-white hover:bg-white/15"
                    }`}>
                    <p
                      className={`text-[9.5px] font-black uppercase tracking-widest ${
                        selected.id === office.id
                          ? "text-secondary"
                          : "text-white/45"
                      }`}>
                      {office.type}
                    </p>

                    <h3
                      className={`mt-2 text-base font-black ${
                        selected.id === office.id
                          ? "text-primary"
                          : "text-white"
                      }`}>
                      {office.city}
                    </h3>

                    <p
                      className={`mt-1 text-sm ${
                        selected.id === office.id
                          ? "text-slate-500"
                          : "text-white/60"
                      }`}>
                      {office.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
            <div className="rounded-t-2xl bg-white p-7 text-slate-900">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-secondary">
                    Localisation officielle
                  </p>

                  <h3 className="mt-3 text-2xl font-black text-primary">
                    {selected.city}
                  </h3>

                  <p className="mt-3 max-w-xl text-xs leading-7 text-slate-500">
                    {selected.name} · {selected.address}
                  </p>
                </div>

                <a
                  href={`https://www.openstreetmap.org/?mlat=${selected.position[0]}&mlon=${selected.position[1]}#map=14/${selected.position[0]}/${selected.position[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-black text-white transition hover:bg-primary/90">
                  Ouvrir la carte
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="relative h-[560px] overflow-hidden rounded-b-2xl">
              <MapContainer
                center={selected.position}
                zoom={5}
                scrollWheelZoom={false}
                className="z-0 h-full w-full">
                <MapFlyTo selected={selected} />

                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {offices.map((office) => (
                  <Marker
                    key={office.id}
                    position={office.position}
                    icon={markerIcon}
                    eventHandlers={{
                      click: () => setSelected(office),
                    }}>
                    <Popup>
                      <strong>{office.name}</strong>
                      <br />
                      {office.city}
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>

              <div className="absolute bottom-0 z-[500] rounded-tr-2xl bg-slate-950/85 p-4 text-white shadow-2xl backdrop-blur md:left-auto md:w-[420px]">
                <p className="text-[10px] font-black uppercase tracking-widest text-white/45">
                  {selected.type}
                </p>

                <h3 className="mt-2 text-xl font-black">{selected.city}</h3>

                <p className="mt-3 flex gap-2 text-xs leading-6 text-white/70">
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  {selected.address}
                </p>

                <p className="mt-3 flex gap-2 text-xs text-white/70">
                  <Phone size={16} className="shrink-0" />
                  {selected.phone}
                </p>

                <p className="mt-3 flex gap-2 text-xs text-white/70">
                  <Mail size={16} className="shrink-0" />
                  {selected.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-[9.5px] font-black uppercase tracking-[0.35em] text-white/30">
          L’Union Fait La Force
        </p>
      </div>
    </section>
  );
};

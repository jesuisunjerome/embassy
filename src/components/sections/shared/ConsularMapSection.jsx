import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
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

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export const ConsularMapSection = () => {
  const [selected, setSelected] = useState(offices[0]);

  return (
    <section className="bg-slate-950 px-5 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="rounded-2xl bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/70">
            Réseau consulaire
          </span>

          <h2 className="mt-6 max-w-4xl text-4xl font-black md:text-6xl">
            Trouvez la représentation consulaire la plus proche.
          </h2>
        </div>

        <div className="grid overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/10 lg:grid-cols-[360px_1fr]">
          <aside className="space-y-3 p-5">
            {offices.map((office) => (
              <button
                key={office.id}
                onClick={() => setSelected(office)}
                className={`w-full rounded-3xl p-5 text-left transition ${
                  selected.id === office.id
                    ? "bg-white text-primary"
                    : "bg-white/10 text-white hover:bg-white/15"
                }`}>
                <p className="text-xs font-black uppercase tracking-widest opacity-60">
                  {office.type}
                </p>
                <h3 className="mt-2 text-lg font-black">{office.city}</h3>
                <p className="mt-1 text-sm opacity-70">{office.name}</p>
              </button>
            ))}
          </aside>

          <div className="relative h-[620px]">
            <MapContainer
              center={selected.position}
              zoom={5}
              scrollWheelZoom={false}
              className="h-full w-full">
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

            <div className="absolute bottom-5 left-5 right-5 z-[500] rounded-[2rem] bg-slate-950/85 p-5 backdrop-blur md:left-auto md:w-[420px]">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">
                {selected.type}
              </p>

              <h3 className="mt-2 text-2xl font-black">{selected.city}</h3>

              <p className="mt-3 flex gap-2 text-sm text-white/70">
                <MapPin size={16} />
                {selected.address}
              </p>

              <p className="mt-3 flex gap-2 text-sm text-white/70">
                <Phone size={16} />
                {selected.phone}
              </p>

              <p className="mt-3 flex gap-2 text-sm text-white/70">
                <Mail size={16} />
                {selected.email}
              </p>

              <a
                href={`https://www.openstreetmap.org/?mlat=${selected.position[0]}&mlon=${selected.position[1]}#map=14/${selected.position[0]}/${selected.position[1]}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-black text-primary">
                Ouvrir la carte
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const languages = [
  { code: "FR", label: "Français", flag: "🇫🇷" },
  { code: "ES", label: "Español", flag: "🇪🇸" },
  { code: "HT", label: "Kreyòl", flag: "🇭🇹" },
];

export function LanguageDropdown() {
  const [selected, setSelected] = useState(languages[0]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative z-[90]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/10"
      >
        <Globe2 size={14} />
        <span>{selected.code}</span>
        <ChevronDown
          size={13}
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-1000 mt-2 w-44 overflow-hidden rounded-xl bg-white py-2 shadow-2xl ring-1 ring-black/5">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setSelected(lang);
                setOpen(false);
              }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50"
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

import { Clock, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { LanguageDropdown } from "../components/ui/LanguageDropdown";

export default function Topbar() {
  return (
    <div className="relative z-100 bg-primary/80 px-5 text-white">
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-3 py-2 text-xs md:text-sm">
        <div className="flex min-w-0 items-center gap-4 overflow-hidden">
          <a
            href="tel:+525555551234"
            className="flex shrink-0 items-center gap-1 text-[13px]"
          >
            <Phone size={14} />
            <span className="hidden sm:inline">+52 55 5555 1234</span>
          </a>

          <a
            href="mailto:contact@ambassade-haiti.mx"
            className="hidden items-center gap-1 lg:flex text-[13px]"
          >
            <Mail size={14} />
            <span>contact@ambassade-haiti.mx</span>
          </a>

          <div className="hidden items-center gap-1 xl:flex text-[13px]">
            <Clock size={14} />
            <span>Lun–Ven · 09:00–17:00</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/urgences"
            className="rounded-full bg-secondary px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wide text-white md:px-4"
          >
            Urgence
          </Link>

          <LanguageDropdown />
        </div>
      </div>
    </div>
  );
}

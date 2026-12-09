import { MapPin, MessageCircle } from "lucide-react";
import {
  CONTACT_DISPLAY,
  CONTACT_PERSON,
  buildWhatsAppUrl,
} from "../data/properties";

const NAV_LINKS = [
  { href: "#unggulan", label: "Tipe Rumah" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#denah", label: "Denah" },
  { href: "#site-plan", label: "Site Plan" },
  { href: "#anggaran", label: "Anggaran & KPR" },
];

export default function Footer() {
  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya ingin bertanya mengenai unit di Perumahan Fhaira Regency 2.`,
  );

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-sm font-bold tracking-tight text-zinc-900">
              Fhaira Regency 2
            </p>
            <p className="mt-1 text-xs text-zinc-500">by Fhaira Property</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-600">
              Desain Scandinavian pertama di Kota Pariaman.
            </p>
            <p className="mt-3 inline-flex items-start gap-1.5 text-xs text-zinc-500">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Kelurahan Taratak, Kota Pariaman
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="md:col-span-3 md:col-start-7"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Jelajahi
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm md:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-600 transition-colors hover:text-zinc-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Hubungi Kami
            </p>
            <p className="mt-4 text-sm font-medium text-zinc-900">
              {CONTACT_PERSON}
            </p>
            <p className="text-sm tabular-nums text-zinc-500">
              {CONTACT_DISPLAY}
            </p>
            {/* <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 active:bg-emerald-900 md:h-11"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp
            </a> */}
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-6 text-xs text-zinc-400">
          © {new Date().getFullYear()} Fhaira Property. Seluruh hak cipta
          dilindungi.
        </div>
      </div>
    </footer>
  );
}

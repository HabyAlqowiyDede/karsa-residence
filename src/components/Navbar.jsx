import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { CONTACT_PERSON, buildWhatsAppUrl } from "../data/properties";

const NAV_LINKS = [
  { label: "Tipe Rumah", href: "#unggulan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Bentuk & Denah", href: "#bentuk-bangunan" },
  { label: "Site Plan", href: "#site-plan" },
  { label: "Anggaran & KPR", href: "#anggaran" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya tertarik mendapatkan informasi brosur & ketersediaan unit Perumahan Fhaira Regency 2 di Kota Pariaman.`,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-colors hover:text-zinc-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Hubungi {CONTACT_PERSON} (WA)
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-2 text-zinc-700 lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Chat {CONTACT_PERSON} via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

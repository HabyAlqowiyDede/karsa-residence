import { MessageCircle } from 'lucide-react';
import { CONTACT_DISPLAY, CONTACT_PERSON, buildWhatsAppUrl } from '../data/properties';

export default function Footer() {
  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya ingin bertanya mengenai unit di Perumahan Fhaira Regency 2.`
  );

  return (
    <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-12 text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-bold tracking-tight text-zinc-900">
            FHAIRA REGENCY 2 — FHAIRA PROPERTY
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Kelurahan Taratak, Kota Pariaman • Desain Scandinavian Pertama di Kota Pariaman
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <a href="#unggulan" className="hover:text-zinc-900">
            Tipe Rumah
          </a>
          <a href="#keunggulan" className="hover:text-zinc-900">
            Keunggulan
          </a>
          <a href="#denah" className="hover:text-zinc-900">
            Denah
          </a>
          <a href="#site-plan" className="hover:text-zinc-900">
            Site Plan
          </a>
          <a href="#anggaran" className="hover:text-zinc-900">
            Anggaran & KPR
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 font-semibold text-white hover:bg-emerald-800"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WA {CONTACT_PERSON} ({CONTACT_DISPLAY})
          </a>
        </div>
      </div>
    </footer>
  );
}

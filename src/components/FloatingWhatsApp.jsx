import { MessageCircle } from 'lucide-react';
import { CONTACT_PERSON, buildWhatsAppUrl } from '../data/properties';

export default function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya ingin konsultasi unit Perumahan Fhaira Regency 2.`
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi ${CONTACT_PERSON} via WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-xs font-bold text-white shadow-md ring-2 ring-white transition-all hover:bg-emerald-800 active:scale-95"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Chat {CONTACT_PERSON} (WA)</span>
    </a>
  );
}

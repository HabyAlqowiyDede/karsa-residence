import { useEffect, useState } from 'react';
import { Expand, MessageCircle, X } from 'lucide-react';
import { CONTACT_PERSON, HOUSE_TYPES, buildWhatsAppUrl } from '../data/properties';

const GALLERY_VIEWS = [
  {
    id: 'type-36',
    label: 'Type 36+/90 (Tampak Deret)',
    subtitle: 'Fasad Scandinavian Type 36+/90 — Fhaira Regency 2',
    image: '/images/fhaira-type36-real.jpg',
    notes: HOUSE_TYPES[0].architectureNotes,
  },
  {
    id: 'type-45',
    label: 'Type 45/100 (Fasad & Cluster)',
    subtitle: 'Fasad Scandinavian Type 45/100 & Jalan Cor Beton 9 Meter',
    image: '/images/fhaira-type45-real.jpg',
    notes: HOUSE_TYPES[1].architectureNotes,
  },
];

export default function ArchitectureSection({ selectedUnitId }) {
  const [activeViewId, setActiveViewId] = useState(
    selectedUnitId === 'type-45' ? 'type-45' : 'type-36'
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveViewId(selectedUnitId === 'type-45' ? 'type-45' : 'type-36');
  }, [selectedUnitId]);

  const currentView =
    GALLERY_VIEWS.find((v) => v.id === activeViewId) || GALLERY_VIEWS[0];

  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya tertarik melihat langsung bentuk bangunan ${currentView.label} Perumahan Fhaira Regency 2 di lokasi.`
  );

  return (
    <section id="bentuk-bangunan" className="border-b border-zinc-200 bg-[#FAFAFA] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Bentuk Bangunan & Kawasan
            </span>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
              Arsitektur Scandinavian Minimalis
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_VIEWS.map((view) => (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveViewId(view.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  view.id === activeViewId
                    ? 'bg-zinc-900 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white">
              <img
                src={currentView.image}
                alt={currentView.label}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-lg bg-zinc-900/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-zinc-900"
              >
                <Expand className="h-3.5 w-3.5" />
                Perbesar
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-6 sm:p-7 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Karakteristik Arsitektur
            </p>
            <h3 className="mt-1 font-serif text-2xl text-zinc-900">{currentView.label}</h3>
            <p className="mt-1 text-sm text-zinc-500">{currentView.subtitle}</p>

            <div className="mt-6 divide-y divide-zinc-100 border-y border-zinc-100">
              {currentView.notes.map((note, idx) => (
                <div key={note} className="flex items-start gap-3 py-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-zinc-900 text-[11px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-700">{note}</p>
                </div>
              ))}
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              Jadwalkan Survei Unit via WA {CONTACT_PERSON}
            </a>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-lg bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 rounded-lg bg-zinc-900/80 p-2 text-white hover:bg-zinc-800"
              aria-label="Tutup gambar"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={currentView.image}
              alt={currentView.label}
              className="max-h-[82vh] w-full object-contain"
            />
            <div className="bg-zinc-950 px-5 py-3 text-white">
              <p className="font-serif text-lg">{currentView.label}</p>
              <p className="text-xs text-zinc-400">{currentView.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

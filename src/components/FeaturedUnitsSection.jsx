import { Bath, BedDouble, Car, Maximize2, MessageCircle } from 'lucide-react';
import { CONTACT_PERSON, HOUSE_TYPES, buildWhatsAppUrl, formatRupiah } from '../data/properties';

export default function FeaturedUnitsSection({ selectedUnitId, onSelectUnit }) {
  const handleJump = (unitId, targetId) => {
    onSelectUnit(unitId);
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="unggulan" className="border-b border-zinc-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Pilihan Tipe Unit
            </span>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
              Type 36+/90 & Type 45/100
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600">
            Pilih unit subsidi atau komersil dengan harga transparan, cicilan ringan, dan desain
            Scandinavian modern.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {HOUSE_TYPES.map((unit) => {
            const isSelected = unit.id === selectedUnitId;
            const waUrl = buildWhatsAppUrl(
              `Halo Kak ${CONTACT_PERSON}, saya tertarik dengan *${unit.code}* (${unit.category}) di Fhaira Regency 2. Harga Cash ${formatRupiah(
                unit.priceCash
              )}. Boleh info blok yang masih tersedia?`
            );

            return (
              <article
                key={unit.id}
                className={`flex flex-col overflow-hidden rounded-lg border bg-white transition-colors ${
                  isSelected
                    ? 'border-zinc-900'
                    : 'border-zinc-200 hover:border-zinc-400'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
                  <img
                    src={unit.image}
                    alt={unit.code}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div className="absolute left-3.5 top-3.5 flex gap-2">
                    <span className="rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-zinc-900">
                      {unit.category}
                    </span>
                    <span className="rounded-md bg-zinc-900/90 px-2.5 py-1 text-xs font-semibold text-white">
                      Booking Fee Rp 5 Jt
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-100 pb-5">
                    <div>
                      <h3 className="font-serif text-2xl text-zinc-900">{unit.code}</h3>
                      <p className="mt-0.5 text-xs text-zinc-500">{unit.tagline}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                        Harga Cash
                      </p>
                      <p className="text-2xl font-extrabold tabular-nums text-zinc-900">
                        {formatRupiah(unit.priceCash)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-4 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-[#FAFAFA] py-3 text-center">
                    <div>
                      <Maximize2 className="mx-auto h-4 w-4 text-zinc-500" />
                      <p className="mt-1 text-xs font-bold text-zinc-900">
                        {unit.buildingArea}/{unit.landArea} m²
                      </p>
                      <p className="text-[10px] text-zinc-400">LB / LT</p>
                    </div>
                    <div>
                      <BedDouble className="mx-auto h-4 w-4 text-zinc-500" />
                      <p className="mt-1 text-xs font-bold text-zinc-900">{unit.bedrooms} KT</p>
                      <p className="text-[10px] text-zinc-400">K. Tidur</p>
                    </div>
                    <div>
                      <Bath className="mx-auto h-4 w-4 text-zinc-500" />
                      <p className="mt-1 text-xs font-bold text-zinc-900">{unit.bathrooms} KM</p>
                      <p className="text-[10px] text-zinc-400">K. Mandi</p>
                    </div>
                    <div>
                      <Car className="mx-auto h-4 w-4 text-zinc-500" />
                      <p className="mt-1 text-xs font-bold text-zinc-900">{unit.carports} Mobil</p>
                      <p className="text-[10px] text-zinc-400">Carport</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-lg border border-zinc-200 p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-600">
                      <span>
                        DP Minimal:{' '}
                        <strong className="text-zinc-900">{formatRupiah(unit.dpMinimal)}</strong>
                      </span>
                      <span>
                        Plafon KPR:{' '}
                        <strong className="text-zinc-900">{formatRupiah(unit.plafonKpr)}</strong>
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-zinc-100 pt-3 text-center">
                      {[10, 15, 20].map((tenor) => (
                        <div key={tenor} className="rounded-md bg-zinc-50 px-2 py-2">
                          <p className="text-[10px] font-semibold uppercase text-zinc-400">
                            {tenor} Tahun
                          </p>
                          <p className="mt-0.5 text-xs font-bold tabular-nums text-zinc-900">
                            {formatRupiah(unit.installments[tenor])}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 sm:mt-auto sm:pt-6">
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleJump(unit.id, 'bentuk-bangunan')}
                        className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
                      >
                        Bentuk & Denah
                      </button>
                      <button
                        type="button"
                        onClick={() => handleJump(unit.id, 'anggaran')}
                        className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
                      >
                        Rincian Anggaran
                      </button>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Tanya {unit.shortName} via WA {CONTACT_PERSON}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

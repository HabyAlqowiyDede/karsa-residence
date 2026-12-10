import { Bath, BedDouble, Car, Maximize2, MessageCircle } from "lucide-react";
import {
  CONTACT_PERSON,
  HOUSE_TYPES,
  buildWhatsAppUrl,
  formatRupiah,
} from "../data/properties";

export default function FeaturedUnitsSection({ onSelectUnit }) {
  const handleGoToBudget = (unitId) => {
    onSelectUnit?.(unitId);
    const el = document.getElementById("anggaran");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="unggulan"
      className="border-b border-zinc-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Pilihan Tipe Unit
            </p>
            <h2 className="mt-1.5 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
              Type 36+/90 &amp; Type 45/100
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Bandingkan unit subsidi dan komersil dengan harga jelas, spesifikasi
            ruang, serta estimasi cicilan bulanan.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-8">
          {HOUSE_TYPES.map((unit) => {
            const waUrl = buildWhatsAppUrl(
              `Halo Kak ${CONTACT_PERSON}, saya tertarik dengan *${unit.code}* (${unit.category}) di Fhaira Regency 2. Harga Cash ${formatRupiah(
                unit.priceCash,
              )}. Boleh info unit yang masih tersedia?`,
            );

            return (
              <article
                key={unit.id}
                className="flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white outline-none focus:outline-none"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
                  <img
                    src={unit.image}
                    alt={unit.code}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-zinc-900 shadow-xs">
                    {unit.category} · Booking Rp 5 Jt
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
                    <div>
                      <h3 className="font-serif text-2xl leading-tight text-zinc-900">
                        {unit.code}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                        {unit.tagline}
                      </p>
                    </div>
                    <div className="shrink-0 text-right tabular-nums">
                      <span className="block text-[11px] font-medium text-zinc-500">
                        Harga Cash
                      </span>
                      <span className="mt-0.5 block text-xl font-bold text-zinc-900 sm:text-2xl">
                        {formatRupiah(unit.priceCash)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-4 divide-x divide-zinc-200 rounded-lg border border-zinc-200/80 bg-zinc-50/80 py-2.5 text-center">
                    <div className="px-1">
                      <Maximize2 className="mx-auto h-3.5 w-3.5 text-zinc-500" />
                      <p className="mt-1 text-xs font-semibold tabular-nums text-zinc-900">
                        {unit.buildingArea}/{unit.landArea} m²
                      </p>
                      <p className="text-[11px] text-zinc-500">LB / LT</p>
                    </div>
                    <div className="px-1">
                      <BedDouble className="mx-auto h-3.5 w-3.5 text-zinc-500" />
                      <p className="mt-1 text-xs font-semibold tabular-nums text-zinc-900">
                        {unit.bedrooms} KT
                      </p>
                      <p className="text-[11px] text-zinc-500">K. Tidur</p>
                    </div>
                    <div className="px-1">
                      <Bath className="mx-auto h-3.5 w-3.5 text-zinc-500" />
                      <p className="mt-1 text-xs font-semibold tabular-nums text-zinc-900">
                        {unit.bathrooms} KM
                      </p>
                      <p className="text-[11px] text-zinc-500">K. Mandi</p>
                    </div>
                    <div className="px-1">
                      <Car className="mx-auto h-3.5 w-3.5 text-zinc-500" />
                      <p className="mt-1 text-xs font-semibold tabular-nums text-zinc-900">
                        {unit.carports} Mobil
                      </p>
                      <p className="text-[11px] text-zinc-500">Carport</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-zinc-200/80 bg-[#FAFAFA] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                      <span className="text-zinc-600">
                        DP Min:{" "}
                        <strong className="font-semibold text-zinc-900">
                          {formatRupiah(unit.dpMinimal)}
                        </strong>
                      </span>
                      <span className="text-zinc-600">
                        Plafon:{" "}
                        <strong className="font-semibold text-zinc-900">
                          {formatRupiah(unit.plafonKpr)}
                        </strong>
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-zinc-200/70 pt-2.5 text-center tabular-nums">
                      {[10, 15, 20].map((tenor) => (
                        <div
                          key={tenor}
                          className="rounded-lg border border-zinc-100 bg-white px-2 py-1.5"
                        >
                          <p className="text-[11px] font-medium text-zinc-500">
                            {tenor} Thn
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-zinc-900">
                            {formatRupiah(unit.installments[tenor])}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 sm:mt-auto sm:pt-5">
                    <button
                      type="button"
                      onClick={() => handleGoToBudget(unit.id)}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-50 focus:outline-none"
                    >
                      Lihat Rincian Anggaran
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus:outline-none"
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

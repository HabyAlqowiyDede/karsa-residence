import { BROCHURE_TERMS, HOUSE_TYPES, formatRupiah } from "../data/properties";
import { ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function BudgetCalculatorSection({ onSelectUnit }) {
  const [showTerms, setShowTerms] = useState(false);

  return (
    <section
      id="anggaran"
      className="border-b border-zinc-200 bg-[#FAFAFA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Anggaran, Tabel KPR &amp; Rincian Biaya
          </span>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
            Skema Harga &amp; Anggaran Resmi Brosur
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Seluruh rincian harga cash, DP minimal, plafon KPR, angsuran, hingga
            ketentuan pembelian disajikan secara transparan.
          </p>
        </div>

        {/* TAMPILAN MOBILE: Card per Tipe Rumah */}
        <div className="mt-8 space-y-4 md:hidden">
          {HOUSE_TYPES.map((unit) => (
            <div
              key={unit.id}
              onClick={() => onSelectUnit?.(unit.id)}
              className="rounded-lg border border-zinc-200 bg-white p-5 focus:outline-none"
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-3.5">
                <div>
                  <h3 className="text-base font-bold text-zinc-900">
                    {unit.shortName}
                  </h3>
                  <span className="text-xs text-zinc-500">{unit.category}</span>
                </div>
                <div className="text-right tabular-nums">
                  <span className="block text-[11px] font-medium text-zinc-500">
                    Harga Cash
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-zinc-900">
                    {formatRupiah(unit.priceCash)}
                  </span>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs tabular-nums">
                <div className="rounded-lg bg-zinc-50 p-2.5">
                  <span className="block text-zinc-500">DP Minimal</span>
                  <span className="mt-0.5 block font-semibold text-zinc-900">
                    {formatRupiah(unit.dpMinimal)}
                  </span>
                </div>
                <div className="rounded-lg bg-zinc-50 p-2.5">
                  <span className="block text-zinc-500">Plafon KPR</span>
                  <span className="mt-0.5 block font-semibold text-zinc-900">
                    {formatRupiah(unit.plafonKpr)}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Angsuran KPR / Bulan
                </span>
                <div className="mt-2 grid grid-cols-3 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-[#FAFAFA] py-2.5 text-center tabular-nums">
                  <div className="px-1.5">
                    <span className="block text-[11px] text-zinc-500">
                      10 Thn
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-zinc-900">
                      {formatRupiah(unit.installments[10])}
                    </span>
                  </div>
                  <div className="px-1.5">
                    <span className="block text-[11px] text-zinc-500">
                      15 Thn
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-zinc-900">
                      {formatRupiah(unit.installments[15])}
                    </span>
                  </div>
                  <div className="px-1.5">
                    <span className="block text-[11px] text-zinc-500">
                      20 Thn
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-zinc-900">
                      {formatRupiah(unit.installments[20])}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* TAMPILAN DESKTOP / TABLET: Tabel Clean */}
        <div className="mt-10 hidden overflow-hidden rounded-lg border border-zinc-200 bg-white md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-zinc-200 bg-[#FAFAFA] text-xs uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Type</th>
                  <th className="px-5 py-3.5 font-semibold">Harga Cash</th>
                  <th className="px-5 py-3.5 font-semibold">DP Minimal</th>
                  <th className="px-5 py-3.5 font-semibold">Plafon KPR</th>
                  <th className="px-5 py-3.5 font-semibold">10 Tahun</th>
                  <th className="px-5 py-3.5 font-semibold">15 Tahun</th>
                  <th className="px-5 py-3.5 font-semibold">20 Tahun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 bg-white tabular-nums">
                {HOUSE_TYPES.map((unit) => (
                  <tr
                    key={unit.id}
                    onClick={() => onSelectUnit?.(unit.id)}
                    className="bg-white focus:outline-none"
                  >
                    <td className="px-5 py-4 font-bold text-zinc-900">
                      {unit.shortName}
                      <span className="block text-[11px] font-normal text-zinc-500">
                        {unit.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-zinc-900">
                      {formatRupiah(unit.priceCash)}
                    </td>
                    <td className="px-5 py-4 text-zinc-700">
                      {formatRupiah(unit.dpMinimal)}
                    </td>
                    <td className="px-5 py-4 text-zinc-700">
                      {formatRupiah(unit.plafonKpr)}
                    </td>
                    <td className="px-5 py-4 font-medium text-zinc-900">
                      {formatRupiah(unit.installments[10])}
                    </td>
                    <td className="px-5 py-4 font-medium text-zinc-900">
                      {formatRupiah(unit.installments[15])}
                    </td>
                    <td className="px-5 py-4 font-medium text-zinc-900">
                      {formatRupiah(unit.installments[20])}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* KETENTUAN PEMBELIAN */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white">
          <button
            type="button"
            onClick={() => setShowTerms(!showTerms)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none sm:px-6"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
              Keterangan &amp; Ketentuan Pembelian Resmi (Poin 2 – 11)
            </span>
            {showTerms ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-zinc-500" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" />
            )}
          </button>

          {showTerms && (
            <div className="border-t border-zinc-100 px-5 py-5 sm:px-6">
              <ol className="grid gap-2.5 text-xs leading-relaxed text-zinc-600 sm:grid-cols-2">
                {BROCHURE_TERMS.map((term, idx) => (
                  <li key={term} className="flex gap-2">
                    <span className="font-bold text-zinc-900">{idx + 2}.</span>
                    <span>{term}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

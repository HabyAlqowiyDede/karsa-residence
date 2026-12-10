import {
  BROCHURE_TERMS,
  HOUSE_TYPES,
  SUBSIDY_BUDGET_BREAKDOWN,
  formatRupiah,
} from "../data/properties";
import { ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function BudgetCalculatorSection({
  selectedUnitId,
  onSelectUnit,
}) {
  const activeUnit =
    HOUSE_TYPES.find((u) => u.id === selectedUnitId) || HOUSE_TYPES[0];
  const [showTerms, setShowTerms] = useState(false);

  return (
    <section
      id="anggaran"
      className="border-b border-zinc-200 bg-[#FAFAFA] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Anggaran, Tabel KPR & Rincian Biaya
          </span>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
            Skema Harga & Anggaran Resmi Brosur
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Seluruh rincian harga cash, DP minimal, plafon KPR, angsuran, hingga
            rincian biaya sampai akad disajikan secara transparan.
          </p>
        </div>

        {/* TAMPILAN MOBILE: Card per Tipe Rumah (Muncul di layar < md) */}
        <div className="mt-10 space-y-4 md:hidden">
          {HOUSE_TYPES.map((unit) => {
            const isSelected = unit.id === activeUnit.id;
            return (
              <div
                key={unit.id}
                onClick={() => onSelectUnit?.(unit.id)}
                className={`cursor-pointer rounded-lg border bg-white p-5 transition-colors ${
                  isSelected
                    ? "border-zinc-900 ring-1 ring-zinc-900"
                    : "border-zinc-200"
                }`}
              >
                <div className="flex items-start justify-between border-b border-zinc-100 pb-3.5">
                  <div>
                    <h3 className="text-base font-bold text-zinc-900">
                      {unit.shortName}
                    </h3>
                    <span className="text-xs text-zinc-500">
                      {unit.category}
                    </span>
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="block text-[11px] uppercase tracking-wider text-zinc-400">
                      Harga Cash
                    </span>
                    <span className="text-sm font-bold text-zinc-900">
                      {formatRupiah(unit.priceCash)}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs tabular-nums">
                  <div className="rounded-md bg-zinc-50 p-2.5">
                    <span className="block text-zinc-500">DP Minimal</span>
                    <span className="mt-0.5 block font-semibold text-zinc-900">
                      {formatRupiah(unit.dpMinimal)}
                    </span>
                  </div>
                  <div className="rounded-md bg-zinc-50 p-2.5">
                    <span className="block text-zinc-500">Plafon KPR</span>
                    <span className="mt-0.5 block font-semibold text-zinc-900">
                      {formatRupiah(unit.plafonKpr)}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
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
            );
          })}
        </div>

        {/* TAMPILAN DESKTOP / TABLET: Tabel Lengkap (Muncul di layar >= md) */}
        <div className="mt-10 hidden overflow-hidden rounded-lg border border-zinc-200 bg-white md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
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
              <tbody className="divide-y divide-zinc-100 tabular-nums">
                {HOUSE_TYPES.map((unit) => (
                  <tr
                    key={unit.id}
                    onClick={() => onSelectUnit?.(unit.id)}
                    className={`cursor-pointer transition-colors ${
                      unit.id === activeUnit.id
                        ? "bg-zinc-50"
                        : "hover:bg-zinc-50/60"
                    }`}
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

        {/* RINCIAN ANGGARAN POIN 1 */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-zinc-200 bg-white p-5 sm:p-6 lg:col-span-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Rincian Anggaran Poin 1
            </span>
            <h3 className="mt-1 font-serif text-2xl text-zinc-900">
              Biaya-Biaya Rumah Subsidi (Type 36+)
            </h3>

            <div className="mt-6 space-y-3 text-sm tabular-nums">
              {SUBSIDY_BUDGET_BREAKDOWN.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-2.5"
                >
                  <span className="text-zinc-600">{item.label}</span>
                  <span className="shrink-0 font-semibold text-zinc-900">
                    {formatRupiah(item.amount)}
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between gap-4 pt-1 font-semibold text-zinc-900">
                <span>Jumlah</span>
                <span className="shrink-0">
                  {formatRupiah(SUBSIDY_BUDGET_BREAKDOWN.subtotal)}
                </span>
              </div>

              <div className="space-y-2 rounded-lg border border-zinc-100 bg-[#FAFAFA] p-3.5 text-xs">
                {SUBSIDY_BUDGET_BREAKDOWN.deductions.map((ded) => (
                  <div
                    key={ded.label}
                    className="flex items-start justify-between gap-4 text-emerald-700"
                  >
                    <span>{ded.label}</span>
                    <span className="shrink-0 font-bold">
                      − {formatRupiah(ded.amount)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 rounded-lg bg-zinc-900 px-4 py-4 text-white sm:px-5">
                <span className="text-xs font-semibold sm:text-sm">
                  Total Biaya Sampai Akad
                </span>
                <span className="shrink-0 text-base font-extrabold text-amber-300 sm:text-lg">
                  {formatRupiah(SUBSIDY_BUDGET_BREAKDOWN.totalUntilAkad)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* KETENTUAN PEMBELIAN */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white">
          <button
            type="button"
            onClick={() => setShowTerms(!showTerms)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
              Keterangan & Ketentuan Pembelian Resmi (Poin 2 – 11)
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

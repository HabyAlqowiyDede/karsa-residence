import { useState } from "react";
import {
  Calculator,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  BROCHURE_TERMS,
  CONTACT_PERSON,
  HOUSE_TYPES,
  SUBSIDY_BUDGET_BREAKDOWN,
  buildWhatsAppUrl,
  formatRupiah,
} from "../data/properties";

export default function BudgetCalculatorSection({
  selectedUnitId,
  onSelectUnit,
}) {
  const activeUnit =
    HOUSE_TYPES.find((u) => u.id === selectedUnitId) || HOUSE_TYPES[0];
  const [extraDp, setExtraDp] = useState(0);
  const [selectedTenor, setSelectedTenor] = useState(15);
  const [showTerms, setShowTerms] = useState(false);

  const effectivePlafon = Math.max(20000000, activeUnit.plafonKpr - extraDp);
  const ratio = effectivePlafon / activeUnit.plafonKpr;
  const officialInstallment = activeUnit.installments[selectedTenor];
  const simulatedInstallment = Math.round(officialInstallment * ratio);

  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya tertarik simulasi anggaran *${activeUnit.code}* di Fhaira Regency 2:\n• Harga Cash: ${formatRupiah(
      activeUnit.priceCash,
    )}\n• DP Minimal: ${formatRupiah(activeUnit.dpMinimal)}${
      extraDp > 0 ? ` + Tambahan DP ${formatRupiah(extraDp)}` : ""
    }\n• Estimasi Angsuran (${selectedTenor} Tahun): ${formatRupiah(
      simulatedInstallment,
    )}/bulan\n\nMohon info detail berkas KPR dan jadwal akadnya.`,
  );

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

        <div className="mt-10 overflow-hidden rounded-lg border border-zinc-200 bg-white">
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
                    onClick={() => {
                      onSelectUnit(unit.id);
                      setExtraDp(0);
                    }}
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

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-zinc-200 bg-white p-6 lg:col-span-6">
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
                  className="flex items-center justify-between border-b border-zinc-100 pb-2.5"
                >
                  <span className="text-zinc-600">{item.label}</span>
                  <span className="font-semibold text-zinc-900">
                    {formatRupiah(item.amount)}
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between pt-1 font-semibold text-zinc-900">
                <span>Jumlah</span>
                <span>{formatRupiah(SUBSIDY_BUDGET_BREAKDOWN.subtotal)}</span>
              </div>

              <div className="space-y-2 rounded-lg border border-zinc-100 bg-[#FAFAFA] p-3.5 text-xs">
                {SUBSIDY_BUDGET_BREAKDOWN.deductions.map((ded) => (
                  <div
                    key={ded.label}
                    className="flex items-center justify-between text-emerald-700"
                  >
                    <span>{ded.label}</span>
                    <span className="font-bold">
                      − {formatRupiah(ded.amount)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-lg bg-zinc-900 px-5 py-4 text-white">
                <span className="font-semibold">Total Biaya Sampai Akad</span>
                <span className="text-lg font-extrabold text-amber-300">
                  {formatRupiah(SUBSIDY_BUDGET_BREAKDOWN.totalUntilAkad)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <Calculator className="h-3.5 w-3.5" />
                  Simulasi Perbesar DP (Poin 10)
                </span>
                <div className="flex gap-1.5">
                  {HOUSE_TYPES.map((unit) => (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => {
                        onSelectUnit(unit.id);
                        setExtraDp(0);
                      }}
                      className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                        unit.id === activeUnit.id
                          ? "bg-zinc-900 text-white"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {unit.shortName}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="mt-2 font-serif text-2xl text-zinc-900">
                Sesuaikan Angsuran {activeUnit.code}
              </h3>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">
                    Tambah Uang Muka (Opsional)
                  </span>
                  <span className="font-bold tabular-nums text-zinc-900">
                    + {formatRupiah(extraDp)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={activeUnit.id === "type-36" ? 80000000 : 150000000}
                  step="5000000"
                  value={extraDp}
                  onChange={(e) => setExtraDp(Number(e.target.value))}
                  className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-zinc-900"
                />
                <div className="mt-1.5 flex justify-between text-[11px] text-zinc-400">
                  <span>DP Minimal ({formatRupiah(activeUnit.dpMinimal)})</span>
                  <span>
                    Total DP: {formatRupiah(activeUnit.dpMinimal + extraDp)}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Pilih Tenor KPR
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[10, 15, 20].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTenor(t)}
                      className={`rounded-lg border py-2.5 text-xs font-semibold transition-colors ${
                        selectedTenor === t
                          ? "border-zinc-900 bg-zinc-900 text-white"
                          : "border-zinc-200 bg-[#FAFAFA] text-zinc-700 hover:border-zinc-400"
                      }`}
                    >
                      {t} Tahun
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-zinc-200 bg-[#FAFAFA] p-5 tabular-nums">
                <div className="flex justify-between text-xs text-zinc-500">
                  <span>Plafon KPR Estimasi</span>
                  <span className="font-semibold text-zinc-800">
                    {formatRupiah(effectivePlafon)}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-zinc-600">
                    Estimasi Angsuran / Bulan
                  </span>
                  <span className="font-serif text-3xl text-zinc-900">
                    {formatRupiah(simulatedInstallment)}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Anggaran Ini via WA {CONTACT_PERSON}
            </a>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-zinc-200 bg-white">
          <button
            type="button"
            onClick={() => setShowTerms(!showTerms)}
            className="flex w-full items-center justify-between px-6 py-4 text-left"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              Keterangan & Ketentuan Pembelian Resmi (Poin 2 – 11)
            </span>
            {showTerms ? (
              <ChevronUp className="h-4 w-4 text-zinc-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-zinc-500" />
            )}
          </button>

          {showTerms && (
            <div className="border-t border-zinc-100 px-6 py-5">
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

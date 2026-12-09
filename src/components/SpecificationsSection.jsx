import { Check } from 'lucide-react';
import { HOUSE_TYPES } from '../data/properties';

export default function SpecificationsSection() {
  return (
    <section id="spesifikasi" className="border-b border-zinc-200 bg-[#FAFAFA] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Spesifikasi Teknis
          </span>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
            Standar Material & Konstruksi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Setiap unit dibangun dengan struktur bertulang dan pondasi batu kali + plat setempat
            untuk ketahanan jangka panjang.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {HOUSE_TYPES.map((unit) => (
            <div
              key={unit.id}
              className="rounded-lg border border-zinc-200 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                    {unit.category}
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl text-zinc-900">{unit.code}</h3>
                </div>
                <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-semibold text-zinc-700">
                  {unit.electricity}
                </span>
              </div>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {unit.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2 rounded-md border border-zinc-100 bg-[#FAFAFA] px-3 py-2 text-sm text-zinc-700"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

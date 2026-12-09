import {
  Compass,
  Layers,
  MapPin,
  ShieldCheck,
  Trees,
  Route,
} from "lucide-react";
import { KEUNGGULAN_KAMI, UNGGULAN_CLUSTER } from "../data/properties";

const KEUNGGULAN_ICONS = [MapPin, Compass, Layers];
const UNGGULAN_ICONS = [Route, Trees, ShieldCheck];

export default function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      className="border-b border-zinc-200 bg-[#FAFAFA] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Keunggulan
            </span>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900">
              Hunian Strategis dengan Konstruksi Teruji
            </h2>
            <div className="mt-7 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
              {KEUNGGULAN_KAMI.map((item, idx) => {
                const Icon = KEUNGGULAN_ICONS[idx % KEUNGGULAN_ICONS.length];
                return (
                  <div key={item.title} className="flex gap-4 p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-800">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Fasilitas Unggulan
            </span>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900">
              Lingkungan Rapi, Lebar & Aman
            </h2>
            <div className="mt-7 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
              {UNGGULAN_CLUSTER.map((item, idx) => {
                const Icon = UNGGULAN_ICONS[idx % UNGGULAN_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-4 p-5"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                      {item.metric}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT_PERSON, buildWhatsAppUrl } from "../data/properties";

const PRICES = [
  { type: "Type 36+/90", price: "Rp 240 Jt", note: "Angsuran 1 Jt-an" },
  { type: "Type 45/100", price: "Rp 380 Jt", note: "Komersil" },
];

export default function Hero() {
  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya ingin konsultasi unit Perumahan Fhaira Property (Type 36+ / Type 45) di Kota Pariaman.`,
  );

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-0 pb-12 pt-0 sm:px-6 md:py-20">
        <div className="grid gap-0 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:order-2 lg:col-span-6">
            <img
              src="/images/fhaira-type45-real.jpg"
              alt="Fasad Scandinavian Perumahan Fhaira Property"
              className="aspect-[4/3] w-full rounded-none object-cover object-center [mask-image:linear-gradient(to_bottom,#000_68%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_68%,transparent_100%)] sm:aspect-[16/11] lg:rounded-xl lg:[mask-image:none] lg:[-webkit-mask-image:none]"
              fetchPriority="high"
            />
          </div>

          <div className="mt-2 px-4 sm:px-0 lg:order-1 lg:col-span-6 lg:mt-0">
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              Fhaira Property · Kota Pariaman
            </p>

            <h1 className="mt-2.5 max-w-xl font-serif text-[2rem] leading-[1.15] tracking-tight text-zinc-900 sm:mt-3 sm:text-5xl">
              Desain Scandinavian Pertama di Kota Pariaman
            </h1>

            <p className="mt-3.5 max-w-md text-[15px] leading-relaxed text-zinc-600 sm:mt-4">
              Hunian minimalis modern dengan jalan cor beton selebar 9 meter.
              Pilihan unit Subsidi & Komersil.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row">
              <a
                href="#unggulan"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 active:bg-zinc-950"
              >
                Lihat Tipe & Harga
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-zinc-200 px-6 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 active:bg-zinc-100 sm:border-transparent sm:hover:bg-zinc-100"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" />
                Tanya via WhatsApp
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-2 divide-x divide-zinc-200 border-t border-zinc-200 pt-5 sm:mt-9 sm:pt-6">
              {PRICES.map((item, i) => (
                <div
                  key={item.type}
                  className={`py-1 ${i === 0 ? "pr-4" : "pl-4 sm:pl-6"}`}
                >
                  <dt className="text-xs text-zinc-500">{item.type}</dt>
                  <dd className="mt-1 text-xl font-semibold tabular-nums text-zinc-900">
                    {item.price}
                  </dd>
                  <dd className="mt-0.5 text-xs text-zinc-500">{item.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

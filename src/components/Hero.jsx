import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT_PERSON, buildWhatsAppUrl } from "../data/properties";

const PRICES = [
  { type: "Type 36+/90", price: "Rp 240 Jt", note: "Angsuran 1 Jt-an" },
  { type: "Type 45/100", price: "Rp 380 Jt", note: "Komersil" },
];

export default function Hero() {
  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya ingin konsultasi unit Perumahan Fhaira Regency 2 (Type 36+ / Type 45) di Kota Pariaman.`,
  );

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:order-2 lg:col-span-6">
            <img
              src="/images/fhaira-type45-real.jpg"
              alt="Fasad Scandinavian Perumahan Fhaira Regency 2"
              className="aspect-[4/3] w-full rounded-xl bg-zinc-100 object-cover sm:aspect-[16/11]"
              fetchPriority="high"
            />
          </div>

          <div className="lg:order-1 lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              Fhaira Regency 2 · Kota Pariaman
            </p>

            <h1 className="mt-3 font-serif text-[2rem] leading-[1.15] tracking-tight text-zinc-900 sm:text-5xl">
              Desain Scandinavian Pertama di Kota Pariaman
            </h1>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-600">
              Hunian minimalis modern dengan jalan cor beton selebar 9 meter.
              Pilihan unit Subsidi & Komersil.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 active:bg-zinc-100"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" />
                Tanya via WhatsApp
              </a>
            </div>

            <dl className="mt-9 grid grid-cols-2 divide-x divide-zinc-200 border-t border-zinc-200 pt-6">
              {PRICES.map((item, i) => (
                <div
                  key={item.type}
                  className={i === 0 ? "pr-4" : "pl-4 sm:pl-6"}
                >
                  <dt className="text-xs text-zinc-500">{item.type}</dt>
                  <dd className="mt-1 text-xl font-semibold tabular-nums text-zinc-900">
                    {item.price}
                  </dd>
                  <dd className="mt-0.5 text-xs text-zinc-500">{item.note}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-xs leading-relaxed text-zinc-500">
              Booking fee{" "}
              <span className="font-semibold text-zinc-900">Rp 5 Juta</span>,
              sudah termasuk IMB, PBB, SHM, listrik & air.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

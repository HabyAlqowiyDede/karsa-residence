import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import {
  CONTACT_DISPLAY,
  CONTACT_PERSON,
  buildWhatsAppUrl,
} from "../data/properties";

export default function Hero() {
  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya ingin konsultasi unit Perumahan Fhaira Regency 2 (Type 36+ / Type 45) di Kota Pariaman.`,
  );

  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="mt-6 font-serif text-4xl leading-[1.12] tracking-tight text-zinc-900 sm:text-5xl">
              Desain Scandinavian Pertama di Kota Pariaman
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600">
              Perumahan{" "}
              <strong className="font-semibold text-zinc-900">
                Fhaira Regency 2
              </strong>{" "}
              menghadirkan hunian minimalis modern dengan struktur plat setempat
              yang kokoh, jalan cor beton selebar 9 meter, serta pilihan unit
              Subsidi & Komersil.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#unggulan"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-0 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 lg:px-20"
              >
                Lihat Tipe & Harga
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-zinc-200 pt-7 sm:grid-cols-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Type 36+/90
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-zinc-900">
                  Rp 240 Jt
                </p>
                <p className="text-[11px] text-zinc-500">Angsuran 1 Jt-an</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Type 45/100
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-zinc-900">
                  Rp 380 Jt
                </p>
                <p className="text-[11px] text-zinc-500">Komersil Luas</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Booking Fee
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-amber-700">
                  Rp 5 Jt
                </p>
                <p className="text-[11px] text-zinc-500">DP Kembali 100%*</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Akses Jalan
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-zinc-900">
                  Lebar 9 m
                </p>
                <p className="text-[11px] text-zinc-500">
                  Cor Beton & One Gate
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
              <img
                src="/images/fhaira-type45-real.jpg"
                alt="Fasad Scandinavian Perumahan Fhaira Regency 2"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="border-t border-zinc-200 bg-white px-5 py-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                  Promo Khusus Booking
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-900">
                  Booking Fee Rp 5 Juta — Sudah Termasuk IMB, PBB, SHM, Listrik
                  & Air
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

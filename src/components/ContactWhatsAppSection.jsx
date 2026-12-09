import { useEffect, useState } from "react";
import { Calendar, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT_DISPLAY,
  CONTACT_PERSON,
  HOUSE_TYPES,
  buildWhatsAppUrl,
} from "../data/properties";

export default function ContactWhatsAppSection({ selectedUnitId }) {
  const defaultUnit =
    HOUSE_TYPES.find((u) => u.id === selectedUnitId)?.code ||
    HOUSE_TYPES[0].code;

  const [name, setName] = useState("");
  const [unitInterest, setUnitInterest] = useState(defaultUnit);
  const [visitDate, setVisitDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setUnitInterest(defaultUnit);
  }, [defaultUnit]);

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const message = `Halo Kak ${CONTACT_PERSON}, saya ingin konsultasi & menjadwalkan survei lokasi Perumahan Fhaira Regency 2:\n\n• Nama: ${
      name || "Calon Pembeli"
    }\n• Tipe Unit Diminati: ${unitInterest}\n• Rencana Survei: ${
      visitDate || "Fleksibel"
    }\n• Catatan: ${notes || "Mohon info ketersediaan blok & berkas KPR."}`;

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="hubungi-wa" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-lg border border-zinc-200 bg-[#FAFAFA] lg:grid-cols-12">
          <div className="flex flex-col justify-between p-8 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Contact Person Resmi
              </span>
              <h2 className="mt-2 font-serif text-3xl text-zinc-900">
                Hubungi {CONTACT_PERSON} untuk Survei & Booking Blok
              </h2>
              {/* <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Konsultasikan pilihan blok kavling (A, B, atau C), kelengkapan berkas KPR, maupun
                jadwal kunjungan langsung ke lokasi.
              </p> */}

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-emerald-700" />
                  <div>
                    <p className="font-semibold text-zinc-900">
                      WhatsApp {CONTACT_PERSON}
                    </p>
                    <p className="text-zinc-600">{CONTACT_DISPLAY}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-amber-700" />
                  <div>
                    <p className="font-semibold text-zinc-900">
                      Lokasi Perumahan
                    </p>
                    <p className="text-zinc-600">
                      Kelurahan Taratak, Kota Pariaman
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-4 text-xs leading-relaxed text-zinc-500">
              <strong className="text-zinc-800">Jaminan Pembeli:</strong>{" "}
              Apabila terjadi penolakan dari bank, booking blok & DP
              dikembalikan <strong>100%</strong>.
            </div>
          </div>

          <form
            onSubmit={handleSubmitWhatsApp}
            className="border-t border-zinc-200 bg-white p-8 lg:col-span-7 lg:border-l lg:border-t-0"
          >
            {/* <h3 className="font-serif text-2xl text-zinc-900">
              Kirim Pesan Langsung ke WhatsApp {CONTACT_PERSON}
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Data Anda akan langsung terisi menjadi format chat WhatsApp resmi.
            </p> */}

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rahmat Hidayat"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-2.5 text-sm outline-none transition-colors focus:border-zinc-900 focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Tipe Unit Diminati
                  </label>
                  <select
                    value={unitInterest}
                    onChange={(e) => setUnitInterest(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-2.5 text-sm outline-none transition-colors focus:border-zinc-900 focus:bg-white"
                  >
                    {HOUSE_TYPES.map((unit) => (
                      <option key={unit.id} value={unit.code}>
                        {unit.code} ({unit.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Rencana Survei Lokasi
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-zinc-900 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Catatan / Blok Pilihan
                </label>
                <textarea
                  rows="3"
                  placeholder="Contoh: Saya tertarik Blok B5 atau C4, mohon info syarat KPR."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-2.5 text-sm outline-none transition-colors focus:border-zinc-900 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              Lanjutkan ke WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

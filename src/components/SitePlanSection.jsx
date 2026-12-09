import { useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { CONTACT_PERSON, SITE_PLAN_LOTS, buildWhatsAppUrl } from '../data/properties';

const FILTERS = ['Semua', 'Type 36+', 'Type 45'];

// Geometri poligon tepat mengikuti bentuk Site Plan pada Gambar 2 yang diunggah user:
// - Di atas Jalan 9m: FASUM-1 (trapesium di pojok kiri atas), C12..C1 (C12 sudut atas miring), gap 5.38m, lalu A1 (trapesium menghadap Jalan masuk)
// - Di bawah Jalan 9m: FASUM-2 (103 m2), B11, B10, Jalan 6 meter, B9..B1, lalu A2 & A3 menempel di jalan masuk kanan bawah
const LOT_SHAPES = [
  // Sisi Atas Jalan 9m (kiri -> kanan)
  {
    id: 'FASUM-1',
    points: '44,148 78,124 78,192 44,192',
    cx: 62,
    cy: 164,
  },
  {
    id: 'C12',
    points: '78,124 108,128 108,192 78,192',
    cx: 93,
    cy: 162,
  },
  { id: 'C11', x: 108, y: 128, w: 30, h: 64 },
  { id: 'C10', x: 138, y: 128, w: 30, h: 64 },
  { id: 'C9', x: 168, y: 128, w: 30, h: 64 },
  { id: 'C8', x: 198, y: 128, w: 30, h: 64 },
  { id: 'C7', x: 228, y: 128, w: 30, h: 64 },
  { id: 'C6', x: 258, y: 128, w: 30, h: 64 },
  { id: 'C5', x: 288, y: 128, w: 30, h: 64 },
  { id: 'C4', x: 318, y: 128, w: 33, h: 64 },
  { id: 'C3', x: 351, y: 128, w: 33, h: 64 },
  { id: 'C2', x: 384, y: 128, w: 33, h: 64 },
  { id: 'C1', x: 417, y: 128, w: 33, h: 64 },
  // Gap antara C1 dan A1 di x=450..470 sesuai gambar kedua!
  {
    id: 'A1',
    points: '470,136 526,118 504,192 470,192',
    cx: 492,
    cy: 162,
  },

  // Sisi Bawah Jalan 9m (kiri -> kanan)
  { id: 'FASUM-2', x: 32, y: 242, w: 42, h: 72 },
  { id: 'B11', x: 74, y: 242, w: 32, h: 72, slash: true },
  { id: 'B10', x: 106, y: 242, w: 32, h: 72, slash: true },
  // Jalan 6 meter di x=138..168
  { id: 'B9', x: 168, y: 242, w: 28, h: 72, slash: true },
  { id: 'B8', x: 196, y: 242, w: 28, h: 72, slash: true },
  { id: 'B7', x: 224, y: 242, w: 28, h: 72, slash: true },
  { id: 'B6', x: 252, y: 242, w: 28, h: 72, slash: true },
  { id: 'B5', x: 280, y: 242, w: 32, h: 72 },
  { id: 'B4', x: 312, y: 242, w: 32, h: 72 },
  { id: 'B3', x: 344, y: 242, w: 32, h: 72 },
  { id: 'B2', x: 376, y: 242, w: 32, h: 72 },
  { id: 'B1', x: 408, y: 242, w: 32, h: 72 },
  // A2 dan A3 menempel di sudut jalan masuk kanan bawah
  {
    id: 'A2',
    points: '440,242 486,242 470,296 440,296',
    cx: 460,
    cy: 270,
  },
  {
    id: 'A3',
    points: '440,296 470,296 454,344 416,344',
    cx: 444,
    cy: 320,
  },
];

export default function SitePlanSection() {
  const [filterType, setFilterType] = useState('Semua');
  const [selectedLot, setSelectedLot] = useState(
    SITE_PLAN_LOTS.find((l) => l.id === 'B5') || SITE_PLAN_LOTS[0]
  );

  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, saya tertarik untuk mengecek ketersediaan kavling *Blok ${selectedLot.id}* (${selectedLot.type}, Luas Tanah ${selectedLot.area} m²) di Fhaira Regency 2.`
  );

  return (
    <section id="site-plan" className="border-b border-zinc-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Site Plan Fhaira Regency 2
            </span>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
              Peta Site Plan & Posisi Blok Kavling
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Bentuk jalan, celah akses antara A1 & C1, sudut A2–A3, serta seluruh blok B1–B11 &
              C1–C12 disesuaikan dengan gambar Site Plan resmi.
            </p>
          </div>

          <div className="flex gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilterType(item)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  filterType === item
                    ? 'bg-zinc-900 text-white'
                    : 'border border-zinc-200 bg-[#FAFAFA] text-zinc-600 hover:border-zinc-400'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-zinc-200 bg-[#FAFAFA] p-4 sm:p-5 lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3 text-xs text-zinc-600">
              <span className="font-semibold text-zinc-900">
                Peta Kavling Interaktif (Jalan 9m & Jalan 6m)
              </span>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-zinc-800" /> Type 45
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-amber-600" /> Type 36+
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-700" /> Fasum
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 600 470"
              className="h-auto w-full rounded-lg border border-zinc-200 bg-white"
            >
              <defs>
                <pattern id="site-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#f4f4f5" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="600" height="470" fill="url(#site-grid)" />

              {/* Rotated Masterplan (+42 deg matching Image 2 orientation) */}
              <g transform="translate(70, -45) rotate(42 260 240)">
                {/* Small corner road at top-left near Fasum-1 */}
                <polyline
                  points="18,162 44,148 44,122"
                  fill="none"
                  stroke="#a1a1aa"
                  strokeWidth="6"
                />

                {/* Angled Main Entrance Road on Right (Jalan) */}
                <polygon
                  points="534,90 562,90 472,385 444,385"
                  fill="#d4d4d8"
                  stroke="#52525b"
                  strokeWidth="1.2"
                />
                <text
                  x="505"
                  y="245"
                  textAnchor="middle"
                  fill="#27272a"
                  fontSize="10"
                  fontWeight="700"
                  transform="rotate(-72 505 245)"
                >
                  Jalan
                </text>

                {/* Main Corridor: Jalan 9 meter */}
                <polygon
                  points="44,192 504,192 486,242 32,242"
                  fill="#d4d4d8"
                  stroke="#52525b"
                  strokeWidth="1"
                />
                <text x="270" y="221" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">
                  Jalan 9 meter
                </text>

                {/* Branch Road: Jalan 6 meter between B10 and B9 */}
                <rect
                  x="138"
                  y="242"
                  width="30"
                  height="90"
                  fill="#d4d4d8"
                  stroke="#52525b"
                  strokeWidth="1"
                />
                <text
                  x="153"
                  y="289"
                  textAnchor="middle"
                  fill="#27272a"
                  fontSize="8.5"
                  fontWeight="700"
                  transform="rotate(-90 153 289)"
                >
                  Jalan 6 meter
                </text>

                {/* Render Lots */}
                {LOT_SHAPES.map((shape) => {
                  const lot = SITE_PLAN_LOTS.find((l) => l.id === shape.id);
                  if (!lot) return null;

                  const isSelected = selectedLot.id === lot.id;
                  const dimmed = filterType !== 'Semua' && lot.type !== filterType;

                  let fill = '#ffffff';
                  let textColor = '#18181b';

                  if (lot.type === 'Type 45') {
                    fill = isSelected ? '#18181b' : '#f4f4f5';
                    textColor = isSelected ? '#ffffff' : '#18181b';
                  } else if (lot.type === 'Type 36+') {
                    fill = isSelected ? '#d97706' : '#fef3c7';
                    textColor = isSelected ? '#ffffff' : '#78350f';
                  } else {
                    fill = isSelected ? '#047857' : '#dcfce7';
                    textColor = isSelected ? '#ffffff' : '#065f46';
                  }

                  const cx = shape.cx ?? shape.x + shape.w / 2;
                  const cy = shape.cy ?? shape.y + shape.h / 2;

                  return (
                    <g
                      key={lot.id}
                      onClick={() => setSelectedLot(lot)}
                      className="cursor-pointer transition-opacity"
                      style={{ opacity: dimmed ? 0.25 : 1 }}
                    >
                      {shape.points ? (
                        <polygon
                          points={shape.points}
                          fill={fill}
                          stroke={isSelected ? '#18181b' : '#3f3f46'}
                          strokeWidth={isSelected ? 2.4 : 1.2}
                        />
                      ) : (
                        <rect
                          x={shape.x}
                          y={shape.y}
                          width={shape.w}
                          height={shape.h}
                          fill={fill}
                          stroke={isSelected ? '#18181b' : '#3f3f46'}
                          strokeWidth={isSelected ? 2.4 : 1.2}
                        />
                      )}

                      {shape.slash && (
                        <line
                          x1={shape.x + 2}
                          y1={shape.y + shape.h - 2}
                          x2={shape.x + shape.w - 2}
                          y2={shape.y + 2}
                          stroke={isSelected ? '#ffffff' : '#18181b'}
                          strokeWidth="1.4"
                          opacity="0.7"
                        />
                      )}

                      <text
                        x={cx}
                        y={cy - 4}
                        textAnchor="middle"
                        fill={textColor}
                        fontSize={lot.id.startsWith('FASUM') ? '6.5' : '8.5'}
                        fontWeight="800"
                      >
                        {lot.id === 'FASUM-1' || lot.id === 'FASUM-2' ? 'Fasum' : lot.id}
                      </text>
                      <text
                        x={cx}
                        y={cy + 8}
                        textAnchor="middle"
                        fill={textColor}
                        fontSize="6.5"
                        fontWeight="600"
                      >
                        {lot.area}m²
                      </text>
                    </g>
                  );
                })}
              </g>

              <text x="18" y="454" fontSize="10" fill="#71717a" fontWeight="600">
                * Klik langsung pada nomor blok di peta untuk melihat detail luas & booking
              </text>
            </svg>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-zinc-900 bg-zinc-900 p-6 text-white lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-zinc-200">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                Detail Kavling Dipilih
              </div>

              <h3 className="mt-5 font-serif text-3xl text-white">
                {selectedLot.id.startsWith('FASUM')
                  ? 'Area Fasum & Taman'
                  : `Kavling Blok ${selectedLot.id}`}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{selectedLot.type}</p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Luas Tanah</span>
                  <span className="font-bold text-white">{selectedLot.area} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Akses Jalan</span>
                  <span className="font-semibold text-white">
                    {selectedLot.id === 'B10' || selectedLot.id === 'B11'
                      ? 'Jalan 6 Meter & 9 Meter'
                      : 'Jalan Cor 9 Meter'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Booking Blok</span>
                  <span className="font-semibold text-amber-300">Rp 5.000.000</span>
                </div>
                {selectedLot.hook && (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Posisi</span>
                    <span className="font-semibold text-emerald-300">Hook (Sudut)</span>
                  </div>
                )}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-zinc-400">
                Kelebihan tanah dimulai dari Rp 1.000.000. Harga sudah termasuk IMB, PBB, pemecahan
                sertifikat, listrik, dan air bersih.
              </p>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              Cek & Booking Blok {selectedLot.id} via WA
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

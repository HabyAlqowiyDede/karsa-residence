import { useState } from 'react';
import { Compass, Expand, MessageCircle, Ruler, X } from 'lucide-react';
import { CONTACT_PERSON, HOUSE_TYPES, buildWhatsAppUrl } from '../data/properties';

function ArchitecturalFloorPlan({ unitId }) {
  if (unitId === 'type-36') {
    // Denah Type 36+/90 — ukuran besar penuh & bentuk persis PDF Halaman 2
    return (
      <svg
        viewBox="0 0 540 620"
        className="h-auto w-full rounded-lg border border-zinc-200 bg-white"
      >
        <defs>
          <linearGradient id="lawn-grad-36" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#65a30d" />
            <stop offset="100%" stopColor="#3f6212" />
          </linearGradient>
          <pattern id="wood-36" width="12" height="24" patternUnits="userSpaceOnUse">
            <rect width="12" height="24" fill="#9a5b25" />
            <line x1="0" y1="0" x2="0" y2="24" stroke="#78350f" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="540" height="620" fill="#ffffff" />

        {/* Dimension Guides */}
        <g stroke="#52525b" strokeWidth="1" fill="#3f3f46" fontSize="10" fontFamily="monospace">
          {/* Top dims: 3075 | 1000 | 2000 | 1525 */}
          <line x1="60" y1="26" x2="480" y2="26" />
          <line x1="60" y1="20" x2="60" y2="32" />
          <line x1="230" y1="20" x2="230" y2="32" />
          <line x1="286" y1="20" x2="286" y2="32" />
          <line x1="396" y1="20" x2="396" y2="32" />
          <line x1="480" y1="20" x2="480" y2="32" />
          <text x="145" y="19" textAnchor="middle">3075</text>
          <text x="258" y="19" textAnchor="middle">1000</text>
          <text x="341" y="19" textAnchor="middle">2000</text>
          <text x="438" y="19" textAnchor="middle">1525</text>

          {/* Left dims (12000) */}
          <line x1="38" y1="42" x2="38" y2="578" />
          <line x1="32" y1="42" x2="44" y2="42" />
          <line x1="32" y1="112" x2="44" y2="112" />
          <line x1="32" y1="244" x2="44" y2="244" />
          <line x1="32" y1="378" x2="44" y2="378" />
          <line x1="32" y1="578" x2="44" y2="578" />
          <text x="27" y="78" textAnchor="middle" transform="rotate(-90 27 78)">1500</text>
          <text x="27" y="178" textAnchor="middle" transform="rotate(-90 27 178)">3000</text>
          <text x="27" y="310" textAnchor="middle" transform="rotate(-90 27 310)">3000</text>
          <text x="27" y="478" textAnchor="middle" transform="rotate(-90 27 478)">4500</text>
          <text x="14" y="310" textAnchor="middle" fontWeight="700" transform="rotate(-90 14 310)">
            12000
          </text>

          {/* Right dims (12000) */}
          <line x1="502" y1="42" x2="502" y2="578" />
          <line x1="496" y1="42" x2="508" y2="42" />
          <line x1="496" y1="578" x2="508" y2="578" />
          <text x="518" y="310" textAnchor="middle" fontWeight="700" transform="rotate(90 518 310)">
            12000
          </text>

          {/* Bottom dims */}
          <line x1="60" y1="598" x2="480" y2="598" />
          <line x1="60" y1="592" x2="60" y2="604" />
          <line x1="230" y1="592" x2="230" y2="604" />
          <line x1="480" y1="592" x2="480" y2="604" />
          <text x="145" y="614" textAnchor="middle">3075</text>
          <text x="355" y="614" textAnchor="middle">4525</text>
        </g>

        {/* Outer Lot Boundary */}
        <rect x="60" y="42" width="420" height="536" fill="#f8fafc" stroke="#18181b" strokeWidth="2.5" />

        {/* TOP-LEFT: Area Belakang terbuka (di belakang Kamar Tidur 2) */}
        <rect x="60" y="42" width="226" height="70" fill="url(#lawn-grad-36)" stroke="#18181b" strokeWidth="1.5" />
        <circle cx="92" cy="74" r="18" fill="#365314" opacity="0.75" />
        <circle cx="126" cy="70" r="13" fill="#84cc16" opacity="0.65" />
        <text x="200" y="81" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          AREA BELAKANG
        </text>

        {/* TOP-RIGHT: K. MANDI menonjol ke atas di pojok kanan atas sesuai PDF Hal 2 */}
        <rect x="286" y="42" width="110" height="70" fill="#f1f5f9" stroke="#18181b" strokeWidth="2.8" />
        <rect x="302" y="54" width="18" height="24" rx="3" fill="#ffffff" stroke="#52525b" strokeWidth="1.2" />
        <ellipse cx="311" cy="72" rx="6.5" ry="8" fill="#ffffff" stroke="#52525b" strokeWidth="1.2" />
        <rect x="356" y="50" width="30" height="22" rx="2" fill="#e2e8f0" stroke="#52525b" strokeWidth="1" />
        <text x="342" y="98" textAnchor="middle" fill="#18181b" fontSize="10" fontWeight="800">
          K. MANDI
        </text>

        {/* Sisi pojok kanan paling atas (service/jemur) */}
        <rect x="396" y="42" width="84" height="70" fill="url(#lawn-grad-36)" stroke="#18181b" strokeWidth="1.5" />
        <circle cx="445" cy="74" r="18" fill="#365314" opacity="0.7" />

        {/* KAMAR TIDUR 2 (Kiri Atas) */}
        <rect x="60" y="112" width="170" height="132" fill="url(#wood-36)" stroke="#18181b" strokeWidth="2.8" />
        <rect x="70" y="138" width="90" height="72" rx="3" fill="#e7d3b5" stroke="#451a03" strokeWidth="1.2" />
        <rect x="73" y="143" width="15" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
        <rect x="73" y="177" width="15" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
        <rect x="96" y="141" width="60" height="66" fill="#d6b48a" stroke="#78350f" strokeWidth="0.9" />
        <path d="M 230 220 L 204 220 A 26 26 0 0 1 230 194" fill="none" stroke="#fff7ed" strokeWidth="1.2" strokeDasharray="3 2" />
        <rect x="92" y="218" width="112" height="18" rx="2" fill="#18181b" opacity="0.7" />
        <text x="148" y="231" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
          KAMAR TIDUR 2
        </text>

        {/* R. MAKAN & DAPUR (Kanan Tengah Atas - meja makan bundar/kotak 4 kursi + meja dapur) */}
        <rect x="230" y="112" width="250" height="132" fill="#f8fafc" stroke="#18181b" strokeWidth="2.8" />
        {/* Back door to Area Belakang */}
        <path d="M 244 112 L 244 138 A 26 26 0 0 0 270 112" fill="none" stroke="#52525b" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="244" y1="112" x2="244" y2="138" stroke="#18181b" strokeWidth="1.6" />
        {/* Meja makan + 4 kursi */}
        <rect x="308" y="156" width="64" height="44" rx="4" fill="#b4692c" stroke="#451a03" strokeWidth="1.2" />
        <rect x="322" y="144" width="15" height="9" rx="2" fill="#9a5b25" stroke="#451a03" strokeWidth="0.9" />
        <rect x="345" y="144" width="15" height="9" rx="2" fill="#9a5b25" stroke="#451a03" strokeWidth="0.9" />
        <rect x="322" y="203" width="15" height="9" rx="2" fill="#9a5b25" stroke="#451a03" strokeWidth="0.9" />
        <rect x="345" y="203" width="15" height="9" rx="2" fill="#9a5b25" stroke="#451a03" strokeWidth="0.9" />
        {/* Kitchen Counter kanan */}
        <rect x="444" y="120" width="30" height="106" fill="#e7e5e4" stroke="#52525b" strokeWidth="1" />
        <circle cx="459" cy="148" r="5" fill="#27272a" />
        <circle cx="459" cy="166" r="5" fill="#27272a" />
        <rect x="449" y="190" width="20" height="24" fill="#d4d4d8" stroke="#52525b" strokeWidth="0.8" />
        <text x="340" y="232" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
          R. MAKAN & DAPUR
        </text>

        {/* KAMAR TIDUR 1 (Kiri Bawah) */}
        <rect x="60" y="244" width="170" height="134" fill="url(#wood-36)" stroke="#18181b" strokeWidth="2.8" />
        <rect x="70" y="272" width="90" height="72" rx="3" fill="#e7d3b5" stroke="#451a03" strokeWidth="1.2" />
        <rect x="73" y="277" width="15" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
        <rect x="73" y="311" width="15" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
        <rect x="96" y="275" width="60" height="66" fill="#d6b48a" stroke="#78350f" strokeWidth="0.9" />
        <path d="M 230 268 L 204 268 A 26 26 0 0 0 230 294" fill="none" stroke="#fff7ed" strokeWidth="1.2" strokeDasharray="3 2" />
        <rect x="92" y="352" width="112" height="18" rx="2" fill="#18181b" opacity="0.7" />
        <text x="148" y="365" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
          KAMAR TIDUR 1
        </text>

        {/* RUANG TAMU (Kanan Tengah Bawah — Plafon 3.5m) */}
        <rect x="230" y="244" width="250" height="134" fill="#f8fafc" stroke="#18181b" strokeWidth="2.8" />
        <rect x="308" y="262" width="136" height="84" rx="2" fill="#e2e8f0" />
        <rect x="400" y="268" width="38" height="68" rx="4" fill="#b4692c" stroke="#451a03" strokeWidth="1" />
        <rect x="322" y="268" width="76" height="24" rx="4" fill="#b4692c" stroke="#451a03" strokeWidth="1" />
        <rect x="342" y="304" width="38" height="22" rx="2" fill="#ffffff" stroke="#71717a" strokeWidth="1" />
        {/* Front Door */}
        <path d="M 250 378 L 250 348 A 30 30 0 0 1 280 378" fill="none" stroke="#52525b" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="250" y1="378" x2="250" y2="348" stroke="#18181b" strokeWidth="1.8" />
        <text x="355" y="365" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
          RUANG TAMU (Tinggi 3.5m)
        </text>

        {/* CARPORT (Kiri Bawah: 4500) */}
        <rect x="60" y="378" width="170" height="200" fill="#a8a29e" stroke="#18181b" strokeWidth="1.5" />
        <g transform="translate(96, 405)">
          <rect x="0" y="0" width="96" height="154" rx="20" fill="#e4e4e7" stroke="#3f3f46" strokeWidth="1.8" />
          <rect x="11" y="30" width="74" height="84" rx="12" fill="#52525b" />
          <rect x="16" y="50" width="64" height="46" rx="7" fill="#d4d4d8" />
          <rect x="12" y="6" width="16" height="6" rx="2" fill="#fef08a" />
          <rect x="68" y="6" width="16" height="6" rx="2" fill="#fef08a" />
        </g>
        <text x="145" y="395" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
          CARPORT (4.5 m)
        </text>

        {/* TERAS & TAMAN DEPAN (Kanan Bawah: 4500) */}
        <rect x="230" y="378" width="250" height="200" fill="url(#lawn-grad-36)" stroke="#18181b" strokeWidth="1.5" />
        <rect x="234" y="378" width="96" height="40" fill="#e7d3b5" stroke="#451a03" strokeWidth="1.5" />
        <text x="282" y="402" textAnchor="middle" fill="#18181b" fontSize="10" fontWeight="800">
          TERAS
        </text>
        <circle cx="442" cy="415" r="24" fill="#365314" opacity="0.75" />
        <circle cx="448" cy="468" r="18" fill="#84cc16" opacity="0.7" />
        <circle cx="436" cy="528" r="26" fill="#365314" opacity="0.75" />
        <circle cx="372" cy="542" r="22" fill="#84cc16" opacity="0.7" />
        <text x="348" y="484" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
          TAMAN DEPAN
        </text>
      </svg>
    );
  }

  // Denah Type 45/100 — ukuran besar penuh & bentuk persis Gambar 1 & PDF Halaman 3
  return (
    <svg
      viewBox="0 0 540 640"
      className="h-auto w-full rounded-lg border border-zinc-200 bg-white"
    >
      <defs>
        <linearGradient id="lawn-grad-45" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#3f6212" />
        </linearGradient>
        <pattern id="wood-45" width="12" height="24" patternUnits="userSpaceOnUse">
          <rect width="12" height="24" fill="#9a5b25" />
          <line x1="0" y1="0" x2="0" y2="24" stroke="#78350f" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="540" height="640" fill="#ffffff" />

      {/* Exact Dimensions matching Gambar 1 */}
      <g stroke="#52525b" strokeWidth="1" fill="#3f3f46" fontSize="10" fontFamily="monospace">
        {/* Top: 8.00 */}
        <line x1="60" y1="26" x2="480" y2="26" />
        <line x1="60" y1="20" x2="60" y2="32" />
        <line x1="480" y1="20" x2="480" y2="32" />
        <text x="270" y="19" textAnchor="middle" fontWeight="700">8.00</text>

        {/* Left: 3.80 | 4.20 | 5.00 */}
        <line x1="38" y1="42" x2="38" y2="590" />
        <line x1="32" y1="42" x2="44" y2="42" />
        <line x1="32" y1="202" x2="44" y2="202" />
        <line x1="32" y1="378" x2="44" y2="378" />
        <line x1="32" y1="590" x2="44" y2="590" />
        <text x="27" y="122" textAnchor="middle" transform="rotate(-90 27 122)">3.80</text>
        <text x="27" y="290" textAnchor="middle" transform="rotate(-90 27 290)">4.20</text>
        <text x="27" y="484" textAnchor="middle" transform="rotate(-90 27 484)">5.00</text>
        <text x="14" y="396" textAnchor="middle" fontWeight="700" transform="rotate(-90 14 396)">
          9.20
        </text>

        {/* Right: 3.80 | 1.70 | 1.10 | 3.50 | 0.44 | 2.07 */}
        <line x1="502" y1="42" x2="502" y2="590" />
        <line x1="496" y1="42" x2="508" y2="42" />
        <line x1="496" y1="202" x2="508" y2="202" />
        <line x1="496" y1="274" x2="508" y2="274" />
        <line x1="496" y1="320" x2="508" y2="320" />
        <line x1="496" y1="468" x2="508" y2="468" />
        <line x1="496" y1="486" x2="508" y2="486" />
        <line x1="496" y1="590" x2="508" y2="590" />
        <text x="514" y="122" textAnchor="middle" transform="rotate(90 514 122)">3.80</text>
        <text x="514" y="238" textAnchor="middle" transform="rotate(90 514 238)">1.70</text>
        <text x="514" y="297" textAnchor="middle" transform="rotate(90 514 297)">1.10</text>
        <text x="514" y="394" textAnchor="middle" transform="rotate(90 514 394)">3.50</text>
        <text x="514" y="538" textAnchor="middle" transform="rotate(90 514 538)">2.07</text>
        <text x="528" y="396" textAnchor="middle" fontWeight="700" transform="rotate(90 528 396)">
          9.20
        </text>

        {/* Bottom: 2.68 | 5.32 */}
        <line x1="60" y1="610" x2="480" y2="610" />
        <line x1="60" y1="604" x2="60" y2="616" />
        <line x1="200" y1="604" x2="200" y2="616" />
        <line x1="480" y1="604" x2="480" y2="616" />
        <text x="130" y="626" textAnchor="middle">2.68</text>
        <text x="340" y="626" textAnchor="middle">5.32</text>
      </g>

      {/* Outer Lot Boundary */}
      <rect x="60" y="42" width="420" height="548" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />

      {/* TOP: Sisa Tanah Dibelakang (8.00 x 3.80 m) */}
      <rect x="60" y="42" width="420" height="160" fill="url(#lawn-grad-45)" stroke="#18181b" strokeWidth="1.5" />
      <circle cx="92" cy="78" r="30" fill="#365314" opacity="0.8" />
      <circle cx="442" cy="76" r="32" fill="#365314" opacity="0.8" />
      <circle cx="450" cy="158" r="24" fill="#3f6212" opacity="0.75" />
      {/* Curved stepping stones on right */}
      <g fill="#d6b48a" stroke="#78350f" strokeWidth="1">
        <rect x="295" y="106" width="22" height="11" rx="3" transform="rotate(18 306 111)" />
        <rect x="324" y="118" width="22" height="11" rx="3" transform="rotate(24 335 123)" />
        <rect x="352" y="132" width="22" height="11" rx="3" transform="rotate(30 363 137)" />
        <rect x="378" y="148" width="22" height="11" rx="3" transform="rotate(36 389 153)" />
      </g>
      {/* Patio deck + 3 lounge chairs along back wall */}
      <rect x="130" y="170" width="154" height="32" fill="#d6b48a" stroke="#78350f" strokeWidth="1.2" />
      <rect x="144" y="175" width="26" height="22" rx="2" fill="#a87c4f" stroke="#451a03" strokeWidth="0.9" />
      <rect x="178" y="175" width="24" height="22" rx="2" fill="#a87c4f" stroke="#451a03" strokeWidth="0.9" />
      <rect x="210" y="175" width="26" height="22" rx="2" fill="#a87c4f" stroke="#451a03" strokeWidth="0.9" />
      <text x="206" y="92" textAnchor="middle" fill="#18181b" fontSize="13" fontWeight="800">
        Sisa Tanah
      </text>
      <text x="206" y="110" textAnchor="middle" fill="#18181b" fontSize="13" fontWeight="800">
        Dibelakang
      </text>

      {/* LEFT: KAMAR 2 (4.20 m) */}
      <rect x="60" y="202" width="140" height="176" fill="url(#wood-45)" stroke="#18181b" strokeWidth="2.8" />
      <rect x="68" y="207" width="76" height="18" fill="#78350f" stroke="#451a03" strokeWidth="0.9" />
      <rect x="70" y="248" width="90" height="78" rx="3" fill="#e7d3b5" stroke="#451a03" strokeWidth="1.2" />
      <rect x="73" y="255" width="16" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
      <rect x="73" y="291" width="16" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
      <rect x="97" y="252" width="60" height="70" fill="#d6b48a" stroke="#78350f" strokeWidth="0.9" />
      <path d="M 200 354 L 176 354 A 24 24 0 0 1 200 330" fill="none" stroke="#fff7ed" strokeWidth="1.2" strokeDasharray="3 2" />
      <rect x="94" y="279" width="74" height="18" rx="2" fill="#18181b" opacity="0.7" />
      <text x="131" y="292" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
        Kamar 2
      </text>

      {/* CENTER: R. KELUARGA & R. TAMU (White Marble Floor) */}
      <rect x="200" y="202" width="136" height="248" fill="#f8fafc" stroke="#18181b" strokeWidth="2.8" />
      {/* Back Door */}
      <path d="M 218 202 L 218 228 A 26 26 0 0 0 244 202" fill="none" stroke="#52525b" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="218" y1="202" x2="218" y2="228" stroke="#18181b" strokeWidth="1.6" />
      {/* R. Keluarga */}
      <rect x="205" y="242" width="12" height="72" fill="#78350f" />
      <rect x="232" y="252" width="24" height="52" rx="2" fill="#ffffff" stroke="#71717a" strokeWidth="1" />
      <rect x="272" y="242" width="32" height="72" rx="4" fill="#a87c4f" stroke="#451a03" strokeWidth="1" />
      <text x="270" y="282" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
        R. Keluarga
      </text>

      {/* R. Tamu */}
      <rect x="224" y="352" width="26" height="54" rx="3" fill="#b4692c" stroke="#451a03" strokeWidth="1" />
      <rect x="274" y="346" width="32" height="68" rx="4" fill="#a87c4f" stroke="#451a03" strokeWidth="1" />
      <text x="264" y="384" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
        R. Tamu
      </text>
      {/* Front Door */}
      <path d="M 212 450 L 212 422 A 28 28 0 0 1 240 450" fill="none" stroke="#52525b" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="212" y1="450" x2="212" y2="422" stroke="#18181b" strokeWidth="1.8" />

      {/* RIGHT TOP: DAPUR (1.70 m — terbuka ke R. Keluarga pada 1.29m) */}
      <rect x="336" y="202" width="144" height="72" fill="#f8fafc" stroke="#18181b" strokeWidth="2.8" />
      {/* Open passage line on left between R. Keluarga & Dapur */}
      <line x1="336" y1="204" x2="336" y2="262" stroke="#f8fafc" strokeWidth="4" />
      <path d="M 352 206 H 476 V 268 H 456 V 224 H 352 Z" fill="#e7d3b5" stroke="#78350f" strokeWidth="1" />
      <circle cx="466" cy="240" r="4" fill="#27272a" />
      <circle cx="466" cy="252" r="4" fill="#27272a" />
      <rect x="392" y="210" width="28" height="12" fill="#d4d4d8" stroke="#52525b" strokeWidth="0.8" />
      <text x="410" y="245" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
        Dapur
      </text>

      {/* RIGHT MIDDLE: WC (1.10 m) */}
      <rect x="380" y="274" width="100" height="46" fill="#f1f5f9" stroke="#18181b" strokeWidth="2.8" />
      <rect x="448" y="283" width="24" height="26" rx="3" fill="#ffffff" stroke="#52525b" strokeWidth="1" />
      <ellipse cx="458" cy="296" rx="6.5" ry="8" fill="#ffffff" stroke="#52525b" strokeWidth="1" />
      <path d="M 380 310 L 398 310 A 18 18 0 0 0 380 292" fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="2 2" />
      <text x="424" y="301" textAnchor="middle" fill="#18181b" fontSize="10.5" fontWeight="800">
        Wc
      </text>

      {/* RIGHT LOWER: KAMAR 1 (3.50 m — menonjol hingga y=468 sesuai 0.44m overhang) */}
      <rect x="336" y="320" width="144" height="148" fill="url(#wood-45)" stroke="#18181b" strokeWidth="2.8" />
      <rect x="380" y="325" width="84" height="16" fill="#78350f" stroke="#451a03" strokeWidth="0.9" />
      <rect x="382" y="365" width="92" height="78" rx="3" fill="#e7d3b5" stroke="#451a03" strokeWidth="1.2" />
      <rect x="456" y="372" width="16" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
      <rect x="456" y="408" width="16" height="28" rx="2" fill="#fff7ed" stroke="#78350f" strokeWidth="0.9" />
      <rect x="384" y="369" width="70" height="70" fill="#d6b48a" stroke="#78350f" strokeWidth="0.9" />
      <path d="M 336 348 L 360 348 A 24 24 0 0 1 336 372" fill="none" stroke="#fff7ed" strokeWidth="1.2" strokeDasharray="3 2" />
      <rect x="394" y="395" width="70" height="18" rx="2" fill="#18181b" opacity="0.7" />
      <text x="429" y="408" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
        Kamar 1
      </text>

      {/* BOTTOM LEFT: CARPORT (5.00 m — memanjang dari 378 ke 590) */}
      <rect x="60" y="378" width="140" height="212" fill="#78716c" stroke="#18181b" strokeWidth="1.5" />
      <g transform="translate(86, 412)">
        <rect x="0" y="0" width="88" height="158" rx="20" fill="#e4e4e7" stroke="#3f3f46" strokeWidth="1.8" />
        <rect x="10" y="30" width="68" height="86" rx="12" fill="#52525b" />
        <rect x="14" y="50" width="60" height="48" rx="7" fill="#d4d4d8" />
        <rect x="11" y="6" width="15" height="6" rx="2" fill="#fef08a" />
        <rect x="62" y="6" width="15" height="6" rx="2" fill="#fef08a" />
      </g>
      <text x="130" y="494" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="800">
        Carport
      </text>

      {/* BOTTOM CENTER & RIGHT: TAMAN DEPAN + TERAS MENONJOL + STEPPING STONES */}
      <rect x="200" y="468" width="280" height="122" fill="url(#lawn-grad-45)" stroke="#18181b" strokeWidth="1.5" />
      {/* Strip 0.44m overhang depan Kamar 1 */}
      <rect x="336" y="468" width="144" height="18" fill="#a8a29e" opacity="0.6" />
      {/* Teras Platform menonjol di bawah R. Tamu */}
      <rect x="200" y="450" width="136" height="52" fill="#e7d3b5" stroke="#451a03" strokeWidth="1.6" />
      <text x="268" y="480" textAnchor="middle" fill="#18181b" fontSize="11.5" fontWeight="800">
        Teras
      </text>
      {/* Stepping stones persis Gambar 1: 2 vertikal + 5 horizontal ke kanan */}
      <g fill="#d6b48a" stroke="#78350f" strokeWidth="0.9">
        <rect x="232" y="508" width="28" height="16" rx="2" />
        <rect x="232" y="534" width="28" height="18" rx="2" />
        <rect x="272" y="534" width="18" height="26" rx="2" />
        <rect x="298" y="534" width="18" height="26" rx="2" />
        <rect x="324" y="534" width="18" height="26" rx="2" />
        <rect x="350" y="534" width="18" height="26" rx="2" />
      </g>
      <circle cx="436" cy="534" r="24" fill="#365314" opacity="0.75" />
      <circle cx="394" cy="508" r="18" fill="#3f6212" opacity="0.7" />
    </svg>
  );
}

export default function FloorPlanSection({ selectedUnitId, onSelectUnit }) {
  const activeUnit = HOUSE_TYPES.find((u) => u.id === selectedUnitId) || HOUSE_TYPES[0];
  const [zoomOpen, setZoomOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, boleh kirimkan file denah resolusi tinggi untuk *${activeUnit.code}* Fhaira Regency 2?`
  );

  return (
    <section id="denah" className="border-b border-zinc-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Denah & Tata Ruang
            </span>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
              Denah Presisi Sesuai Brosur Resmi
            </h2>
          </div>

          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-1">
            {HOUSE_TYPES.map((unit) => (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit.id)}
                className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                  unit.id === activeUnit.id
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {unit.code}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-zinc-200 bg-[#FAFAFA] p-4 sm:p-5 lg:col-span-8">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-xs font-semibold text-zinc-700">
                <span className="inline-flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-zinc-500" />
                  Dimensi Kavling {activeUnit.dimensions}
                </span>
                <span className="hidden items-center gap-1.5 text-zinc-500 sm:inline-flex">
                  <Compass className="h-3.5 w-3.5" />
                  Plafon {activeUnit.ceilingHeight}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
              >
                <Expand className="h-3.5 w-3.5" />
                Perbesar Denah
              </button>
            </div>

            <ArchitecturalFloorPlan unitId={activeUnit.id} />
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 lg:col-span-4">
            <div>
              <h3 className="font-serif text-2xl text-zinc-900">
                Rincian Ruang {activeUnit.shortName}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                Luas Bangunan {activeUnit.buildingArea} m² / Luas Tanah {activeUnit.landArea} m²
              </p>

              <div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
                {activeUnit.rooms.map((room) => (
                  <div
                    key={room.name}
                    className="flex items-center justify-between gap-2 py-3 text-xs sm:text-sm"
                  >
                    <span className="text-zinc-700">{room.name}</span>
                    <span className="shrink-0 font-mono text-xs font-semibold text-zinc-900">
                      {room.size}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              Minta Denah Detail via WA {CONTACT_PERSON}
            </a>
          </div>
        </div>
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-h-[94vh] w-full max-w-3xl overflow-auto rounded-lg bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-zinc-200 pb-3">
              <div>
                <p className="font-serif text-lg text-zinc-900">Denah {activeUnit.code}</p>
                <p className="text-xs text-zinc-500">
                  Dimensi {activeUnit.dimensions} • LT {activeUnit.landArea} m² / LB{' '}
                  {activeUnit.buildingArea} m²
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="rounded-lg border border-zinc-200 p-2 text-zinc-700 hover:bg-zinc-100"
                aria-label="Tutup denah"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ArchitecturalFloorPlan unitId={activeUnit.id} />
          </div>
        </div>
      )}
    </section>
  );
}

import { useState } from "react";
import { Compass, Expand, MessageCircle, Ruler, X } from "lucide-react";
import {
  CONTACT_PERSON,
  HOUSE_TYPES,
  buildWhatsAppUrl,
} from "../data/properties";

// Denah Type 36 — mengikuti gambar referensi (kavling 8.00 x 12.00 m)
// Skala: 44 px = 1 m. Kavling: x 94..446, y 50..578

function Tree({ cx, cy, r = 24 }) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#2f5d1a"
        stroke="#1f3d0f"
        strokeWidth="0.8"
      />
      <circle
        cx={cx - r * 0.3}
        cy={cy - r * 0.3}
        r={r * 0.6}
        fill="#4d8a2a"
        opacity="0.9"
      />
      <circle
        cx={cx + r * 0.35}
        cy={cy + r * 0.2}
        r={r * 0.45}
        fill="#3d7220"
        opacity="0.9"
      />
      <circle
        cx={cx - r * 0.1}
        cy={cy + r * 0.45}
        r={r * 0.3}
        fill="#6aa83a"
        opacity="0.8"
      />
    </g>
  );
}

function Bed({ x, y }) {
  // tempat tidur dengan kepala di kiri
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="84"
        height="60"
        rx="2"
        fill="#e6d8b8"
        stroke="#78350f"
        strokeWidth="1"
      />
      <rect
        x={x + 4}
        y={y + 5}
        width="20"
        height="21"
        rx="4"
        fill="#d9cba8"
        stroke="#a89468"
        strokeWidth="0.8"
      />
      <rect
        x={x + 4}
        y={y + 34}
        width="20"
        height="21"
        rx="4"
        fill="#d9cba8"
        stroke="#a89468"
        strokeWidth="0.8"
      />
      <rect
        x={x + 30}
        y={y + 2}
        width="52"
        height="56"
        fill="#d6c79f"
        stroke="#a89468"
        strokeWidth="0.8"
      />
    </g>
  );
}

function DimH({ y, ticks, labels, bold = false, labelY }) {
  const x1 = ticks[0];
  const x2 = ticks[ticks.length - 1];
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} />
      {ticks.map((t) => (
        <line key={t} x1={t} y1={y - 6} x2={t} y2={y + 6} />
      ))}
      {labels.map((l, i) => (
        <text
          key={i}
          x={(ticks[i] + ticks[i + 1]) / 2}
          y={labelY}
          textAnchor="middle"
          stroke="none"
          fontSize={bold ? 13 : 10.5}
        >
          {l}
        </text>
      ))}
    </g>
  );
}

function DimV({ x, ticks, labels, side = "left", bold = false, labelX }) {
  const rot = side === "left" ? -90 : 90;
  return (
    <g>
      <line x1={x} y1={ticks[0]} x2={x} y2={ticks[ticks.length - 1]} />
      {ticks.map((t) => (
        <line key={t} x1={x - 6} y1={t} x2={x + 6} y2={t} />
      ))}
      {labels.map((l, i) => {
        const cy = (ticks[i] + ticks[i + 1]) / 2;
        return (
          <text
            key={i}
            x={labelX}
            y={cy}
            textAnchor="middle"
            stroke="none"
            fontSize={bold ? 13 : 10.5}
            transform={`rotate(${rot} ${labelX} ${cy})`}
          >
            {l}
          </text>
        );
      })}
    </g>
  );
}

function FloorPlanType36() {
  const segX = [94, 225, 270, 358, 402, 446];
  const segXLabels = ["2.975", "1.025", "2.000", "1.00", "1.025"];
  const segY = [50, 94, 176, 242, 325, 391, 578];
  const segYLabels = ["1.00", "1.875", "1.500", "1.875", "1.500", "4.00"];

  return (
    <svg
      viewBox="0 0 540 640"
      className="h-auto w-full rounded-lg border border-zinc-200 bg-white"
    >
      <defs>
        <linearGradient id="lawn-36" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6fb336" />
          <stop offset="100%" stopColor="#58982b" />
        </linearGradient>
        <pattern
          id="marble-36"
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <rect width="44" height="44" fill="#f8f8f6" />
          <path d="M0 44 H44 V0" fill="none" stroke="#e5e5e2" strokeWidth="1" />
        </pattern>
        <pattern
          id="paving-36"
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <rect width="22" height="22" fill="#c4c4c4" />
          <path
            d="M0 22 H22 V0"
            fill="none"
            stroke="#a3a3a3"
            strokeWidth="0.8"
          />
        </pattern>
        <pattern
          id="bath-36"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect width="14" height="14" fill="#b9bfc4" />
          <path
            d="M0 14 H14 V0"
            fill="none"
            stroke="#9aa1a7"
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="540" height="640" fill="#ffffff" />

      {/* ============ DIMENSI ============ */}
      <g
        stroke="#18181b"
        strokeWidth="1"
        fill="#18181b"
        fontFamily="monospace"
        fontWeight="700"
      >
        {/* atas */}
        <DimH y={20} ticks={[94, 446]} labels={["8.00"]} bold labelY={14} />
        <DimH y={44} ticks={segX} labels={segXLabels} labelY={37} />
        {/* bawah */}
        <DimH y={598} ticks={segX} labels={segXLabels} labelY={591} />
        <DimH y={620} ticks={[94, 446]} labels={["8.00"]} bold labelY={634} />
        {/* kiri */}
        <DimV x={66} ticks={segY} labels={segYLabels} labelX={57} />
        <DimV x={22} ticks={[50, 578]} labels={["12.00"]} bold labelX={12} />
        {/* kanan */}
        <DimV
          x={474}
          ticks={segY}
          labels={segYLabels}
          side="right"
          labelX={483}
        />
        <DimV
          x={518}
          ticks={[50, 578]}
          labels={["12.00"]}
          bold
          side="right"
          labelX={530}
        />
      </g>

      {/* ============ KAVLING + TAMAN ============ */}
      <rect
        x="94"
        y="50"
        width="352"
        height="528"
        fill="url(#lawn-36)"
        stroke="#18181b"
        strokeWidth="3"
      />
      {/* pagar tepi abu */}
      <rect
        x="94"
        y="50"
        width="352"
        height="528"
        fill="none"
        stroke="#9ca3a8"
        strokeWidth="6"
        opacity="0.6"
      />

      {/* pohon */}
      <Tree cx={132} cy={98} r={32} />
      <Tree cx={372} cy={92} r={18} />
      <Tree cx={410} cy={92} r={28} />
      <Tree cx={420} cy={140} r={24} />
      <Tree cx={425} cy={442} r={20} />
      <Tree cx={430} cy={478} r={17} />
      <Tree cx={425} cy={512} r={18} />
      <Tree cx={418} cy={548} r={26} />
      <Tree cx={252} cy={548} r={26} />
      <Tree cx={305} cy={555} r={16} />
      <Tree cx={345} cy={548} r={22} />
      <Tree cx={385} cy={558} r={16} />

      <text
        x="190"
        y="108"
        textAnchor="middle"
        fill="#14290a"
        fontSize="12"
        fontWeight="800"
      >
        Taman
      </text>
      <text
        x="190"
        y="123"
        textAnchor="middle"
        fill="#14290a"
        fontSize="12"
        fontWeight="800"
      >
        Belakang
      </text>
      <text
        x="330"
        y="500"
        textAnchor="middle"
        fill="#14290a"
        fontSize="12"
        fontWeight="800"
      >
        Taman Depan
      </text>

      {/* ============ CARPORT ============ */}
      <rect x="98" y="393" width="124" height="181" fill="url(#paving-36)" />
      <rect
        x="94"
        y="393"
        width="132"
        height="185"
        fill="none"
        stroke="#18181b"
        strokeWidth="2"
      />
      <g transform="translate(120, 400)">
        <rect
          x="0"
          y="0"
          width="76"
          height="168"
          rx="26"
          fill="#e4e4e7"
          stroke="#3f3f46"
          strokeWidth="1.6"
        />
        <rect x="8" y="36" width="60" height="86" rx="14" fill="#52525b" />
        <rect x="12" y="56" width="52" height="50" rx="8" fill="#d4d4d8" />
        <rect x="9" y="7" width="16" height="6" rx="2" fill="#fef08a" />
        <rect x="51" y="7" width="16" height="6" rx="2" fill="#fef08a" />
      </g>
      <text
        x="158"
        y="486"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        Carport
      </text>
      <text
        x="158"
        y="500"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9.5"
        fontWeight="600"
      >
        2.75 x 5.00
      </text>

      {/* ============ LANTAI ============ */}
      {/* Kamar 1 & 2 */}
      <rect x="100" y="151" width="126" height="242" fill="#f4f1ea" />
      {/* Ruang tengah */}
      <rect x="226" y="151" width="132" height="242" fill="url(#marble-36)" />
      {/* jalur masuk belakang (paving terang) */}
      <rect
        x="226"
        y="120"
        width="44"
        height="31"
        fill="#e9e6df"
        stroke="#c9c5ba"
        strokeWidth="1"
      />
      {/* Teras */}
      <rect
        x="226"
        y="393"
        width="136"
        height="33"
        fill="#f1efe8"
        stroke="#c9c5ba"
        strokeWidth="1"
      />
      <rect x="230" y="426" width="40" height="9" fill="#cfcbc0" />
      <text
        x="298"
        y="412"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        Teras
      </text>
      <text
        x="298"
        y="424"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9"
        fontWeight="600"
        dy="-1"
      >
        1.00 x 4.00
      </text>

      {/* K. Mandi */}
      <rect x="270" y="90" width="88" height="61" fill="url(#bath-36)" />
      <rect
        x="320"
        y="106"
        width="30"
        height="26"
        rx="3"
        fill="#ffffff"
        stroke="#6b7280"
        strokeWidth="1"
      />
      <ellipse
        cx="338"
        cy="126"
        rx="9"
        ry="11"
        fill="#ffffff"
        stroke="#6b7280"
        strokeWidth="1"
      />
      <text
        x="310"
        y="108"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        K. Mandi
      </text>
      <text
        x="310"
        y="121"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9.5"
        fontWeight="600"
      >
        1.50 x 1.00
      </text>

      {/* Dapur */}
      <rect
        x="272"
        y="156"
        width="84"
        height="20"
        fill="#e5e7eb"
        stroke="#52525b"
        strokeWidth="1"
      />
      <rect
        x="274"
        y="158"
        width="24"
        height="16"
        fill="#8b5e34"
        stroke="#27272a"
        strokeWidth="0.8"
      />
      <circle cx="281" cy="163" r="3" fill="#27272a" />
      <circle cx="291" cy="163" r="3" fill="#27272a" />
      <circle cx="281" cy="170" r="3" fill="#27272a" />
      <circle cx="291" cy="170" r="3" fill="#27272a" />
      <rect
        x="318"
        y="159"
        width="28"
        height="14"
        rx="2"
        fill="#ffffff"
        stroke="#52525b"
        strokeWidth="0.9"
      />
      <text
        x="314"
        y="200"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        Dapur
      </text>
      <text
        x="314"
        y="213"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9.5"
        fontWeight="600"
      >
        1.50 x 1.00
      </text>

      {/* R. Makan (meja bundar + 4 kursi) */}
      <g>
        {[
          [-22, -22],
          [22, -22],
          [-22, 22],
          [22, 22],
        ].map(([dx, dy], i) => (
          <rect
            key={i}
            x={318 + dx - 8}
            y={248 + dy - 8}
            width="16"
            height="16"
            rx="3"
            fill="#c18a4a"
            stroke="#78350f"
            strokeWidth="0.9"
            transform={`rotate(${i % 3 === 0 ? 45 : -45} ${318 + dx} ${248 + dy})`}
          />
        ))}
        <circle
          cx="318"
          cy="248"
          r="27"
          fill="#d9a35f"
          stroke="#78350f"
          strokeWidth="1.2"
        />
        <text
          x="318"
          y="252"
          textAnchor="middle"
          fill="#18181b"
          fontSize="11"
          fontWeight="800"
        >
          R. Makan
        </text>
      </g>

      {/* Ruang Keluarga */}
      <text
        x="296"
        y="326"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        Ruang Keluarga
      </text>
      <text
        x="296"
        y="339"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9.5"
        fontWeight="600"
      >
        3.00 x 4.00
      </text>
      <rect
        x="276"
        y="350"
        width="34"
        height="34"
        fill="#d9a35f"
        stroke="#78350f"
        strokeWidth="1"
      />
      <circle cx="293" cy="367" r="7" fill="#3f7a22" />
      <rect
        x="328"
        y="342"
        width="30"
        height="46"
        rx="5"
        fill="#d4d4d8"
        stroke="#71717a"
        strokeWidth="1"
      />
      <rect x="332" y="346" width="12" height="38" rx="4" fill="#e4e4e7" />

      {/* Kamar tidur 1 */}
      <rect
        x="100"
        y="156"
        width="24"
        height="46"
        fill="#e8c88f"
        stroke="#a87c4f"
        strokeWidth="0.8"
      />
      <rect
        x="100"
        y="238"
        width="24"
        height="26"
        fill="#e8c88f"
        stroke="#a87c4f"
        strokeWidth="0.8"
      />
      <Bed x={104} y={184} />
      <text
        x="185"
        y="212"
        textAnchor="middle"
        fill="#18181b"
        fontSize="10.5"
        fontWeight="800"
      >
        Kamar Tidur
      </text>
      <text
        x="185"
        y="225"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9.5"
        fontWeight="600"
      >
        3.00 x 3.00
      </text>

      {/* Kamar tidur 2 */}
      <rect
        x="100"
        y="274"
        width="24"
        height="26"
        fill="#e8c88f"
        stroke="#a87c4f"
        strokeWidth="0.8"
      />
      <rect
        x="100"
        y="360"
        width="24"
        height="28"
        fill="#e8c88f"
        stroke="#a87c4f"
        strokeWidth="0.8"
      />
      <Bed x={104} y={300} />
      <text
        x="185"
        y="328"
        textAnchor="middle"
        fill="#18181b"
        fontSize="10.5"
        fontWeight="800"
      >
        Kamar Tidur
      </text>
      <text
        x="185"
        y="341"
        textAnchor="middle"
        fill="#18181b"
        fontSize="9.5"
        fontWeight="600"
      >
        3.00 x 3.00
      </text>

      {/* ============ DINDING ============ */}
      <g stroke="#18181b" strokeWidth="6" strokeLinecap="square" fill="none">
        {/* dinding luar kamar (kiri) */}
        <line x1="97" y1="151" x2="97" y2="393" />
        {/* atas kamar 1 */}
        <line x1="97" y1="151" x2="226" y2="151" />
        {/* pembatas kamar 1 / 2 */}
        <line x1="97" y1="272" x2="226" y2="272" />
        {/* bawah kamar 2 (jendela di tengah) */}
        <line x1="97" y1="393" x2="150" y2="393" />
        <line x1="190" y1="393" x2="226" y2="393" />
        {/* dinding kanan kamar (dengan bukaan pintu) */}
        <line x1="226" y1="151" x2="226" y2="228" />
        <line x1="226" y1="262" x2="226" y2="285" />
        <line x1="226" y1="316" x2="226" y2="345" />
        <line x1="226" y1="372" x2="226" y2="393" />
        {/* K. Mandi */}
        <line x1="270" y1="90" x2="358" y2="90" />
        <line x1="270" y1="90" x2="270" y2="120" />
        <line x1="270" y1="138" x2="270" y2="151" />
        <line x1="270" y1="151" x2="358" y2="151" />
        {/* dinding kanan rumah */}
        <line x1="358" y1="90" x2="358" y2="393" />
        {/* dinding bawah ruang keluarga (bukaan ke teras) */}
        <line x1="296" y1="393" x2="358" y2="393" />
      </g>

      {/* pintu: busur ayun */}
      <g fill="none" stroke="#52525b" strokeWidth="1.1" strokeDasharray="3 2">
        {/* kamar 1 */}
        <path d="M 226 262 A 34 34 0 0 1 192 228" />
        {/* kamar 2 */}
        <path d="M 226 285 A 31 31 0 0 0 195 316" />
        {/* pintu K. Mandi */}
        <path d="M 270 120 A 22 22 0 0 0 248 142" />
        {/* pintu depan */}
        <path d="M 226 345 A 27 27 0 0 1 253 372" />
      </g>
      <g stroke="#18181b" strokeWidth="1.8">
        <line x1="192" y1="228" x2="226" y2="228" />
        <line x1="195" y1="316" x2="226" y2="316" />
        <line x1="248" y1="142" x2="270" y2="142" />
        <line x1="226" y1="372" x2="253" y2="372" />
      </g>

      {/* jendela */}
      <g fill="#bfeaf0" stroke="#0e7490" strokeWidth="1">
        <rect x="124" y="148" width="42" height="6" />
        <rect x="150" y="390" width="40" height="6" />
        <rect x="260" y="390" width="26" height="6" />
      </g>
    </svg>
  );
}

// Denah Type 45 — mengikuti gambar referensi (kavling 10.00 x 13.00 m)
// Skala: 42 px = 1 m. Kavling: x 60..480, y 42..588

function Palm({ cx, cy, r = 20, dark = false }) {
  const leaf = dark ? "#2f5d1a" : "#4d9a2a";
  const leaf2 = dark ? "#3f7a22" : "#6dbb3a";
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r * 0.55}
          rx={r * 0.2}
          ry={r * 0.62}
          fill={i % 2 ? leaf2 : leaf}
          stroke="#1f3d0f"
          strokeWidth="0.5"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={r * 0.14} fill="#1f3d0f" />
    </g>
  );
}

function Bush({ cx, cy, r = 12, light = false }) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={light ? "#7fc241" : "#3f7a22"}
        opacity="0.9"
      />
      <circle
        cx={cx - r * 0.3}
        cy={cy - r * 0.3}
        r={r * 0.55}
        fill={light ? "#a3d95f" : "#5aa02f"}
        opacity="0.9"
      />
    </g>
  );
}

function FloorPlanType45() {
  return (
    <svg
      viewBox="0 0 540 640"
      className="h-auto w-full rounded-lg border border-zinc-200 bg-white"
    >
      <defs>
        <radialGradient id="lawn-45" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0%" stopColor="#86c53f" />
          <stop offset="100%" stopColor="#4f8a24" />
        </radialGradient>
        <pattern
          id="wood-45"
          width="12"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="24" fill="#9a5b25" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="24"
            stroke="#78350f"
            strokeWidth="0.7"
          />
        </pattern>
        <pattern
          id="marble-45"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="40" fill="#f8fafc" />
          <path d="M0 40 H40 V0" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        </pattern>
        <pattern
          id="tile-45"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <rect width="26" height="26" fill="#efe2c4" />
          <path d="M0 26 H26 V0" fill="none" stroke="#d6c39a" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="540" height="640" fill="#ffffff" />

      {/* ============ DIMENSI ============ */}
      <g
        stroke="#27272a"
        strokeWidth="1"
        fill="#18181b"
        fontSize="10.5"
        fontFamily="monospace"
        fontWeight="700"
      >
        {/* Atas 10.00 */}
        <line x1="60" y1="26" x2="480" y2="26" />
        <line x1="60" y1="20" x2="60" y2="32" />
        <line x1="480" y1="20" x2="480" y2="32" />
        <rect x="248" y="18" width="46" height="16" fill="#fff" stroke="none" />
        <text x="271" y="30" textAnchor="middle" stroke="none">
          10.00
        </text>

        {/* Kiri: 3.00 | 4.20 | 5.00 */}
        <line x1="40" y1="42" x2="40" y2="588" />
        {[42, 188, 370, 588].map((y) => (
          <line key={y} x1="34" y1={y} x2="46" y2={y} />
        ))}
        <text
          x="29"
          y="115"
          textAnchor="middle"
          stroke="none"
          transform="rotate(-90 29 115)"
        >
          3.00
        </text>
        <text
          x="29"
          y="279"
          textAnchor="middle"
          stroke="none"
          transform="rotate(-90 29 279)"
        >
          4.20
        </text>
        <text
          x="29"
          y="479"
          textAnchor="middle"
          stroke="none"
          transform="rotate(-90 29 479)"
        >
          5.00
        </text>

        {/* Kiri dalam: 9.20 */}
        <line x1="22" y1="188" x2="22" y2="588" />
        <line x1="16" y1="188" x2="28" y2="188" />
        <line x1="16" y1="588" x2="28" y2="588" />
        <text
          x="12"
          y="388"
          textAnchor="middle"
          stroke="none"
          transform="rotate(-90 12 388)"
        >
          9.20
        </text>

        {/* Kanan: 3.00 | 1.70 | 1.50 | 3.50 | 0.44 | 2.07 */}
        <line x1="500" y1="42" x2="500" y2="588" />
        {[42, 188, 261, 327, 479, 508, 588].map((y) => (
          <line key={y} x1="494" y1={y} x2="506" y2={y} />
        ))}
        <text
          x="513"
          y="115"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 513 115)"
        >
          3.00
        </text>
        <text
          x="513"
          y="228"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 513 228)"
        >
          1.70
        </text>
        <text
          x="513"
          y="298"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 513 298)"
        >
          1.50
        </text>
        <text
          x="513"
          y="407"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 513 407)"
        >
          3.50
        </text>
        <text
          x="513"
          y="497"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 513 497)"
          fontSize="9"
        >
          0.44
        </text>
        <text
          x="513"
          y="552"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 513 552)"
        >
          2.07
        </text>

        {/* Kanan luar: 13.00 */}
        <line x1="524" y1="42" x2="524" y2="588" />
        <line x1="518" y1="42" x2="530" y2="42" />
        <line x1="518" y1="588" x2="530" y2="588" />
        <text
          x="535"
          y="315"
          textAnchor="middle"
          stroke="none"
          transform="rotate(90 535 315)"
        >
          13.00
        </text>

        {/* Kiri luar: 13.00 */}
        <text
          x="2"
          y="315"
          textAnchor="middle"
          stroke="none"
          transform="rotate(-90 2 315)"
          fontSize="0"
        />

        {/* Bawah: 2.80 | 5.52 */}
        <line x1="60" y1="608" x2="480" y2="608" />
        <line x1="60" y1="602" x2="60" y2="614" />
        <line x1="204" y1="602" x2="204" y2="614" />
        <line x1="480" y1="602" x2="480" y2="614" />
        <text x="132" y="626" textAnchor="middle" stroke="none">
          2.80
        </text>
        <text x="342" y="626" textAnchor="middle" stroke="none">
          5.52
        </text>
      </g>

      {/* ============ KAVLING ============ */}
      <rect
        x="60"
        y="42"
        width="420"
        height="546"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="3"
      />

      {/* ============ SISA TANAH DIBELAKANG ============ */}
      <rect x="60" y="42" width="420" height="146" fill="#5c9a2c" />
      <ellipse cx="270" cy="115" rx="190" ry="52" fill="url(#lawn-45)" />
      <text
        x="205"
        y="104"
        textAnchor="middle"
        fill="#14290a"
        fontSize="16"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        Sisa Tanah
      </text>
      <text
        x="205"
        y="124"
        textAnchor="middle"
        fill="#14290a"
        fontSize="16"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        Dibelakang
      </text>
      {/* tanaman tepi */}
      <Palm cx={92} cy={70} r={30} />
      <Palm cx={455} cy={70} r={28} />
      <Palm cx={95} cy={165} r={22} />
      <Palm cx={458} cy={162} r={24} />
      <Palm cx={250} cy={58} r={16} />
      <Palm cx={330} cy={60} r={14} dark />
      <Bush cx={150} cy={56} r={11} light />
      <Bush cx={200} cy={52} r={10} />
      <Bush cx={390} cy={56} r={11} />
      <Bush cx={420} cy={176} r={10} light />
      <Bush cx={370} cy={178} r={9} />
      <Bush cx={72} cy={115} r={10} />
      <Bush cx={468} cy={115} r={10} light />
      {/* batu pijakan melengkung */}
      <g fill="#d9b985" stroke="#78350f" strokeWidth="0.9">
        <rect
          x="330"
          y="124"
          width="20"
          height="11"
          rx="5"
          transform="rotate(12 340 129)"
        />
        <rect
          x="352"
          y="104"
          width="16"
          height="11"
          rx="5"
          transform="rotate(-35 360 110)"
        />
        <rect
          x="376"
          y="96"
          width="14"
          height="11"
          rx="5"
          transform="rotate(-50 383 101)"
        />
        <rect
          x="396"
          y="92"
          width="14"
          height="11"
          rx="5"
          transform="rotate(-60 403 97)"
        />
      </g>
      {/* area kayu + 3 kursi */}
      <rect
        x="132"
        y="150"
        width="142"
        height="38"
        fill="#e4cfa1"
        stroke="#b08a50"
        strokeWidth="1"
      />
      {[142, 183, 224].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="155"
            width="28"
            height="28"
            rx="3"
            fill="#f1dcb8"
            stroke="#78350f"
            strokeWidth="1"
          />
          <rect
            x={x + 4}
            y="159"
            width="20"
            height="20"
            rx="2"
            fill="#e8c999"
            stroke="#a87c4f"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* ============ KAMAR 2 ============ */}
      <rect
        x="60"
        y="188"
        width="144"
        height="182"
        fill="url(#wood-45)"
        stroke="#18181b"
        strokeWidth="3"
      />
      {/* lemari atas */}
      <rect
        x="68"
        y="192"
        width="84"
        height="20"
        fill="#c9a06a"
        stroke="#451a03"
        strokeWidth="1"
      />
      <line
        x1="76"
        y1="202"
        x2="146"
        y2="202"
        stroke="#451a03"
        strokeWidth="0.8"
      />
      {/* nakas */}
      <rect
        x="68"
        y="236"
        width="24"
        height="24"
        fill="#d9954a"
        stroke="#451a03"
        strokeWidth="1"
      />
      <rect
        x="68"
        y="316"
        width="24"
        height="24"
        fill="#d9954a"
        stroke="#451a03"
        strokeWidth="1"
      />
      {/* tempat tidur */}
      <rect
        x="68"
        y="262"
        width="104"
        height="52"
        rx="2"
        fill="#efe0c2"
        stroke="#451a03"
        strokeWidth="1"
      />
      <rect
        x="72"
        y="266"
        width="22"
        height="19"
        rx="3"
        fill="#f8efdc"
        stroke="#78350f"
        strokeWidth="0.8"
      />
      <rect
        x="72"
        y="290"
        width="22"
        height="19"
        rx="3"
        fill="#f8efdc"
        stroke="#78350f"
        strokeWidth="0.8"
      />
      <rect
        x="132"
        y="262"
        width="22"
        height="52"
        fill="#a87c4f"
        opacity="0.85"
      />
      <rect
        x="98"
        y="278"
        width="62"
        height="20"
        rx="2"
        fill="#18181b"
        opacity="0.7"
      />
      <text
        x="129"
        y="292"
        textAnchor="middle"
        fill="#fff"
        fontSize="11"
        fontWeight="700"
      >
        Kamar 2
      </text>
      {/* pintu */}
      <path
        d="M 204 350 L 180 350 A 24 24 0 0 1 204 326"
        fill="none"
        stroke="#fff7ed"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />

      {/* ============ R. KELUARGA & R. TAMU (marmer) ============ */}
      <rect
        x="204"
        y="188"
        width="128"
        height="268"
        fill="url(#marble-45)"
        stroke="#18181b"
        strokeWidth="3"
      />
      {/* pintu belakang */}
      <rect x="240" y="186" width="38" height="5" fill="#ffffff" />
      <line
        x1="240"
        y1="188"
        x2="240"
        y2="214"
        stroke="#18181b"
        strokeWidth="1.6"
      />
      <path
        d="M 240 214 A 26 26 0 0 0 266 188"
        fill="none"
        stroke="#52525b"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />
      {/* TV console */}
      <rect
        x="208"
        y="226"
        width="12"
        height="104"
        fill="#a35a1f"
        stroke="#451a03"
        strokeWidth="1"
      />
      <line
        x1="214"
        y1="270"
        x2="226"
        y2="282"
        stroke="#27272a"
        strokeWidth="1.5"
      />
      {/* meja + sofa keluarga */}
      <rect
        x="238"
        y="246"
        width="30"
        height="48"
        rx="2"
        fill="#ffffff"
        stroke="#a1a1aa"
        strokeWidth="1"
      />
      <rect
        x="284"
        y="226"
        width="34"
        height="84"
        rx="8"
        fill="#d9bd92"
        stroke="#78350f"
        strokeWidth="1"
      />
      <rect x="288" y="232" width="14" height="72" rx="5" fill="#e8d3ae" />
      <text
        x="262"
        y="276"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        R. Keluarga
      </text>
      {/* R. Tamu */}
      <rect
        x="248"
        y="372"
        width="26"
        height="42"
        rx="2"
        fill="#d9731f"
        stroke="#7c2d12"
        strokeWidth="1"
      />
      <rect
        x="292"
        y="350"
        width="34"
        height="76"
        rx="8"
        fill="#c9c2b8"
        stroke="#52525b"
        strokeWidth="1"
      />
      <rect x="296" y="356" width="14" height="64" rx="5" fill="#dcd6cc" />
      <text
        x="262"
        y="440"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        R. Tamu
      </text>
      {/* pintu depan */}
      <line
        x1="206"
        y1="456"
        x2="206"
        y2="418"
        stroke="#18181b"
        strokeWidth="1.8"
      />
      <path
        d="M 206 418 A 38 38 0 0 1 244 456"
        fill="none"
        stroke="#52525b"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />

      {/* ============ DAPUR ============ */}
      <rect
        x="332"
        y="188"
        width="148"
        height="73"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="3"
      />
      {/* bukaan ke R. Keluarga */}
      <rect x="329" y="214" width="6" height="44" fill="#ffffff" />
      {/* jendela */}
      <rect
        x="338"
        y="185"
        width="52"
        height="6"
        fill="#bfeaf0"
        stroke="#0e7490"
        strokeWidth="1"
      />
      {/* kitchen set L */}
      <path
        d="M 340 192 H 476 V 258 H 456 V 212 H 340 Z"
        fill="#f4f4f5"
        stroke="#52525b"
        strokeWidth="1"
      />
      <rect
        x="404"
        y="194"
        width="30"
        height="16"
        rx="2"
        fill="#d4d4d8"
        stroke="#52525b"
        strokeWidth="1"
      />
      <rect
        x="440"
        y="214"
        width="34"
        height="34"
        fill="#e4e4e7"
        stroke="#52525b"
        strokeWidth="0.8"
      />
      <circle cx="449" cy="223" r="4" fill="#27272a" />
      <circle cx="465" cy="223" r="4" fill="#27272a" />
      <circle cx="449" cy="239" r="4" fill="#27272a" />
      <circle cx="465" cy="239" r="4" fill="#27272a" />
      <text
        x="398"
        y="236"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        Dapur
      </text>

      {/* ============ WC ============ */}
      <rect
        x="396"
        y="261"
        width="84"
        height="66"
        fill="#f1f5f9"
        stroke="#18181b"
        strokeWidth="3"
      />
      <rect
        x="452"
        y="268"
        width="24"
        height="30"
        rx="3"
        fill="#ffffff"
        stroke="#52525b"
        strokeWidth="1"
      />
      <ellipse
        cx="462"
        cy="283"
        rx="7"
        ry="9"
        fill="#ffffff"
        stroke="#52525b"
        strokeWidth="1"
      />
      <circle
        cx="466"
        cy="312"
        r="8"
        fill="#ffffff"
        stroke="#52525b"
        strokeWidth="1"
      />
      <path
        d="M 396 322 L 424 322 A 28 28 0 0 0 396 294"
        fill="none"
        stroke="#52525b"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <text
        x="428"
        y="296"
        textAnchor="middle"
        fill="#18181b"
        fontSize="11"
        fontWeight="800"
      >
        WC
      </text>
      {/* dimensi 1.25 */}
      <g
        stroke="#27272a"
        strokeWidth="1"
        fill="#18181b"
        fontSize="10"
        fontFamily="monospace"
        fontWeight="700"
      >
        <line x1="334" y1="316" x2="394" y2="316" />
        <line x1="334" y1="311" x2="334" y2="321" />
        <line x1="394" y1="311" x2="394" y2="321" />
        <rect
          x="346"
          y="308"
          width="38"
          height="14"
          fill="#fff"
          stroke="none"
        />
        <text x="365" y="319" textAnchor="middle" stroke="none">
          1.25
        </text>
      </g>

      {/* ============ KAMAR 1 ============ */}
      <rect
        x="332"
        y="330"
        width="148"
        height="149"
        fill="url(#wood-45)"
        stroke="#18181b"
        strokeWidth="3"
      />
      <rect
        x="396"
        y="334"
        width="76"
        height="20"
        fill="#c9a06a"
        stroke="#451a03"
        strokeWidth="1"
      />
      <line
        x1="402"
        y1="344"
        x2="466"
        y2="344"
        stroke="#451a03"
        strokeWidth="0.8"
      />
      <rect
        x="450"
        y="364"
        width="22"
        height="22"
        fill="#d9954a"
        stroke="#451a03"
        strokeWidth="1"
      />
      <rect
        x="450"
        y="424"
        width="22"
        height="22"
        fill="#d9954a"
        stroke="#451a03"
        strokeWidth="1"
      />
      <rect
        x="360"
        y="370"
        width="104"
        height="70"
        rx="2"
        fill="#efe0c2"
        stroke="#451a03"
        strokeWidth="1"
      />
      <rect
        x="436"
        y="374"
        width="22"
        height="26"
        rx="3"
        fill="#f8efdc"
        stroke="#78350f"
        strokeWidth="0.8"
      />
      <rect
        x="436"
        y="408"
        width="22"
        height="26"
        rx="3"
        fill="#f8efdc"
        stroke="#78350f"
        strokeWidth="0.8"
      />
      <rect
        x="364"
        y="374"
        width="22"
        height="62"
        fill="#a87c4f"
        opacity="0.85"
      />
      <rect
        x="372"
        y="396"
        width="74"
        height="20"
        rx="2"
        fill="#18181b"
        opacity="0.7"
      />
      <text
        x="409"
        y="410"
        textAnchor="middle"
        fill="#fff"
        fontSize="11"
        fontWeight="700"
      >
        Kamar 1
      </text>
      {/* pintu kamar 1 */}
      <path
        d="M 332 334 L 366 334 A 34 34 0 0 1 332 368"
        fill="none"
        stroke="#fff7ed"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />
      {/* jendela bawah */}
      <rect
        x="385"
        y="476"
        width="46"
        height="6"
        fill="#bfeaf0"
        stroke="#0e7490"
        strokeWidth="1"
      />

      {/* ============ CARPORT ============ */}
      <rect
        x="60"
        y="370"
        width="144"
        height="218"
        fill="#a8a29e"
        stroke="#18181b"
        strokeWidth="3"
      />
      <rect
        x="147"
        y="367"
        width="46"
        height="6"
        fill="#bfeaf0"
        stroke="#0e7490"
        strokeWidth="1"
      />
      <g transform="translate(84, 392)">
        <rect
          x="0"
          y="0"
          width="98"
          height="188"
          rx="30"
          fill="#e4e4e7"
          stroke="#3f3f46"
          strokeWidth="1.8"
        />
        <rect x="10" y="40" width="78" height="100" rx="16" fill="#52525b" />
        <rect x="16" y="62" width="66" height="58" rx="9" fill="#d4d4d8" />
        <rect x="12" y="8" width="18" height="7" rx="2" fill="#fef08a" />
        <rect x="68" y="8" width="18" height="7" rx="2" fill="#fef08a" />
        <rect x="14" y="166" width="20" height="6" rx="2" fill="#fca5a5" />
        <rect x="64" y="166" width="20" height="6" rx="2" fill="#fca5a5" />
      </g>
      <text
        x="132"
        y="492"
        textAnchor="middle"
        fill="#18181b"
        fontSize="12"
        fontWeight="800"
      >
        Carport
      </text>
      {/* dimensi 2.75 */}
      <g
        stroke="#27272a"
        strokeWidth="1"
        fill="#18181b"
        fontSize="10"
        fontFamily="monospace"
        fontWeight="700"
      >
        <line x1="62" y1="552" x2="204" y2="552" />
        <line x1="62" y1="547" x2="62" y2="557" />
        <line x1="204" y1="547" x2="204" y2="557" />
        <rect
          x="112"
          y="544"
          width="40"
          height="14"
          fill="#d6d3d1"
          stroke="none"
        />
        <text x="132" y="555" textAnchor="middle" stroke="none">
          2.75
        </text>
      </g>

      {/* ============ TERAS & TAMAN DEPAN ============ */}
      <rect x="204" y="479" width="276" height="109" fill="url(#lawn-45)" />
      <rect
        x="204"
        y="456"
        width="135"
        height="52"
        fill="url(#tile-45)"
        stroke="#78350f"
        strokeWidth="1.4"
      />
      <rect
        x="274"
        y="453"
        width="26"
        height="6"
        fill="#bfeaf0"
        stroke="#0e7490"
        strokeWidth="1"
      />
      <text
        x="272"
        y="486"
        textAnchor="middle"
        fill="#18181b"
        fontSize="12"
        fontWeight="800"
      >
        Teras
      </text>
      {/* dimensi 1.00 */}
      <g
        stroke="#27272a"
        strokeWidth="1"
        fill="#18181b"
        fontSize="9.5"
        fontFamily="monospace"
        fontWeight="700"
      >
        <line x1="316" y1="458" x2="316" y2="508" />
        <line x1="311" y1="458" x2="321" y2="458" />
        <line x1="311" y1="508" x2="321" y2="508" />
        <rect
          x="296"
          y="476"
          width="30"
          height="13"
          fill="#efe2c4"
          stroke="none"
        />
        <text x="311" y="486" textAnchor="middle" stroke="none">
          1.00
        </text>
      </g>
      {/* strip 0.44 di depan Kamar 1 */}
      <rect
        x="339"
        y="479"
        width="141"
        height="29"
        fill="#a8a29e"
        opacity="0.35"
      />
      {/* tanaman */}
      <Palm cx={455} cy={562} r={28} />
      <Bush cx={370} cy={496} r={13} />
      <Bush cx={400} cy={494} r={10} light />
      <Bush cx={430} cy={496} r={12} />
      <Bush cx={452} cy={528} r={14} light />
      <Bush cx={466} cy={510} r={11} />
      <Bush cx={228} cy={574} r={12} />
      <Bush cx={258} cy={578} r={9} light />
      <Palm cx={226} cy={560} r={16} />
      {/* batu pijakan: 3 melintang + 5 vertikal */}
      <g fill="#efe2c4" stroke="#b08a50" strokeWidth="0.9">
        <rect x="236" y="520" width="42" height="12" />
        <rect x="236" y="538" width="42" height="12" />
        <rect x="236" y="556" width="42" height="12" />
        <rect x="288" y="534" width="18" height="34" />
        <rect x="312" y="534" width="18" height="34" />
        <rect x="336" y="534" width="18" height="34" />
        <rect x="360" y="534" width="18" height="34" />
        <rect x="384" y="534" width="18" height="34" />
        <rect x="370" y="574" width="34" height="9" />
      </g>
      {/* pagar kecil di sisi carport */}
      <g stroke="#78350f" strokeWidth="1.6">
        <line x1="190" y1="470" x2="204" y2="470" />
        <line x1="190" y1="480" x2="204" y2="480" />
        <line x1="190" y1="490" x2="204" y2="490" />
      </g>
    </svg>
  );
}

function ArchitecturalFloorPlan({ unitId }) {
  if (unitId === "type-36") return <FloorPlanType36 />;
  return <FloorPlanType45 />;
}

export default function FloorPlanSection({ selectedUnitId, onSelectUnit }) {
  const activeUnit =
    HOUSE_TYPES.find((u) => u.id === selectedUnitId) || HOUSE_TYPES[0];
  const [zoomOpen, setZoomOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    `Halo Kak ${CONTACT_PERSON}, boleh kirimkan file denah resolusi tinggi untuk *${activeUnit.code}* Fhaira Regency 2?`,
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
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:text-zinc-900"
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
                Luas Bangunan {activeUnit.buildingArea} m² / Luas Tanah{" "}
                {activeUnit.landArea} m²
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
                <p className="font-serif text-lg text-zinc-900">
                  Denah {activeUnit.code}
                </p>
                <p className="text-xs text-zinc-500">
                  Dimensi {activeUnit.dimensions} • LT {activeUnit.landArea} m²
                  / LB {activeUnit.buildingArea} m²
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

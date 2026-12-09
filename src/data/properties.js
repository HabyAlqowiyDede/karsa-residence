export const WHATSAPP_NUMBER = '6288214514067';
export const CONTACT_PERSON = 'Dhiva';
export const CONTACT_DISPLAY = '0882 1451 4067';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const HOUSE_TYPES = [
  {
    id: 'type-36',
    code: 'Type 36+/90',
    shortName: 'Type 36+',
    category: 'Rumah Subsidi',
    tagline: 'Scandinavian Compact Pertama di Kota Pariaman',
    priceCash: 240000000,
    dpMinimal: 70000000,
    plafonKpr: 157500000,
    bookingFee: 5000000,
    landArea: 90,
    buildingArea: 36,
    dimensions: '7.5 m × 12.0 m',
    bedrooms: 2,
    bathrooms: 1,
    carports: 1,
    ceilingHeight: '3.5 m',
    electricity: '1.300 W',
    water: 'Sumur Bor / PDAM',
    roofType: 'Atap Spandek / Croswan',
    floorFinish: 'Lantai Full Keramik',
    image: '/images/fhaira-type36-real.jpg',
    installments: {
      10: 1672653,
      15: 1247082,
      20: 1040750,
    },
    architectureNotes: [
      'Fasad Scandinavian modern dengan atap pelana putih tinggi, kisi kayu vertikal hangat, dan jendela kaca vertikal di puncak gable.',
      'Pintu utama kayu modern didampingi jendela tinggi dengan kusen hitam dan pencahayaan teras hangat.',
      'Carport luas di sisi kiri terintegrasi dengan dinding aksen abu-abu modern dan taman depan yang rapi.',
    ],
    specs: [
      '2 Kamar Tidur',
      'Dapur Terbuka & Area Belakang',
      '1 Kamar Mandi',
      'Ruang Tamu Tinggi 3.5 m',
      'Lantai Full Keramik',
      'Struktur Bertulang Finishing Full Cat',
      'Pondasi Batu Kali & Plat Setempat',
      'Scandinavian Design',
      'Atap Spandek / Croswan',
      'Air Sumur Bor / PDAM',
      'Listrik 1.300 W',
    ],
    rooms: [
      { name: 'Carport (Kiri Depan)', size: '3.08 × 4.50 m' },
      { name: 'Taman Depan (Kanan Depan)', size: '4.50 × 4.50 m' },
      { name: 'Kamar Tidur 1 (Depan Kiri)', size: '3.08 × 3.00 m' },
      { name: 'Kamar Tidur 2 (Belakang Kiri)', size: '3.08 × 3.00 m' },
      { name: 'Ruang Tamu (Plafon 3.5m)', size: '3.20 × 3.00 m' },
      { name: 'Ruang Makan / Keluarga', size: '3.20 × 3.00 m' },
      { name: 'Kamar Mandi & Dapur (Belakang)', size: '3.50 × 1.50 m' },
      { name: 'Sisa Tanah Belakang', size: '3.08 × 1.50 m' },
    ],
  },
  {
    id: 'type-45',
    code: 'Type 45/100',
    shortName: 'Type 45',
    category: 'Rumah Komersil',
    tagline: 'Scandinavian Luas dengan Sisa Tanah Belakang Lega',
    priceCash: 380000000,
    dpMinimal: 50000000,
    plafonKpr: 330000000,
    bookingFee: 5000000,
    landArea: 100,
    buildingArea: 45,
    dimensions: '8.0 m × 13.0 m',
    bedrooms: 2,
    bathrooms: 1,
    carports: 1,
    ceilingHeight: '3.5 m',
    electricity: '1.300 W',
    water: 'Sumur Bor / PDAM',
    roofType: 'Atap Pelana Scandinavian',
    floorFinish: 'Lantai Full Keramik',
    image: '/images/fhaira-type45-real.jpg',
    installments: {
      10: 3500162,
      15: 2609619,
      20: 2177854,
    },
    architectureNotes: [
      'Fasad Scandinavian modern berjejer rapi di sepanjang jalan cluster cor beton selebar 9 meter.',
      'Lebar muka kavling 8 meter dengan pembagian carport, teras masuk, dan taman depan yang proporsional.',
      'Memiliki sisa tanah belakang selebar penuh 8,0 × 3,8 meter untuk taman atau pengembangan ruang.',
    ],
    specs: [
      '2 Kamar Tidur Luas',
      'Dapur & Sisa Tanah Belakang 3.8 m',
      '1 Kamar Mandi / WC',
      'Ruang Tamu & Ruang Keluarga Lega',
      'Struktur Bertulang',
      'Pondasi Batu Kali & Plat Setempat',
      'Scandinavian Design',
      'Air Sumur Bor / PDAM',
      'Listrik 1.300 W',
    ],
    rooms: [
      { name: 'Carport (Kiri Depan)', size: '2.75 × 5.00 m' },
      { name: 'Teras Depan (Tengah)', size: '2.50 × 1.80 m' },
      { name: 'Taman Depan (Kanan Depan)', size: '2.75 × 2.51 m' },
      { name: 'Kamar 2 (Kiri)', size: '2.68 × 4.20 m' },
      { name: 'R. Tamu & R. Keluarga (Tengah)', size: '2.50 × 6.50 m' },
      { name: 'Kamar 1 (Kanan)', size: '2.75 × 3.50 m' },
      { name: 'WC / Kamar Mandi (Kanan Tengah)', size: '2.75 × 1.10 m' },
      { name: 'Dapur (Kanan Belakang)', size: '2.75 × 1.70 m' },
      { name: 'Sisa Tanah di Belakang', size: '8.00 × 3.80 m' },
    ],
  },
];

export const KEUNGGULAN_KAMI = [
  {
    title: 'Lokasi Tepi Jalan Raya',
    description:
      'Berada di Kelurahan Taratak, Kota Pariaman dengan akses cepat ke pusat perbelanjaan, pendidikan, dan fasilitas kesehatan.',
  },
  {
    title: 'Desain Scandinavian Pertama di Kota Pariaman',
    description:
      'Mengusung arsitektur pelana modern khas Skandinavia yang bersih, terang, dan berkelas.',
  },
  {
    title: 'Struktur Kokoh Plat Setempat',
    description:
      'Dibangun menggunakan pondasi batu kali dan plat setempat dengan struktur beton bertulang yang tahan lama.',
  },
];

export const UNGGULAN_CLUSTER = [
  {
    title: 'Jalan Cor Beton Lebar 9 Meter',
    metric: 'ROW 9 m',
    description: 'Jalan utama cluster luas dan dicor beton kuat, nyaman untuk papasan 2 mobil dan akses tamu.',
  },
  {
    title: 'Ruang Taman Bermain Anak',
    metric: 'Fasum 71 m²',
    description: 'Area terbuka hijau dan taman bermain aman bagi tumbuh kembang anak di dalam kawasan.',
  },
  {
    title: 'Gerbang Mewah One Gate System',
    metric: '24/7 Access',
    description: 'Sistem satu pintu gerbang utama untuk menjaga ketenangan, privasi, dan keamanan penghuni.',
  },
];

export const SUBSIDY_BUDGET_BREAKDOWN = {
  items: [
    { label: 'a. Uang Muka / DP', amount: 60000000, type: 'add' },
    { label: 'b. Booking Blok', amount: 5000000, type: 'add' },
    { label: 'c. Estimasi Biaya Akad, Notaris, AJB & Pajak', amount: 10250000, type: 'add' },
    { label: 'd. Estimasi Biaya ADM & HT', amount: 2900000, type: 'add' },
  ],
  subtotal: 78150000,
  deductions: [
    { label: 'Dikurangi Subsidi Bantuan Uang Muka (SBUM)', amount: 4000000 },
    { label: 'Diskon Developer', amount: 4150000 },
  ],
  totalUntilAkad: 70000000,
};

export const BROCHURE_TERMS = [
  'Jika biaya notaris dan biaya akad dibayarkan sewaktu akad, maka tidak ada diskon.',
  'Booking blok rumah komersil minimal Rp 5.000.000.',
  'Bagian hook dikenakan biaya booking Rp 5.000.000.',
  'Kelebihan tanah dimulai dari Rp 1.000.000.',
  'Apabila terjadi penolakan dari bank, maka booking blok dan DP dikembalikan 100%.',
  'Apabila terjadi pembatalan sepihak, maka booking blok/administrasi hangus dan DP dikembalikan 100%.',
  'Harga jual, suku bunga, dan spesifikasi bangunan tidak mengikat serta dapat berubah mengikuti ketentuan Kementerian PUPR.',
  'Harga jual sudah termasuk biaya IMB/PBG, PBB, pemecahan sertifikat, pemasangan listrik, dan air bersih.',
  'Uang muka dapat diperbesar untuk memperkecil angsuran bulanan.',
  'Pembayaran dianggap sah apabila telah diterima developer di atas kwitansi asli yang ditandatangani dan distempel.',
];

// Site plan kavling sesuai denah Blok A, B, C pada brosur Fhaira Regency 2
export const SITE_PLAN_LOTS = [
  // Blok A (Depan Kanan)
  { id: 'A1', block: 'A', type: 'Type 45', area: 92 },
  { id: 'A2', block: 'A', type: 'Type 45', area: 120, hook: true },
  { id: 'A3', block: 'A', type: 'Type 45', area: 99 },
  // Blok B (Sisi Kiri Jalan 9m & Jalan 6m)
  { id: 'B1', block: 'B', type: 'Type 45', area: 115 },
  { id: 'B2', block: 'B', type: 'Type 45', area: 116 },
  { id: 'B3', block: 'B', type: 'Type 45', area: 116 },
  { id: 'B4', block: 'B', type: 'Type 45', area: 116 },
  { id: 'B5', block: 'B', type: 'Type 45', area: 117 },
  { id: 'B6', block: 'B', type: 'Type 36+', area: 103 },
  { id: 'B7', block: 'B', type: 'Type 36+', area: 103 },
  { id: 'B8', block: 'B', type: 'Type 36+', area: 103 },
  { id: 'B9', block: 'B', type: 'Type 36+', area: 98 },
  { id: 'B10', block: 'B', type: 'Type 36+', area: 104 },
  { id: 'B11', block: 'B', type: 'Type 36+', area: 104 },
  // Blok C (Sisi Kanan Jalan 9m)
  { id: 'C1', block: 'C', type: 'Type 45', area: 117 },
  { id: 'C2', block: 'C', type: 'Type 45', area: 117 },
  { id: 'C3', block: 'C', type: 'Type 45', area: 119 },
  { id: 'C4', block: 'C', type: 'Type 45', area: 120 },
  { id: 'C5', block: 'C', type: 'Type 36+', area: 106 },
  { id: 'C6', block: 'C', type: 'Type 36+', area: 107 },
  { id: 'C7', block: 'C', type: 'Type 36+', area: 107 },
  { id: 'C8', block: 'C', type: 'Type 36+', area: 108 },
  { id: 'C9', block: 'C', type: 'Type 36+', area: 109 },
  { id: 'C10', block: 'C', type: 'Type 36+', area: 110 },
  { id: 'C11', block: 'C', type: 'Type 36+', area: 111 },
  { id: 'C12', block: 'C', type: 'Type 36+', area: 98 },
  { id: 'FASUM-1', block: 'Fasum', type: 'Taman Bermain', area: 71 },
  { id: 'FASUM-2', block: 'Fasum', type: 'Fasum / RTH', area: 103 },
];

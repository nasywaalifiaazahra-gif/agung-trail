import type { ImageSourcePropType } from 'react-native';

export const bulanNama = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const bulanSingkat = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const tglPendek = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return `${d.getDate()} ${bulanSingkat[d.getMonth()]} ${d.getFullYear()}`;
};

export const tema = {
  basalt: '#20262b',
  lumut: '#2f6f4e',
  kabut: '#eef2ee',
  bara: '#c8452d',
  belerang: '#d99a1e',
  senja: '#2d5b8a',
  abu: '#6b7378',
};

export type Penutupan = { mulai: string; selesai: string; alasan: string; sumber: string };

// Penutupan yang sudah diumumkan pada 2026. Jadwal bisa berubah atau diperpanjang.
export const penutupan: Penutupan[] = [
  {
    mulai: '2026-03-28',
    selesai: '2026-04-24',
    alasan: 'Karya Ida Bhatara Turun Kabeh di Pura Agung Besakih',
    sumber: 'Detik Bali, CNN Indonesia',
  },
  {
    mulai: '2026-06-26',
    selesai: '2026-07-02',
    alasan: 'Upacara di Pura Besakih dan Karya Aci Purnama Kasa di Pura Pengubengan',
    sumber: 'Kompas, Mounture',
  },
  {
    mulai: '2026-10-21',
    selesai: '2026-11-18',
    alasan: 'Pujawali Purnama Kelima di Pura Pasar Agung (semula sampai 5 November, lalu diperpanjang)',
    sumber: 'NusaBali, IDN Times, Tribun Travel',
  },
];

export const infoJalur = {
  Pengubengan: {
    judul: 'Jalur Pura Pengubengan (Besakih)',
    foto: require('../assets/images/pengubengan.jpg') as ImageSourcePropType,
    basecamp: 'Pura Pengubengan, Desa Besakih, Kec. Rendang',
    tujuan: 'Puncak Sejati (±3.142 mdpl)',
    durasi: '±6–7 jam naik, 11–13 jam pulang-pergi',
    tingkat: 'Berat, pendakian malam',
    catatan: 'Wajib didampingi pemandu lokal.',
    biaya: [
      ['Tiket masuk', '±Rp25.000–50.000 per orang (WNI)'],
      ['Pemandu lokal', '±Rp700.000–1.000.000 per grup kecil'],
    ],
  },
  'Pasar Agung': {
    judul: 'Jalur Pura Pasar Agung',
    foto: require('../assets/images/pasaragung.jpg') as ImageSourcePropType,
    basecamp: 'Pura Pasar Agung, Desa Sebudi, Kec. Selat',
    tujuan: 'Bibir kawah (±2.800–2.900 mdpl)',
    durasi: '±3–5 jam naik, mulai sekitar pukul 01.00',
    tingkat: 'Menengah ke berat, medan terjal',
    catatan: 'Pemandu lokal wajib atau sangat dianjurkan.',
    biaya: [
      ['Tiket masuk', '±Rp25.000–50.000 per orang (WNI)'],
      ['Pemandu lokal', '±Rp500.000–1.200.000 per grup (beda antar penyedia)'],
      ['Ojek ke Pos 1', '±Rp50.000 per orang'],
    ],
  },
} as const;

export const sumberInfo =
  'Perkiraan dari Kompas, NusaBali, IDN Times, Detik, OgoBali, dan situs operator pendakian. Harga dan aturan bisa berubah, jadi konfirmasi ke pengelola atau pemandu.';

export const kategoriKejadian = ['Longsor', 'Pohon tumbang', 'Jalur licin', 'Cuaca buruk', 'Sumber air', 'Jalur dibersihkan', 'Lainnya'];
export const tingkatList = ['Info', 'Waspada', 'Bahaya'] as const;
export const warnaTingkat: Record<string, string> = {
  Info: tema.senja,
  Waspada: tema.belerang,
  Bahaya: tema.bara,
};

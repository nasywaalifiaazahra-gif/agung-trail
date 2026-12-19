import { jalur } from './jalur';

export type NamaJalur = 'Pengubengan' | 'Pasar Agung';

export type Pos = {
  id: string;
  jalur: NamaJalur;
  nama: string;
  fraksi: number; // 0 = titik awal jalur, 1 = titik akhir jalur
  ket: string;
};

// CATATAN: nama pos diambil dari panduan pendakian dan label peta OpenTopoMap.
// Letak pos di peta hanya PERKIRAAN: ditempatkan pada fraksi jarak di sepanjang
// jalur jiplakan. Untuk lebih tepat, ubah angka `fraksi` sampai marker cocok
// dengan label pos atau garis kontur di peta.
export const daftarPos: Pos[] = [
  { id: 'pg-base', jalur: 'Pengubengan', nama: 'Basecamp Pura Pengubengan', fraksi: 0, ket: 'Registrasi, tiket, dan pertemuan dengan pemandu.' },
  { id: 'pg-1', jalur: 'Pengubengan', nama: 'Pos 1', fraksi: 0.12, ket: 'Hutan tropis lebat, tanah lembap.' },
  { id: 'pg-gk', jalur: 'Pengubengan', nama: 'Pos Giri Kusuma', fraksi: 0.28, ket: 'Titik istirahat setelah Pos 1.' },
  { id: 'pg-2', jalur: 'Pengubengan', nama: 'Pos 2 (Camp Ground)', fraksi: 0.45, ket: 'Area berkemah, sekitar 15 menit dari Pos 2.' },
  { id: 'pg-ka', jalur: 'Pengubengan', nama: 'Pos Kori Agung', fraksi: 0.65, ket: 'Medan batu besar dengan kemiringan 40–60 derajat.' },
  { id: 'pg-puncak', jalur: 'Pengubengan', nama: 'Puncak', fraksi: 1, ket: 'Titik akhir jalur jiplakan, dekat titik tertinggi di peta.' },
  { id: 'pa-base', jalur: 'Pasar Agung', nama: 'Basecamp Pura Pasar Agung', fraksi: 0, ket: 'Titik awal pendakian, biasanya mulai sekitar pukul 01.00.' },
  { id: 'pa-cp3', jalur: 'Pasar Agung', nama: 'Check Point 3 (Batu Kasur)', fraksi: 0.8, ket: 'Label "Check point 3" pada peta OpenTopoMap.' },
  { id: 'pa-kawah', jalur: 'Pasar Agung', nama: 'Bibir kawah', fraksi: 1, ket: 'Titik akhir jalur Pasar Agung.' },
];

export const cariPos = (id?: string) => daftarPos.find((p) => p.id === id);

const rad = (d: number) => (d * Math.PI) / 180;
const jarak = (a: [number, number], b: [number, number]) => {
  const R = 6371000;
  const dLat = rad(b[1] - a[1]);
  const dLng = rad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

const ruas = (nama: string) => {
  const k = jalur[nama] ?? [];
  return k.slice(1).map((p, i) => jarak(k[i], p));
};

export const panjangJalurKm = (nama: string) => ruas(nama).reduce((a, b) => a + b, 0) / 1000;

// Mengembalikan [latitude, longitude] pada fraksi jarak tertentu di sepanjang jalur
export function titikDiJalur(nama: string, fraksi: number): [number, number] {
  const k = jalur[nama] ?? [];
  if (!k.length) return [-8.35, 115.49];
  const seg = ruas(nama);
  const total = seg.reduce((a, b) => a + b, 0);
  let sisa = Math.min(Math.max(fraksi, 0), 1) * total;
  for (let i = 0; i < seg.length; i++) {
    if (sisa <= seg[i]) {
      const t = seg[i] === 0 ? 0 : sisa / seg[i];
      const [x1, y1] = k[i];
      const [x2, y2] = k[i + 1];
      return [y1 + (y2 - y1) * t, x1 + (x2 - x1) * t];
    }
    sisa -= seg[i];
  }
  const akhir = k[k.length - 1];
  return [akhir[1], akhir[0]];
}

export const koordinatPos = (p: Pos) => titikDiJalur(p.jalur, p.fraksi);

// Puncak adalah titik tetap (bukan dari laporan): ujung jalur jiplakan,
// tempat OpenTopoMap menandai titik tertinggi.
export const puncak = {
  nama: 'Puncak Gunung Agung',
  koordinat: titikDiJalur('Pengubengan', 1),
  ket: 'Peta topografi menandai sekitar 3.031 mdpl di titik ini. Banyak sumber menulis ±3.142 mdpl untuk Puncak Sejati, jadi angkanya berbeda antar sumber.',
};

import { ref, remove, update } from 'firebase/database';
import { db } from '../firebaseConfig';
import { cariPos, koordinatPos } from './pos';

const lalu = (hari: number, jam = 0) => new Date(Date.now() - hari * 86400000 - jam * 3600000).toISOString();

const contoh = [
  { id: 'contoh-1', posId: 'pg-ka', kategori: 'Longsor', tingkat: 'Waspada', status: 'Aktif', judul: 'Longsor batu kecil di jalur', deskripsi: 'Material batu menutup sebagian jalur. Lewati satu per satu dan ikuti arahan pemandu. (data simulasi)', tanggal: lalu(1) },
  { id: 'contoh-2', posId: 'pg-1', kategori: 'Pohon tumbang', tingkat: 'Waspada', status: 'Aktif', judul: 'Pohon tumbang melintang', deskripsi: 'Pohon tumbang menghalangi jalur. Bisa dilewati dengan memutar di sisi kiri. (data simulasi)', tanggal: lalu(2) },
  { id: 'contoh-3', posId: 'pa-cp3', kategori: 'Jalur licin', tingkat: 'Waspada', status: 'Aktif', judul: 'Jalur licin setelah hujan', deskripsi: 'Batu dan pasir licin. Gunakan sepatu bergerigi dan tongkat. (data simulasi)', tanggal: lalu(0, 3) },
  { id: 'contoh-4', posId: 'pa-kawah', kategori: 'Cuaca buruk', tingkat: 'Bahaya', status: 'Aktif', judul: 'Kabut tebal dan angin kencang', deskripsi: 'Jarak pandang sangat pendek di bibir kawah. Tunda pendakian ke atas. (data simulasi)', tanggal: lalu(0, 1) },
  { id: 'contoh-5', posId: 'pg-gk', kategori: 'Jalur dibersihkan', tingkat: 'Info', status: 'Selesai', judul: 'Pembersihan jalur selesai', deskripsi: 'Jalur sudah dibersihkan dari ranting dan sampah. (data simulasi)', tanggal: lalu(5) },
];

export const isiDataContoh = async () => {
  const payload: Record<string, any> = {};
  contoh.forEach(({ id, ...d }) => {
    const pos = cariPos(d.posId)!;
    const [lat, lng] = koordinatPos(pos);
    payload[id] = {
      ...d,
      jalur: pos.jalur,
      pos: pos.nama,
      latitude: Number(lat.toFixed(6)),
      longitude: Number(lng.toFixed(6)),
      akurasi: '',
    };
  });
  await update(ref(db, 'laporan'), payload);
};

export const hapusSemuaLaporan = () => remove(ref(db, 'laporan'));

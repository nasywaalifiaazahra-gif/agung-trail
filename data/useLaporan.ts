import { onValue, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { db } from '../firebaseConfig';

export type Laporan = {
  id: string;
  judul: string;
  deskripsi: string;
  jalur: string;
  posId: string;
  pos: string;
  kategori: string;
  tingkat: string;
  status: string;
  latitude: number;
  longitude: number;
  akurasi: string;
  tanggal: string;
};

export function useLaporan() {
  const [data, setData] = useState<Laporan[]>([]);

  useEffect(
    () =>
      onValue(ref(db, 'laporan'), (snap) => {
        const v = snap.val() ?? {};
        const list: Laporan[] = Object.entries(v).map(([id, d]: [string, any]) => ({
          id,
          judul: d.judul ?? '',
          deskripsi: d.deskripsi ?? '',
          jalur: d.jalur ?? '',
          posId: d.posId ?? '',
          pos: d.pos ?? '',
          kategori: d.kategori ?? 'Lainnya',
          tingkat: d.tingkat ?? 'Info',
          status: d.status ?? 'Aktif',
          latitude: Number(d.latitude),
          longitude: Number(d.longitude),
          akurasi: String(d.akurasi ?? ''),
          tanggal: d.tanggal ?? '',
        }));
        list.sort((a, b) => b.tanggal.localeCompare(a.tanggal));
        setData(list);
      }),
    []
  );

  return data;
}

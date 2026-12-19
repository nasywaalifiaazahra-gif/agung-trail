import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { bulanNama, penutupan, tema } from '../data/info';

const hari = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const pad = (n: number) => String(n).padStart(2, '0');
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const cari = (tgl: string) => penutupan.find((p) => tgl >= p.mulai && tgl <= p.selesai);
const tampil = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return `${d} ${bulanNama[m - 1]} ${y}`;
};

export default function Kalender() {
  const now = new Date();
  const hariIni = iso(now.getFullYear(), now.getMonth(), now.getDate());
  const [thn, setThn] = useState(now.getFullYear());
  const [bln, setBln] = useState(now.getMonth());
  const [pilih, setPilih] = useState(hariIni);

  const geser = (n: number) => {
    const d = new Date(thn, bln + n, 1);
    setThn(d.getFullYear());
    setBln(d.getMonth());
  };

  const awal = (new Date(thn, bln, 1).getDay() + 6) % 7; // Senin = 0
  const jumlah = new Date(thn, bln + 1, 0).getDate();
  const sel: (number | null)[] = [...Array(awal).fill(null), ...Array.from({ length: jumlah }, (_, i) => i + 1)];
  while (sel.length % 7) sel.push(null);

  const tutup = cari(pilih);

  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <TouchableOpacity onPress={() => geser(-1)} hitSlop={12}>
          <Text style={{ fontSize: 26, color: tema.lumut, paddingHorizontal: 8 }}>‹</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: '700', color: tema.basalt }}>
          {bulanNama[bln]} {thn}
        </Text>
        <TouchableOpacity onPress={() => geser(1)} hitSlop={12}>
          <Text style={{ fontSize: 26, color: tema.lumut, paddingHorizontal: 8 }}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: 'row' }}>
        {hari.map((h) => (
          <Text key={h} style={{ width: `${100 / 7}%`, textAlign: 'center', color: tema.abu, fontSize: 12, marginBottom: 4 }}>
            {h}
          </Text>
        ))}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {sel.map((d, i) => {
          if (d === null) return <View key={i} style={{ width: `${100 / 7}%`, height: 40 }} />;
          const tgl = iso(thn, bln, d);
          const ditutup = !!cari(tgl);
          const dipilih = tgl === pilih;
          const bg = dipilih ? (ditutup ? tema.bara : tema.lumut) : ditutup ? '#f6d5cf' : 'transparent';
          const fg = dipilih ? '#fff' : ditutup ? '#8c2a18' : tema.basalt;
          return (
            <TouchableOpacity key={i} onPress={() => setPilih(tgl)} style={{ width: `${100 / 7}%`, height: 40, alignItems: 'center', justifyContent: 'center' }}>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: bg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: tgl === hariIni && !dipilih ? 1.5 : 0,
                  borderColor: tema.lumut,
                }}
              >
                <Text style={{ color: fg, fontWeight: dipilih || ditutup ? '700' : '400' }}>{d}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', gap: 16, marginTop: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#f6d5cf', marginRight: 6 }} />
          <Text style={{ color: tema.abu, fontSize: 12 }}>Ditutup</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 12, height: 12, borderRadius: 6, borderWidth: 1.5, borderColor: tema.lumut, marginRight: 6 }} />
          <Text style={{ color: tema.abu, fontSize: 12 }}>Hari ini</Text>
        </View>
      </View>

      <View style={{ marginTop: 12, padding: 12, borderRadius: 10, backgroundColor: tutup ? '#fbe4e0' : '#e3efe7' }}>
        <Text style={{ fontWeight: '700', color: tutup ? '#8c2a18' : '#1f4d36', marginBottom: 4 }}>
          {tampil(pilih)}: {tutup ? 'ditutup' : 'tidak tercatat ditutup'}
        </Text>
        {tutup ? (
          <>
            <Text style={{ color: tema.basalt, marginBottom: 2 }}>Alasan: {tutup.alasan}.</Text>
            <Text style={{ color: tema.basalt, marginBottom: 2 }}>
              Periode: {tampil(tutup.mulai)} sampai {tampil(tutup.selesai)}.
            </Text>
            <Text style={{ color: tema.abu, fontSize: 12 }}>Sumber: {tutup.sumber}</Text>
          </>
        ) : (
          <Text style={{ color: tema.basalt }}>
            Belum ada pengumuman penutupan untuk tanggal ini. Tetap konfirmasi ke pemandu atau pengelola sebelum berangkat.
          </Text>
        )}
      </View>
    </View>
  );
}

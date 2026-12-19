import * as Location from 'expo-location';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { push, ref, update } from 'firebase/database';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from '../firebaseConfig';
import { kategoriKejadian, tema, tingkatList, warnaTingkat } from '../data/info';
import { cariPos, daftarPos, koordinatPos } from '../data/pos';

function Pilihan({ opsi, aktif, onPilih, warna }: { opsi: { id: string; label: string }[]; aktif: string; onPilih: (id: string) => void; warna?: (id: string) => string }) {
  return (
    <View style={s.chips}>
      {opsi.map((o) => {
        const on = aktif === o.id;
        const bg = on ? (warna ? warna(o.id) : tema.lumut) : '#e4e8e4';
        return (
          <TouchableOpacity key={o.id} onPress={() => onPilih(o.id)} style={[s.chip, { backgroundColor: bg }]}>
            <Text style={{ color: on ? '#fff' : tema.basalt, fontWeight: on ? '700' : '400' }}>{o.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function FormLaporan() {
  const p = useLocalSearchParams<Record<string, string>>();
  const edit = !!p.id;

  const [jalur, setJalur] = useState(p.jalur || 'Pengubengan');
  const [posId, setPosId] = useState(p.posId ?? '');
  const [kategori, setKategori] = useState(p.kategori || 'Longsor');
  const [tingkat, setTingkat] = useState(p.tingkat || 'Waspada');
  const [status, setStatus] = useState(p.status || 'Aktif');
  const [judul, setJudul] = useState(p.judul ?? '');
  const [deskripsi, setDeskripsi] = useState(p.deskripsi ?? '');
  const [lat, setLat] = useState(p.latitude && p.latitude !== 'NaN' ? String(p.latitude) : '');
  const [lng, setLng] = useState(p.longitude && p.longitude !== 'NaN' ? String(p.longitude) : '');
  const [akurasi, setAkurasi] = useState(p.akurasi ?? '');

  const gantiJalur = (j: string) => {
    setJalur(j);
    setPosId('');
    setLat('');
    setLng('');
    setAkurasi('');
  };

  const pilihPos = (id: string) => {
    setPosId(id);
    const pos = cariPos(id);
    if (pos) {
      const [la, lo] = koordinatPos(pos);
      setLat(la.toFixed(6));
      setLng(lo.toFixed(6));
      setAkurasi('');
    }
  };

  const ambilLokasi = async () => {
    const { status: izin } = await Location.requestForegroundPermissionsAsync();
    if (izin !== 'granted') return Alert.alert('Izin lokasi ditolak', 'Aktifkan izin lokasi di pengaturan HP.');
    try {
      const { coords } = await Location.getCurrentPositionAsync({});
      setLat(coords.latitude.toFixed(6));
      setLng(coords.longitude.toFixed(6));
      setAkurasi(coords.accuracy != null ? String(Math.round(coords.accuracy)) : '');
    } catch (e) {
      Alert.alert('Gagal mengambil lokasi', String(e));
    }
  };

  const simpan = async () => {
    const latitude = Number(lat);
    const longitude = Number(lng);
    if (!judul.trim()) return Alert.alert('Judul belum diisi');
    if (!lat || !lng || isNaN(latitude) || isNaN(longitude)) return Alert.alert('Pilih pos atau ambil lokasi dulu');

    const data = {
      judul: judul.trim(),
      deskripsi: deskripsi.trim(),
      jalur,
      posId,
      pos: cariPos(posId)?.nama ?? 'Lokasi lain',
      kategori,
      tingkat,
      status,
      latitude,
      longitude,
      akurasi,
      tanggal: p.tanggal || new Date().toISOString(),
    };
    try {
      if (edit) await update(ref(db, `laporan/${p.id}`), data);
      else await push(ref(db, 'laporan'), data);
      router.back();
    } catch (e) {
      Alert.alert('Gagal menyimpan', String(e));
    }
  };

  const opsiPos = [
    ...daftarPos.filter((x) => x.jalur === jalur).map((x) => ({ id: x.id, label: x.nama })),
    { id: '', label: 'Lokasi lain (GPS)' },
  ];

  return (
    <ScrollView style={{ backgroundColor: tema.kabut }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Stack.Screen options={{ title: edit ? 'Edit laporan' : 'Tambah laporan' }} />

      <Text style={s.label}>Jalur</Text>
      <Pilihan opsi={[{ id: 'Pengubengan', label: 'Pengubengan' }, { id: 'Pasar Agung', label: 'Pasar Agung' }]} aktif={jalur} onPilih={gantiJalur} />

      <Text style={s.label}>Pos</Text>
      <Pilihan opsi={opsiPos} aktif={posId} onPilih={pilihPos} />

      <Text style={s.label}>Jenis kejadian</Text>
      <Pilihan opsi={kategoriKejadian.map((k) => ({ id: k, label: k }))} aktif={kategori} onPilih={setKategori} />

      <Text style={s.label}>Tingkat</Text>
      <Pilihan opsi={tingkatList.map((t) => ({ id: t, label: t }))} aktif={tingkat} onPilih={setTingkat} warna={(id) => warnaTingkat[id]} />

      <Text style={s.label}>Status</Text>
      <Pilihan opsi={[{ id: 'Aktif', label: 'Aktif' }, { id: 'Selesai', label: 'Selesai' }]} aktif={status} onPilih={setStatus} />

      <Text style={s.label}>Judul</Text>
      <TextInput style={s.input} placeholder="Contoh: Longsor di dekat Pos Kori Agung" placeholderTextColor="#8a9094" value={judul} onChangeText={setJudul} />

      <Text style={s.label}>Keterangan</Text>
      <TextInput style={[s.input, { minHeight: 80, textAlignVertical: 'top' }]} placeholder="Apa yang terjadi dan apa yang perlu dilakukan pendaki" placeholderTextColor="#8a9094" value={deskripsi} onChangeText={setDeskripsi} multiline />

      <Text style={s.label}>Lokasi</Text>
      <Text style={s.koordinat}>{lat && lng ? `${lat}, ${lng}${akurasi ? ` (akurasi ±${akurasi} m)` : ''}` : 'Belum ada lokasi. Pilih pos atau ambil dari GPS.'}</Text>
      <TouchableOpacity style={s.tombolSekunder} onPress={ambilLokasi}>
        <Text style={s.tombolSekunderTeks}>Ambil lokasi saya dari GPS</Text>
      </TouchableOpacity>

      <TouchableOpacity style={s.simpan} onPress={simpan}>
        <Text style={s.simpanTeks}>{edit ? 'Simpan perubahan' : 'Simpan laporan'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  label: { fontWeight: '700', color: tema.basalt, marginTop: 14, marginBottom: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 20 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cfd5cf', borderRadius: 10, padding: 11, color: tema.basalt },
  koordinat: { color: '#3b4247', marginBottom: 8 },
  tombolSekunder: { borderWidth: 1.5, borderColor: tema.lumut, borderRadius: 10, padding: 12, alignItems: 'center' },
  tombolSekunderTeks: { color: tema.lumut, fontWeight: '700' },
  simpan: { backgroundColor: tema.lumut, borderRadius: 12, padding: 15, alignItems: 'center', marginTop: 22 },
  simpanTeks: { color: '#fff', fontWeight: '800', fontSize: 16 },
});

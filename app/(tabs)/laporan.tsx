import { router } from 'expo-router';
import { ref, remove } from 'firebase/database';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { db } from '../../firebaseConfig';
import { tema, tglPendek, warnaTingkat } from '../../data/info';
import { hapusSemuaLaporan, isiDataContoh } from '../../data/seed';
import { useLaporan } from '../../data/useLaporan';

export default function LaporanScreen() {
  const data = useLaporan();

  const hapus = (id: string) =>
    Alert.alert('Hapus laporan?', 'Laporan yang dihapus tidak bisa dikembalikan.', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: () => remove(ref(db, `laporan/${id}`)) },
    ]);

  const isiContoh = async () => {
    try {
      await isiDataContoh();
    } catch (e) {
      Alert.alert('Gagal mengisi data contoh', String(e));
    }
  };

  const hapusSemua = () =>
    Alert.alert('Hapus semua laporan?', 'Semua laporan di database akan dihapus.', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus semua', style: 'destructive', onPress: () => hapusSemuaLaporan() },
    ]);

  return (
    <View style={s.page}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        ListHeaderComponent={
          <TouchableOpacity style={s.tambah} onPress={() => router.push('/form-laporan' as any)}>
            <Text style={s.tambahTeks}>Tambah laporan</Text>
          </TouchableOpacity>
        }
        ListEmptyComponent={<Text style={s.kosong}>Belum ada laporan. Tambah laporan, atau isi data contoh di bawah.</Text>}
        renderItem={({ item }) => {
          const warna = item.status === 'Selesai' ? '#757575' : warnaTingkat[item.tingkat] ?? tema.senja;
          return (
            <View style={[s.kartu, { borderLeftColor: warna }]}>
              <View style={s.baris}>
                <Text style={s.judul}>{item.judul}</Text>
                <Text style={[s.badge, { backgroundColor: warna }]}>{item.status === 'Selesai' ? 'Selesai' : item.tingkat}</Text>
              </View>
              <Text style={s.meta}>
                {item.kategori}, {item.pos || 'lokasi lain'}
                {item.jalur ? `, jalur ${item.jalur}` : ''}
              </Text>
              {item.deskripsi ? <Text style={s.desk}>{item.deskripsi}</Text> : null}
              <Text style={s.tgl}>{tglPendek(item.tanggal)}</Text>
              <View style={s.aksi}>
                <TouchableOpacity onPress={() => router.push({ pathname: '/form-laporan', params: item } as any)}>
                  <Text style={s.edit}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => hapus(item.id)}>
                  <Text style={s.hapus}>Hapus</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListFooterComponent={
          <View style={s.demo}>
            <Text style={s.demoJudul}>Alat demo</Text>
            <Text style={s.demoTeks}>Mengisi atau mengosongkan data tanpa input manual.</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}>
              <TouchableOpacity style={s.demoTombol} onPress={isiContoh}>
                <Text style={s.demoTombolTeks}>Isi 5 data contoh</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.demoTombol, { backgroundColor: '#fff', borderWidth: 1, borderColor: tema.bara }]} onPress={hapusSemua}>
                <Text style={[s.demoTombolTeks, { color: tema.bara }]}>Hapus semua</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: tema.kabut },
  tambah: { backgroundColor: tema.lumut, padding: 13, borderRadius: 12, alignItems: 'center', marginBottom: 14 },
  tambahTeks: { color: '#fff', fontWeight: '700' },
  kosong: { color: tema.abu, textAlign: 'center', marginTop: 24, lineHeight: 20 },
  kartu: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 12, borderLeftWidth: 5 },
  baris: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  judul: { flex: 1, fontSize: 16, fontWeight: '700', color: tema.basalt },
  badge: { color: '#fff', fontSize: 11, fontWeight: '700', paddingVertical: 3, paddingHorizontal: 8, borderRadius: 10, overflow: 'hidden' },
  meta: { color: tema.abu, marginTop: 3 },
  desk: { color: '#3b4247', marginTop: 6, lineHeight: 20 },
  tgl: { color: tema.abu, fontSize: 12, marginTop: 6 },
  aksi: { flexDirection: 'row', gap: 20, marginTop: 10 },
  edit: { color: tema.senja, fontWeight: '700' },
  hapus: { color: tema.bara, fontWeight: '700' },
  demo: { marginTop: 18, padding: 14, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: tema.abu },
  demoJudul: { fontWeight: '700', color: tema.basalt },
  demoTeks: { color: tema.abu, fontSize: 12, marginTop: 2 },
  demoTombol: { backgroundColor: tema.basalt, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10 },
  demoTombolTeks: { color: '#fff', fontWeight: '600' },
});

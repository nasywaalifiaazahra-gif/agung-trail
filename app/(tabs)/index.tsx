import { router } from 'expo-router';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Kalender from '../../components/Kalender';
import { tema } from '../../data/info';

export default function Beranda() {
  return (
    <ScrollView style={s.page} contentContainerStyle={{ paddingBottom: 32 }}>
      <ImageBackground source={require('../../assets/images/agung.jpg')} style={s.hero} resizeMode="cover">
        <View style={s.overlay} />
        <View style={s.heroIsi}>
          <Text style={s.judul}>Agung Trail</Text>
          <Text style={s.sub}>Cek jadwal, kondisi jalur, dan titik evakuasi sebelum mendaki Gunung Agung, Bali.</Text>
          <TouchableOpacity style={s.sos} onPress={() => router.push('/sos' as any)}>
            <Text style={s.sosText}>SOS dan evakuasi</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <View style={s.card}>
        <Text style={s.h2}>Jadwal pendakian</Text>
        <Text style={s.p}>Pendakian ditutup saat ada upacara adat. Pilih tanggal untuk melihat statusnya.</Text>
        <Kalender />
      </View>

      <View style={s.card}>
        <Text style={s.h2}>Tentang Gunung Agung</Text>
        <Text style={s.p}>
          Gunung api aktif di Karangasem dan gunung tertinggi di Bali, sekitar 3.000 meter lebih di atas permukaan laut. Bagi masyarakat Bali, gunung ini suci, jadi aturan adat dan penutupan jalur perlu dihormati.
        </Text>
      </View>

      <View style={[s.card, { borderLeftWidth: 4, borderLeftColor: tema.belerang }]}>
        <Text style={s.h2}>Perhatian</Text>
        <Text style={s.p}>
          Aplikasi ini prototipe untuk belajar. Data jalur hasil jiplakan dan posisi pos berupa perkiraan, jadi jangan dipakai sebagai alat navigasi. Gunakan pemandu lokal.
        </Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: tema.kabut },
  hero: { height: 280, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16,22,26,0.45)' },
  heroIsi: { padding: 20 },
  judul: { color: '#fff', fontSize: 32, fontWeight: '800', marginBottom: 6 },
  sub: { color: '#eef2ee', fontSize: 14, lineHeight: 20, marginBottom: 14 },
  sos: { alignSelf: 'flex-start', backgroundColor: tema.bara, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 22 },
  sosText: { color: '#fff', fontWeight: '700' },
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 14, padding: 16, borderRadius: 14 },
  h2: { fontSize: 17, fontWeight: '700', color: tema.basalt, marginBottom: 6 },
  p: { color: '#3b4247', lineHeight: 21, marginBottom: 10 },
});

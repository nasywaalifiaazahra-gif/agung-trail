import { ScrollView, StyleSheet, Text, View } from 'react-native';

const info = [
  ['Gunung Agung', 'Gunung api aktif di Karangasem, Bali.'],
  ['Sebelum mendaki', 'Cek status jalur dan jadwal upacara. Gunakan pemandu lokal.'],
  ['Perhatian', 'Aplikasi ini bukan alat navigasi.'],
];

export default function Beranda() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ padding: 16 }}>
      {info.map(([judul, isi]) => (
        <View key={judul} style={styles.card}>
          <Text style={styles.title}>{judul}</Text>
          <Text style={styles.text}>{isi}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f4f6f4' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1b5e20', marginBottom: 4 },
  text: { color: '#333' },
});
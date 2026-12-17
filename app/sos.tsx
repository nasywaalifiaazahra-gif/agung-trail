import * as Location from 'expo-location';
import { Stack } from 'expo-router';
import * as SMS from 'expo-sms';
import { useState } from 'react';
import { Alert, Linking, ScrollView, Text, TouchableOpacity } from 'react-native';

const NOMOR_PENGELOLA = '08xxxxxxxxxx'; // nomor Anda atau teman untuk simulasi

const langkah = [
  'Berhenti dan tetap tenang. Jangan terus berjalan tanpa arah.',
  'Hubungi pemandu atau pengelola dan kirim lokasi Anda.',
  'Hemat baterai dan jaga tubuh tetap hangat.',
  'Jangan memotong jalur atau turun lewat jurang dan aliran sungai.',
  'Jika ada peringatan aktivitas vulkanik, ikuti arahan petugas untuk evakuasi.',
];

export default function Sos() {
  const [proses, setProses] = useState(false);

  const kirim = async () => {
    setProses(true);
    try {
      let pesan = 'SOS! Saya butuh bantuan di Gunung Agung. ';
      const { status } = await Location.requestForegroundPermissionsAsync();
      const pos = status === 'granted'
        ? await Location.getCurrentPositionAsync({}).catch(() => Location.getLastKnownPositionAsync())
        : null;
      pesan += pos
        ? `Lokasi: https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`
        : 'Lokasi tidak tersedia.';

      if (await SMS.isAvailableAsync()) await SMS.sendSMSAsync([NOMOR_PENGELOLA], pesan);
      else Alert.alert('SMS tidak tersedia di perangkat ini');
    } catch (e) {
      Alert.alert('Gagal membuat SOS', String(e));
    } finally {
      setProses(false);
    }
  };

  const tombol = (label: string, warna: string, aksi: () => void) => (
    <TouchableOpacity onPress={aksi} disabled={proses}
      style={{ backgroundColor: warna, padding: 18, borderRadius: 12, marginBottom: 12 }}>
      <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 }}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={{ backgroundColor: '#fff' }} contentContainerStyle={{ padding: 16 }}>
      <Stack.Screen options={{ title: 'SOS & Evakuasi' }} />
      {tombol(proses ? 'Mengambil lokasi...' : 'KIRIM SOS VIA SMS', '#c62828', kirim)}
      {tombol('Telepon Basarnas 115', '#ef6c00', () => Linking.openURL('tel:115'))}
      {langkah.map((l, i) => (
        <Text key={l} style={{ color: '#222', marginBottom: 10 }}>{i + 1}. {l}</Text>
      ))}
    </ScrollView>
  );
}
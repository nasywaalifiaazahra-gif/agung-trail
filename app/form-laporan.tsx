import * as Location from 'expo-location';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { push, ref, update } from 'firebase/database';
import { useState } from 'react';
import { Alert, Button, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from '../firebaseConfig';

const input = { borderWidth: 1, borderColor: '#bbb', borderRadius: 8, padding: 10, color: '#111', marginBottom: 12 };

export default function FormLaporan() {
  const p = useLocalSearchParams<Record<string, string>>();
  const [judul, setJudul] = useState(p.judul ?? '');
  const [deskripsi, setDeskripsi] = useState(p.deskripsi ?? '');
  const [jalur, setJalur] = useState(p.jalur ?? 'Pengubengan');
  const [kategori, setKategori] = useState(p.kategori ?? 'Pos');
  const [lat, setLat] = useState(p.latitude ?? '');
  const [lng, setLng] = useState(p.longitude ?? '');
  const [akurasi, setAkurasi] = useState(p.akurasi ?? '');

  const ambilLokasi = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Izin lokasi ditolak');
    const { coords } = await Location.getCurrentPositionAsync({});
    setLat(String(coords.latitude));
    setLng(String(coords.longitude));
    setAkurasi(String(coords.accuracy ?? ''));
  };

  const simpan = async () => {
    const latitude = Number(lat);
    const longitude = Number(lng);
    if (!judul || !lat || !lng || isNaN(latitude) || isNaN(longitude))
      return Alert.alert('Isi judul dan koordinat yang benar');

    const data = { judul, deskripsi, jalur, kategori, latitude, longitude, akurasi, tanggal: new Date().toISOString() };
    try {
      if (p.id) await update(ref(db, `laporan/${p.id}`), data);
      else await push(ref(db, 'laporan'), data);
      router.back();
    } catch (e) {
      Alert.alert('Gagal menyimpan', String(e));
    }
  };

  const pilihan = (opsi: string[], aktif: string, set: (v: string) => void) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
      {opsi.map((o) => (
        <TouchableOpacity key={o} onPress={() => set(o)}
          style={{ padding: 10, borderRadius: 20, backgroundColor: aktif === o ? '#2e7d32' : '#e0e0e0' }}>
          <Text style={{ color: aktif === o ? '#fff' : '#111' }}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: '#fff' }} contentContainerStyle={{ padding: 16 }}>
      <Stack.Screen options={{ title: p.id ? 'Edit Laporan' : 'Tambah Laporan' }} />
      <TextInput style={input} placeholder="Judul" placeholderTextColor="#888" value={judul} onChangeText={setJudul} />
      <TextInput style={input} placeholder="Deskripsi" placeholderTextColor="#888" value={deskripsi} onChangeText={setDeskripsi} multiline />
      {pilihan(['Pengubengan', 'Pasar Agung'], jalur, setJalur)}
      {pilihan(['Pos', 'Sumber air', 'Rawan', 'Lainnya'], kategori, setKategori)}
      <TextInput style={input} placeholder="Latitude" placeholderTextColor="#888" value={lat} onChangeText={setLat} keyboardType="numbers-and-punctuation" />
      <TextInput style={input} placeholder="Longitude" placeholderTextColor="#888" value={lng} onChangeText={setLng} keyboardType="numbers-and-punctuation" />
      <Button title="Ambil lokasi saya" onPress={ambilLokasi} />
      <Button title="Simpan" onPress={simpan} />
    </ScrollView>
  );
}
# Agung Trail

Aplikasi mobile berbasis geospasial untuk persiapan pendakian Gunung Agung, Bali: jadwal penutupan jalur, informasi jalur dan pos, peta, laporan kondisi jalur, serta SOS dan evakuasi.

> Responsi Praktikum Pemrograman Geospasial: Perangkat Bergerak Lanjut 2026, Sarjana Terapan Sistem Informasi Geografis, Sekolah Vokasi UGM.
> Pengembang: **[Nasywa Alifia Azahra (24/544671/SV/25499)]**

## Deskripsi produk

Pendakian Gunung Agung sering ditutup saat ada upacara adat, dan kondisi jalur bisa berubah karena longsor, pohon tumbang, atau cuaca. Informasi ini biasanya tersebar di banyak tempat. Agung Trail mengumpulkannya dalam satu aplikasi:

- **Beranda:** kalender penutupan pendakian. Pilih tanggal untuk melihat apakah ditutup, alasannya, dan sumbernya.
- **Jalur:** profil dua jalur (Pengubengan dan Pasar Agung): basecamp, durasi, tingkat kesulitan, perkiraan biaya, daftar pos, dan laporan aktif di tiap pos.
- **Peta:** peta interaktif dengan tiga basemap (topografi, OpenStreetMap, satelit), garis jalur, pos, puncak, dan marker laporan. Ketuk peta untuk melihat koordinat.
- **Laporan:** pendaki atau pemandu menambah, mengubah, dan menghapus laporan kondisi jalur (CRUD) yang tersimpan di Firebase.
- **SOS dan evakuasi:** membuat SMS berisi koordinat GPS ke pengelola, telepon Basarnas 115, dan langkah darurat.

**Catatan:** aplikasi ini prototipe untuk pembelajaran, bukan alat navigasi. Jalur adalah hasil jiplakan, posisi pos berupa perkiraan, dan laporan contoh berlabel simulasi.

## Komponen pembangun

| Komponen | Kegunaan |
| --- | --- |
| React Native + Expo | Kerangka aplikasi mobile |
| Expo Router (Tabs dan Stack) | Navigasi empat tab dan halaman form serta SOS |
| Komponen UI (`ScrollView`, `FlatList`, `Image`, `TextInput`, `StyleSheet`) | Tampilan halaman |
| Komponen kalender buatan sendiri | Kalender penutupan di Beranda |
| `expo-location` | Mengambil koordinat GPS untuk laporan dan SOS |
| Firebase Realtime Database | Menyimpan laporan (tambah, baca, ubah, hapus) |
| Leaflet di `react-native-webview` | Peta, garis jalur, dan marker |
| `expo-sms` | Membuat pesan SOS |

## Sumber data

| Data | Sumber |
| --- | --- |
| Garis jalur Pengubengan dan Pasar Agung | Dijiplak manual di geojson.io, lalu disederhanakan |
| Basemap | OpenTopoMap (OpenStreetMap dan SRTM), OpenStreetMap, Esri World Imagery |
| Jadwal penutupan 2026 | Pemberitaan Detik Bali, CNN Indonesia, Kompas, Mounture, NusaBali, IDN Times, Tribun Travel |
| Nama pos, durasi, dan biaya | Panduan pendakian dan situs operator (OgoBali, Kompas, Detik, dan lainnya). Berupa perkiraan |
| Laporan kondisi jalur | Data contoh buatan sendiri (simulasi) |

## Tangkapan layar

| Beranda | Jalur | Peta |
| --- | --- | --- |
| ![Beranda](docs/beranda.png) | ![Jalur](docs/jalur.png) | ![Peta](docs/peta.png) |

| Laporan | Form laporan | SOS |
| --- | --- | --- |
| ![Laporan](docs/laporan.png) | ![Form](docs/form.png) | ![SOS](docs/sos.png) |

## Cara menjalankan

```bash
npm install
npx expo start
```

Pindai kode QR dengan aplikasi Expo Go. Buat proyek Firebase (Realtime Database) dan isi konfigurasinya di `firebaseConfig.ts`.

## Struktur proyek

```
app/(tabs)/   Beranda, Jalur, Peta, Laporan
app/          form-laporan, sos
components/   Kalender
data/         jalur, pos, info, useLaporan, seed
assets/       gambar
```

import { onValue, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { db } from '../../firebaseConfig';

// Isi dengan koordinat [lat, lng] dari sumber yang jelas, urut dari titik awal
const jalur: Record<string, number[][]> = {
  Pengubengan: [],
  'Pasar Agung': [],
};

export default function Peta() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => onValue(ref(db, 'laporan'), (snap) => {
    setData(Object.values(snap.val() ?? {}));
  }), []);

  const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>html,body,#map{height:100%;margin:0}</style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map').setView([-8.343, 115.508], 12);
    L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      { attribution: '© OpenStreetMap, SRTM | OpenTopoMap (CC-BY-SA)' }).addTo(map);

    Object.entries(${json(jalur)}).forEach(function (j) {
      if (j[1].length) L.polyline(j[1], { color: j[0] === 'Pengubengan' ? 'red' : 'blue' })
        .bindPopup(j[0]).addTo(map);
    });

    ${json(data)}.forEach(function (d) {
      var isi = document.createElement('div');
      isi.innerText = d.judul + '\\n' + d.kategori + ' - ' + d.jalur + '\\n' + (d.deskripsi || '');
      L.marker([d.latitude, d.longitude]).bindPopup(isi).addTo(map);
    });
  </script>
</body>
</html>`;

  return (
    <View style={{ flex: 1 }}>
      <WebView originWhitelist={['*']} source={{ html, baseUrl: 'https://localhost' }} />
    </View>
  );
}
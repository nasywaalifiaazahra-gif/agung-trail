import { useMemo, useState } from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { jalur } from '../../data/jalur';
import { infoJalur, tema, tglPendek, warnaTingkat } from '../../data/info';
import { cariPos, daftarPos, koordinatPos, puncak } from '../../data/pos';
import { useLaporan } from '../../data/useLaporan';

const warnaJalur: Record<string, string> = { Pengubengan: '#d9482b', 'Pasar Agung': '#2d6fb5' };

// Data jalur disimpan [lng, lat], Leaflet butuh [lat, lng]
const garis = Object.fromEntries(
  Object.entries(jalur).map(([nama, titik]) => [nama, titik.map(([lng, lat]) => [lat, lng])])
);
const posData = daftarPos.map((p) => {
  const [lat, lng] = koordinatPos(p);
  return { id: p.id, nama: p.nama, jalur: p.jalur, lat, lng };
});

// Aman disisipkan ke dalam <script>
const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');

type Kartu = { judul: string; sub?: string; teks: string; foto?: ImageSourcePropType; warna?: string };

export default function Peta() {
  const laporan = useLaporan();
  const [kartu, setKartu] = useState<Kartu | null>(null);
  const [xy, setXy] = useState('');

  const lap = useMemo(
    () =>
      laporan
        .filter((d) => Number.isFinite(d.latitude) && Number.isFinite(d.longitude))
        .map((d) => ({ id: d.id, lat: d.latitude, lng: d.longitude, tingkat: d.tingkat, status: d.status })),
    [laporan]
  );

  const html = useMemo(
    () => `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>html, body, #map { height: 100%; margin: 0; }</style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map').setView([-8.35, 115.49], 12);
    var topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '© OpenStreetMap, SRTM | OpenTopoMap' });
    var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' });
    var sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Tiles © Esri' });
    topo.addTo(map);

    function kirim(o) { window.ReactNativeWebView.postMessage(JSON.stringify(o)); }

    var garis = ${json(garis)};
    var warna = ${json(warnaJalur)};
    var pos = ${json(posData)};
    var puncak = ${json(puncak.koordinat)};
    var lap = ${json(lap)};
    var wt = ${json(warnaTingkat)};
    var overlays = {};
    var semua = [];

    Object.keys(garis).forEach(function (n) {
      var k = garis[n];
      if (!k.length) return;
      var w = warna[n] || '#2e7d32';
      var pl = L.polyline(k, { color: w, weight: 4 }).addTo(map);
      overlays['<span style="color:' + w + '">&#9473;</span> Jalur ' + n] = pl;
      semua = semua.concat(k);
    });

    var gPos = L.layerGroup().addTo(map);
    pos.forEach(function (p) {
      L.circleMarker([p.lat, p.lng], { radius: 8, color: '#fff', weight: 2, fillColor: warna[p.jalur] || '#333', fillOpacity: 1, bubblingMouseEvents: false })
        .on('click', function () { kirim({ t: 'pos', id: p.id }); }).addTo(gPos);
    });
    overlays['Pos jalur'] = gPos;

    var gPuncak = L.layerGroup().addTo(map);
    L.marker(puncak, {
      icon: L.divIcon({ className: '', iconSize: [34, 34], iconAnchor: [17, 17],
        html: '<div style="width:34px;height:34px;border-radius:50%;background:#20262b;color:#fff;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.5);font:16px/30px sans-serif;text-align:center">&#9650;</div>' })
    }).on('click', function () { kirim({ t: 'puncak' }); }).addTo(gPuncak);
    overlays['Puncak'] = gPuncak;

    var gLap = L.layerGroup().addTo(map);
    lap.forEach(function (d) {
      var c = d.status === 'Selesai' ? '#757575' : (wt[d.tingkat] || '#2d5b8a');
      L.marker([d.lat, d.lng], {
        icon: L.divIcon({ className: '', iconSize: [26, 26], iconAnchor: [13, 13],
          html: '<div style="background:' + c + ';color:#fff;width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.5);font:bold 15px/22px sans-serif;text-align:center">!</div>' })
      }).on('click', function () { kirim({ t: 'lap', id: d.id }); }).addTo(gLap);
    });
    overlays['Laporan'] = gLap;

    L.control.layers({ 'Topografi': topo, 'OpenStreetMap': osm, 'Satelit': sat }, overlays, { collapsed: true }).addTo(map);
    if (semua.length) map.fitBounds(semua, { padding: [24, 24] });

    map.on('click', function (e) { kirim({ t: 'xy', lat: e.latlng.lat, lng: e.latlng.lng }); });
  </script>
</body>
</html>`,
    [lap]
  );

  const onMessage = (e: any) => {
    let m: any;
    try {
      m = JSON.parse(e.nativeEvent.data);
    } catch {
      return;
    }
    if (m.t === 'xy') {
      setXy(`${m.lat.toFixed(6)}, ${m.lng.toFixed(6)}`);
      setKartu(null);
    } else if (m.t === 'puncak') {
      setKartu({ judul: puncak.nama, sub: 'Titik tetap, bukan dari laporan', teks: puncak.ket, foto: require('../../assets/images/agung.jpg') });
    } else if (m.t === 'pos') {
      const p = cariPos(m.id);
      if (!p) return;
      const aktif = laporan.filter((l) => l.posId === p.id && l.status === 'Aktif');
      const teks = `${p.ket}\n\nPosisi di peta berupa perkiraan.` + (aktif.length ? `\n\nLaporan aktif:\n${aktif.map((l) => `- ${l.kategori}: ${l.judul}`).join('\n')}` : '\n\nTidak ada laporan aktif.');
      setKartu({ judul: p.nama, sub: `Jalur ${p.jalur}`, teks, foto: infoJalur[p.jalur].foto });
    } else if (m.t === 'lap') {
      const l = laporan.find((x) => x.id === m.id);
      if (!l) return;
      setKartu({
        judul: l.judul || l.kategori,
        sub: `${l.kategori}, ${l.tingkat}, ${l.status}`,
        teks: `${l.deskripsi}\n\nLokasi: ${l.pos || 'lokasi lain'}${l.jalur ? ` (jalur ${l.jalur})` : ''}\nDilaporkan ${tglPendek(l.tanggal)}`,
        warna: l.status === 'Selesai' ? '#757575' : warnaTingkat[l.tingkat],
      });
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <WebView originWhitelist={['*']} source={{ html, baseUrl: 'https://localhost' }} onMessage={onMessage} />

      <View style={s.chip} pointerEvents="none">
        <Text style={s.chipTeks}>{xy ? `Koordinat: ${xy}` : 'Ketuk peta untuk melihat koordinat'}</Text>
      </View>

      {kartu && (
        <View style={s.kartu}>
          {kartu.foto ? <Image source={kartu.foto} style={s.foto} resizeMode="cover" /> : <View style={[s.garis, { backgroundColor: kartu.warna ?? tema.senja }]} />}
          <View style={{ padding: 14 }}>
            <Text style={s.judul}>{kartu.judul}</Text>
            {kartu.sub ? <Text style={s.sub}>{kartu.sub}</Text> : null}
            <Text style={s.teks}>{kartu.teks}</Text>
          </View>
          <TouchableOpacity style={s.tutup} onPress={() => setKartu(null)} hitSlop={10}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Tutup</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  chip: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(32,38,43,0.85)', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, maxWidth: '70%' },
  chipTeks: { color: '#fff', fontSize: 12 },
  kartu: { position: 'absolute', left: 12, right: 12, bottom: 12, backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', maxHeight: '55%' },
  foto: { width: '100%', height: 110 },
  garis: { height: 6 },
  judul: { fontSize: 17, fontWeight: '700', color: tema.basalt },
  sub: { color: tema.abu, marginTop: 2, marginBottom: 6, fontSize: 12 },
  teks: { color: '#3b4247', lineHeight: 20 },
  tutup: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(32,38,43,0.75)', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
});

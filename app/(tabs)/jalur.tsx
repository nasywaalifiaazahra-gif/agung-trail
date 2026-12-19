import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { infoJalur, sumberInfo, tema, tglPendek, warnaTingkat } from '../../data/info';
import { daftarPos, panjangJalurKm } from '../../data/pos';
import { useLaporan } from '../../data/useLaporan';

export default function Jalur() {
  const laporan = useLaporan();
  const aktif = laporan.filter((l) => l.status === 'Aktif');
  const peringatan = aktif.filter((l) => l.tingkat !== 'Info');

  return (
    <ScrollView style={s.page} contentContainerStyle={{ paddingBottom: 32 }}>
      {peringatan.length > 0 && (
        <View style={s.banner}>
          <Text style={s.bannerJudul}>{peringatan.length} peringatan aktif di jalur</Text>
          {peringatan.slice(0, 3).map((l) => (
            <Text key={l.id} style={s.bannerTeks}>
              {l.jalur}, {l.pos || 'lokasi lain'}: {l.judul}
            </Text>
          ))}
        </View>
      )}

      {(Object.keys(infoJalur) as (keyof typeof infoJalur)[]).map((nama) => {
        const j = infoJalur[nama];
        return (
          <View key={nama} style={s.card}>
            <Image source={j.foto} style={s.foto} resizeMode="cover" />
            <View style={{ padding: 16 }}>
              <Text style={s.h2}>{j.judul}</Text>
              <Text style={s.baris}>Basecamp: {j.basecamp}</Text>
              <Text style={s.baris}>Tujuan: {j.tujuan}</Text>
              <Text style={s.baris}>Durasi: {j.durasi}</Text>
              <Text style={s.baris}>Tingkat: {j.tingkat}</Text>
              <Text style={s.baris}>Panjang jejak di peta: ±{panjangJalurKm(nama).toFixed(1)} km (jiplakan)</Text>
              <Text style={[s.baris, { fontWeight: '600' }]}>{j.catatan}</Text>

              <Text style={s.h3}>Perkiraan biaya</Text>
              {j.biaya.map(([k, v]) => (
                <View key={k} style={s.biaya}>
                  <Text style={s.biayaK}>{k}</Text>
                  <Text style={s.biayaV}>{v}</Text>
                </View>
              ))}

              <Text style={s.h3}>Pos dan kondisi terkini</Text>
              {daftarPos
                .filter((p) => p.jalur === nama)
                .map((p) => {
                  const ls = aktif.filter((l) => l.posId === p.id);
                  return (
                    <View key={p.id} style={s.pos}>
                      <View style={s.titik} />
                      <View style={{ flex: 1 }}>
                        <Text style={s.posNama}>{p.nama}</Text>
                        <Text style={s.posKet}>{p.ket}</Text>
                        {ls.length === 0 ? (
                          <Text style={s.aman}>Tidak ada laporan aktif</Text>
                        ) : (
                          ls.map((l) => (
                            <View key={l.id} style={[s.lap, { borderLeftColor: warnaTingkat[l.tingkat] ?? tema.senja }]}>
                              <Text style={s.lapJudul}>
                                {l.kategori}: {l.judul}
                              </Text>
                              <Text style={s.lapTgl}>
                                {l.tingkat}, dilaporkan {tglPendek(l.tanggal)}
                              </Text>
                            </View>
                          ))
                        )}
                      </View>
                    </View>
                  );
                })}
            </View>
          </View>
        );
      })}

      <Text style={s.sumber}>{sumberInfo}</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: tema.kabut },
  banner: { margin: 16, marginBottom: 0, padding: 14, borderRadius: 12, backgroundColor: '#fbe4e0', borderLeftWidth: 4, borderLeftColor: tema.bara },
  bannerJudul: { fontWeight: '700', color: '#8c2a18', marginBottom: 4 },
  bannerTeks: { color: tema.basalt, marginTop: 2 },
  card: { backgroundColor: '#fff', margin: 16, marginBottom: 0, borderRadius: 14, overflow: 'hidden' },
  foto: { width: '100%', height: 160 },
  h2: { fontSize: 18, fontWeight: '700', color: tema.basalt, marginBottom: 8 },
  h3: { fontSize: 15, fontWeight: '700', color: tema.lumut, marginTop: 14, marginBottom: 6 },
  baris: { color: '#3b4247', marginBottom: 3, lineHeight: 20 },
  biaya: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4, gap: 12 },
  biayaK: { color: tema.abu, flex: 1 },
  biayaV: { color: tema.basalt, flex: 1.4, textAlign: 'right' },
  pos: { flexDirection: 'row', marginBottom: 10 },
  titik: { width: 10, height: 10, borderRadius: 5, backgroundColor: tema.lumut, marginTop: 5, marginRight: 10 },
  posNama: { fontWeight: '600', color: tema.basalt },
  posKet: { color: tema.abu, fontSize: 12, marginTop: 1 },
  aman: { color: tema.lumut, fontSize: 12, marginTop: 3 },
  lap: { marginTop: 5, paddingLeft: 8, borderLeftWidth: 3 },
  lapJudul: { color: tema.basalt, fontSize: 13 },
  lapTgl: { color: tema.abu, fontSize: 11 },
  sumber: { color: tema.abu, fontSize: 12, margin: 16, lineHeight: 17 },
});

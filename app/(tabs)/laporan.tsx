import { router } from 'expo-router';
import { onValue, ref, remove } from 'firebase/database';
import { useEffect, useState } from 'react';
import { Alert, Button, FlatList, Text, View } from 'react-native';
import { db } from '../../firebaseConfig';

export default function Laporan() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => onValue(ref(db, 'laporan'), (snap) => {
    setData(Object.entries(snap.val() ?? {}).map(([id, v]: [string, any]) => ({ id, ...v })));
  }), []);

  const hapus = (id: string) =>
    Alert.alert('Hapus laporan?', '', [
      { text: 'Batal' },
      { text: 'Hapus', style: 'destructive', onPress: () => remove(ref(db, `laporan/${id}`)) },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Button title="+ Tambah laporan" onPress={() => router.push('/form-laporan' as any)} />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ddd' }}>
            <Text style={{ fontWeight: 'bold', color: '#111' }}>{item.judul}</Text>
            <Text style={{ color: '#555' }}>{item.jalur} · {item.kategori}</Text>
            <Text style={{ color: '#555' }}>{item.deskripsi}</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Edit" onPress={() => router.push({ pathname: '/form-laporan', params: item } as any)} />
              <Button title="Hapus" color="red" onPress={() => hapus(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}
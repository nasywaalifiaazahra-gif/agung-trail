import { SectionList, Text } from 'react-native';

const data = [
  { title: 'Jalur Pengubengan (Besakih)', data: ['Titik awal', 'Pos (lengkapi)', 'Puncak'] },
  { title: 'Jalur Pasar Agung', data: ['Titik awal', 'Pos (lengkapi)', 'Puncak'] },
];

export default function Jalur() {
  return (
    <SectionList
      style={{ backgroundColor: '#fff' }}
      sections={data}
      keyExtractor={(item, i) => item + i}
      renderSectionHeader={({ section }) => (
        <Text style={{ padding: 12, fontWeight: 'bold', backgroundColor: '#c8e6c9', color: '#1b5e20' }}>
          {section.title}
        </Text>
      )}
      renderItem={({ item }) => <Text style={{ padding: 16, color: '#333' }}>{item}</Text>}
    />
  );
}
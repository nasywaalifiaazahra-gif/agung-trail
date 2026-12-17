import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

const menu = [
  { name: 'index', title: 'Beranda', icon: 'home' },
  { name: 'jalur', title: 'Jalur', icon: 'trail-sign' },
  { name: 'peta', title: 'Peta', icon: 'map' },
  { name: 'laporan', title: 'Laporan', icon: 'list' },
] as const;

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#2e7d32' }}>
      {menu.map((m) => (
        <Tabs.Screen
          key={m.name}
          name={m.name}
          options={{
            title: m.title,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={m.icon} color={color as string} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
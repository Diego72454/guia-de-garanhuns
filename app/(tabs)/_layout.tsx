import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { cores } from '../../constants/cores';
import { useLayout } from '../../hooks/useLayout';

type IconeNome = React.ComponentProps<typeof Ionicons>['name'];

const abas: { nome: string; titulo: string; icone: IconeNome }[] = [
  { nome: 'index', titulo: 'Início', icone: 'home' },
  { nome: 'atracoes', titulo: 'Atrações', icone: 'map' },
  { nome: 'sabores', titulo: 'Sabores', icone: 'restaurant' },
  { nome: 'eventos', titulo: 'Eventos', icone: 'musical-notes' },
  { nome: 'dicas', titulo: 'Dicas', icone: 'information-circle' },
];

export default function TabsLayout() {
  const { largo } = useLayout();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: cores.verde },
        headerTintColor: cores.branco,
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: cores.verde,
        tabBarInactiveTintColor: cores.textoSuave,
        // No PC o menu fica no topo; no celular, embaixo
        tabBarPosition: largo ? 'top' : 'bottom',
        tabBarLabelPosition: largo ? 'beside-icon' : 'below-icon',
      }}
    >
      {abas.map((a) => (
        <Tabs.Screen
          key={a.nome}
          name={a.nome}
          options={{
            title: a.titulo,
            tabBarIcon: ({ color, size }) => <Ionicons name={a.icone} size={size} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
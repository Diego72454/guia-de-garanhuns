import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { cores } from '../constants/cores';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.verde },
          headerTintColor: cores.branco,
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="atracao/[id]" options={{ title: 'Detalhes da atração' }} />
      </Stack>
    </>
  );
}
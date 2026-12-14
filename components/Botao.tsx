import { Pressable, StyleSheet, Text } from 'react-native';
import { cores } from '../constants/cores';

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: 'principal' | 'secundario';
};

export default function Botao({ titulo, onPress, variante = 'principal' }: Props) {
  const principal = variante === 'principal';
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        principal ? styles.principal : styles.secundario,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[styles.texto, !principal && { color: cores.verde }]}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: { paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center' },
  principal: { backgroundColor: cores.verde },
  secundario: { backgroundColor: cores.branco, borderWidth: 1.5, borderColor: cores.verde },
  texto: { color: cores.branco, fontSize: 16, fontWeight: '700' },
});
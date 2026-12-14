import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { cores } from '../constants/cores';
import { Atracao } from '../data/atracoes';

type Props = { atracao: Atracao; onPress: () => void };

export default function CartaoAtracao({ atracao, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.cartao, pressed && { opacity: 0.85 }]}>
      <Image source={atracao.imagem} style={styles.imagem} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.categoria}>{atracao.categoria.toUpperCase()}</Text>
        <Text style={styles.nome}>{atracao.nome}</Text>
        <Text style={styles.resumo}>{atracao.resumo}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: cores.borda,
  },
  imagem: { width: '100%', aspectRatio: 16 / 10 },
  info: { padding: 14 },
  categoria: { fontSize: 11, fontWeight: '700', color: cores.rosa, letterSpacing: 1 },
  nome: { fontSize: 18, fontWeight: '700', color: cores.texto, marginTop: 2 },
  resumo: { fontSize: 14, color: cores.textoSuave, marginTop: 4, lineHeight: 20 },
});
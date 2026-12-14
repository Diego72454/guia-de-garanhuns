import { StyleSheet, Text, View } from 'react-native';
import Grade from '../../components/Grade';
import Pagina from '../../components/Pagina';
import { cores } from '../../constants/cores';
import { sabores } from '../../data/conteudo';

export default function Sabores() {
  return (
    <Pagina>
      <Text style={styles.intro}>
        O clima de serra inspira uma gastronomia cheia de sabores artesanais. Veja o que provar:
      </Text>
      <Grade>
        {sabores.map((s) => (
          <View key={s.id} style={styles.cartao}>
            <Text style={styles.emoji}>{s.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{s.nome}</Text>
              <Text style={styles.texto}>{s.texto}</Text>
            </View>
          </View>
        ))}
      </Grade>
    </Pagina>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: 15, color: cores.texto, lineHeight: 22, marginBottom: 16 },
  cartao: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: 'center',
  },
  emoji: { fontSize: 36 },
  nome: { fontSize: 17, fontWeight: '700', color: cores.texto },
  texto: { fontSize: 14, color: cores.textoSuave, marginTop: 4, lineHeight: 20 },
});
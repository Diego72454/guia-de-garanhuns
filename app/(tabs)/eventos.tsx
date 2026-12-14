import { Linking, StyleSheet, Text, View } from 'react-native';
import Botao from '../../components/Botao';
import Grade from '../../components/Grade';
import Pagina from '../../components/Pagina';
import { cores } from '../../constants/cores';
import { eventos } from '../../data/conteudo';

export default function Eventos() {
  return (
    <Pagina>
      <Grade>
        {eventos.map((e) => (
          <View key={e.id} style={styles.cartao}>
            <Text style={styles.emoji}>{e.emoji}</Text>
            <Text style={styles.nome}>{e.nome}</Text>
            <Text style={styles.quando}>{e.quando}</Text>
            <Text style={styles.texto}>{e.texto}</Text>
          </View>
        ))}
      </Grade>
      <Text style={styles.aviso}>As datas mudam a cada ano. Confira a programação oficial antes de viajar.</Text>
      <View style={{ maxWidth: 480, width: '100%', alignSelf: 'center' }}>
        <Botao
          titulo="Buscar programação na internet"
          onPress={() => Linking.openURL('https://www.google.com/search?q=Festival+de+Inverno+de+Garanhuns+programação')}
        />
      </View>
    </Pagina>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  emoji: { fontSize: 34 },
  nome: { fontSize: 18, fontWeight: '800', color: cores.verdeEscuro, marginTop: 6 },
  quando: { fontSize: 13, fontWeight: '700', color: cores.rosa, marginTop: 2 },
  texto: { fontSize: 14, color: cores.texto, lineHeight: 21, marginTop: 8 },
  aviso: { fontSize: 13, color: cores.textoSuave, marginVertical: 16, textAlign: 'center' },
});
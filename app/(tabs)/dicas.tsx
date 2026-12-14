import { Linking, StyleSheet, Text, View } from 'react-native';
import Grade from '../../components/Grade';
import Pagina from '../../components/Pagina';
import { cores } from '../../constants/cores';
import { atracoes } from '../../data/atracoes';
import { dicas } from '../../data/conteudo';
import { creditos } from '../../data/creditos';

const nomes: Record<string, string> = { capa: 'Capa (Início)' };
atracoes.forEach((a) => (nomes[a.id] = a.nome));

export default function Dicas() {
  const listaCreditos = Object.entries(creditos);

  return (
    <Pagina>
      <Grade>
        {dicas.map((d) => (
          <View key={d.id} style={styles.cartao}>
            <Text style={styles.titulo}>
              {d.emoji}  {d.titulo}
            </Text>
            <Text style={styles.texto}>{d.texto}</Text>
          </View>
        ))}
      </Grade>

      <View style={styles.equipe}>
        <Text style={styles.equipeTitulo}>Sobre o aplicativo</Text>
        <Text style={styles.equipeTexto}>
          Projeto educativo desenvolvido com React Native e Expo Router.
        </Text>
        <Text style={styles.equipeTexto}>Integrantes: Diego Santana e Ana Vitória de Araújo</Text>
      </View>

      {listaCreditos.length > 0 && (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.creditosTitulo}>Créditos das fotos (Wikimedia Commons)</Text>
          {listaCreditos.map(([id, c]) => (
            <Text key={id} style={styles.credito} onPress={() => Linking.openURL(c.url)}>
              {nomes[id] ?? id}: {c.autor} · {c.licenca}
            </Text>
          ))}
        </View>
      )}
    </Pagina>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  titulo: { fontSize: 17, fontWeight: '700', color: cores.verdeEscuro },
  texto: { fontSize: 14, color: cores.texto, lineHeight: 21, marginTop: 6 },
  equipe: { backgroundColor: cores.verdeEscuro, borderRadius: 16, padding: 18, marginTop: 20 },
  equipeTitulo: { color: cores.branco, fontSize: 16, fontWeight: '800', marginBottom: 6 },
  equipeTexto: { color: cores.branco, fontSize: 14, lineHeight: 21 },
  creditosTitulo: { fontSize: 15, fontWeight: '700', color: cores.texto, marginBottom: 6 },
  credito: { fontSize: 12, color: cores.textoSuave, lineHeight: 18, marginBottom: 2 },
});
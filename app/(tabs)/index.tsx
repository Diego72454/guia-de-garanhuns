import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import Botao from '../../components/Botao';
import CartaoAtracao from '../../components/CartaoAtracao';
import Pagina from '../../components/Pagina';
import { cores } from '../../constants/cores';
import { atracoes } from '../../data/atracoes';
import { useLayout } from '../../hooks/useLayout';

const fatos = [
  { valor: '842 m', rotulo: 'de altitude' },
  { valor: '7', rotulo: 'colinas' },
  { valor: 'FIG', rotulo: 'Festival de Inverno' },
];

export default function Inicio() {
  const router = useRouter();
  const { largo } = useLayout();
  const destaque = atracoes[0];

  const capa = (
    <Image
      source={require('../../assets/images/atracoes/capa.jpg')}
      style={{ width: '100%', height: largo ? 340 : 220 }}
      resizeMode="cover"
    />
  );

  return (
    <Pagina topo={capa}>
      <View style={[styles.linha, largo && { flexDirection: 'row', alignItems: 'flex-start' }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.titulo}>Bem-vindo a Garanhuns!</Text>
          <Text style={styles.subtitulo}>A Suíça Pernambucana · Cidade das Flores</Text>
          <Text style={styles.paragrafo}>
            Localizada no Agreste de Pernambuco, Garanhuns é famosa pelo clima ameno, pelas flores,
            pelos parques e por um dos maiores festivais culturais do país. Este guia reúne as
            principais atrações, sabores, eventos e dicas para a sua visita.
          </Text>

          <View style={styles.fatos}>
            {fatos.map((f) => (
              <View key={f.rotulo} style={styles.fato}>
                <Text style={styles.fatoValor}>{f.valor}</Text>
                <Text style={styles.fatoRotulo}>{f.rotulo}</Text>
              </View>
            ))}
          </View>

          <View style={{ gap: 12, maxWidth: 480 }}>
            <Botao titulo="Explorar atrações" onPress={() => router.push('/atracoes')} />
            <Botao titulo="Ver eventos" variante="secundario" onPress={() => router.push('/eventos')} />
          </View>
        </View>

        <View style={largo ? { width: 400 } : { marginTop: 24 }}>
          <Text style={styles.secao}>Atração em destaque</Text>
          <CartaoAtracao
            atracao={destaque}
            onPress={() => router.push({ pathname: '/atracao/[id]', params: { id: destaque.id } })}
          />
        </View>
      </View>
    </Pagina>
  );
}

const styles = StyleSheet.create({
  linha: { gap: 28, paddingTop: 8 },
  titulo: { fontSize: 28, fontWeight: '800', color: cores.verdeEscuro },
  subtitulo: { fontSize: 15, color: cores.rosa, fontWeight: '600', marginTop: 4 },
  paragrafo: { fontSize: 15, color: cores.texto, lineHeight: 24, marginTop: 12 },
  fatos: { flexDirection: 'row', gap: 10, marginVertical: 20 },
  fato: {
    flex: 1,
    backgroundColor: cores.branco,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: cores.borda,
  },
  fatoValor: { fontSize: 20, fontWeight: '800', color: cores.verde },
  fatoRotulo: { fontSize: 12, color: cores.textoSuave, marginTop: 2, textAlign: 'center' },
  secao: { fontSize: 18, fontWeight: '700', color: cores.texto, marginBottom: 10 },
});
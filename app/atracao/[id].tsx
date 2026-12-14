import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Linking, Share, StyleSheet, Text, View } from 'react-native';
import Botao from '../../components/Botao';
import Pagina from '../../components/Pagina';
import { cores } from '../../constants/cores';
import { atracoes } from '../../data/atracoes';
import { creditos } from '../../data/creditos';
import { useLayout } from '../../hooks/useLayout';

export default function DetalheAtracao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { largo } = useLayout();
  const atracao = atracoes.find((a) => a.id === id);

  if (!atracao) {
    return (
      <Pagina>
        <Text style={styles.titulo}>Atração não encontrada</Text>
        <View style={{ marginTop: 16, maxWidth: 320 }}>
          <Botao titulo="Voltar" onPress={() => router.back()} />
        </View>
      </Pagina>
    );
  }

  const credito = creditos[atracao.id];

  const abrirMapa = () =>
    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(atracao.nome + ' Garanhuns PE')}`
    );

  const compartilhar = async () => {
    const mensagem = `Conheça ${atracao.nome}, em Garanhuns-PE! ${atracao.resumo}`;
    try {
      await Share.share({ message: mensagem });
    } catch {
      // Em alguns navegadores o compartilhamento não existe; não faz nada.
    }
  };

  return (
    <Pagina>
      <View style={[styles.linha, largo && { flexDirection: 'row', alignItems: 'flex-start' }]}>
        <View style={largo ? { width: '46%' } : undefined}>
          <Image source={atracao.imagem} style={styles.imagem} resizeMode="cover" />
          {credito && (
            <Text style={styles.credito} onPress={() => Linking.openURL(credito.url)}>
              Foto: {credito.autor} · {credito.licenca} (Wikimedia Commons)
            </Text>
          )}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.categoria}>{atracao.categoria.toUpperCase()}</Text>
          <Text style={styles.titulo}>{atracao.nome}</Text>
          <Text style={styles.texto}>{atracao.descricao}</Text>

          <Text style={styles.secao}>Curiosidades</Text>
          {atracao.curiosidades.map((c) => (
            <Text key={c} style={styles.item}>
              • {c}
            </Text>
          ))}

          <View style={styles.dica}>
            <Text style={styles.dicaTitulo}>💡 Dica</Text>
            <Text style={styles.dicaTexto}>{atracao.dica}</Text>
          </View>

          <View style={{ gap: 12, marginTop: 20, maxWidth: 480 }}>
            <Botao titulo="Ver no mapa" onPress={abrirMapa} />
            <Botao titulo="Compartilhar" variante="secundario" onPress={compartilhar} />
            <Botao titulo="Voltar para a lista" variante="secundario" onPress={() => router.back()} />
          </View>
        </View>
      </View>
    </Pagina>
  );
}

const styles = StyleSheet.create({
  linha: { gap: 24 },
  imagem: { width: '100%', aspectRatio: 16 / 10, borderRadius: 16 },
  credito: { fontSize: 11, color: cores.textoSuave, marginTop: 6 },
  categoria: { fontSize: 12, fontWeight: '700', color: cores.rosa, letterSpacing: 1 },
  titulo: { fontSize: 26, fontWeight: '800', color: cores.verdeEscuro, marginTop: 2 },
  texto: { fontSize: 15, color: cores.texto, lineHeight: 24, marginTop: 12 },
  secao: { fontSize: 17, fontWeight: '700', color: cores.texto, marginTop: 20, marginBottom: 6 },
  item: { fontSize: 14, color: cores.texto, lineHeight: 22, marginBottom: 4 },
  dica: { backgroundColor: '#FFF3F6', borderRadius: 14, padding: 14, marginTop: 16 },
  dicaTitulo: { fontWeight: '800', color: cores.rosa, marginBottom: 4 },
  dicaTexto: { fontSize: 14, color: cores.texto, lineHeight: 21 },
});
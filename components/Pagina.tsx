import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { cores } from '../constants/cores';

type Props = { children: ReactNode; topo?: ReactNode; style?: ViewStyle };

// Rolagem + conteúdo centralizado com largura máxima (bom no celular e no PC)
export default function Pagina({ children, topo, style }: Props) {
  return (
    <ScrollView style={styles.tela} contentContainerStyle={{ paddingBottom: 40 }}>
      {topo}
      <View style={[styles.miolo, style]}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.creme },
  miolo: { width: '100%', maxWidth: 1100, alignSelf: 'center', padding: 16 },
});
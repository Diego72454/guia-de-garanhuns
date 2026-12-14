import { Children, ReactNode, useState } from 'react';
import { LayoutChangeEvent, View } from 'react-native';

type Props = { children: ReactNode; gap?: number };

// Grade responsiva: 1 coluna no celular, 2 em telas médias, 3 em telas grandes
export default function Grade({ children, gap = 16 }: Props) {
  const [largura, setLargura] = useState(0);
  const colunas = largura >= 1000 ? 3 : largura >= 640 ? 2 : 1;
  const itemLargura = Math.floor((largura - gap * (colunas - 1)) / colunas);

  return (
    <View
      onLayout={(e: LayoutChangeEvent) => setLargura(Math.floor(e.nativeEvent.layout.width))}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}
    >
      {largura > 0 &&
        Children.map(children, (filho) => <View style={{ width: itemLargura }}>{filho}</View>)}
    </View>
  );
}
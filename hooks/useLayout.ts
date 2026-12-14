import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';

// "largo" = tela de PC/tablet em paisagem.
// Só passa a valer depois que o app montou no navegador, para a primeira
// renderização ser igual à do servidor (evita o erro de hydration).
export function useLayout() {
  const { width } = useWindowDimensions();
  const [montado, setMontado] = useState(false);

  useEffect(() => {
    setMontado(true);
  }, []);

  return { width, largo: montado && width >= 900 };
}
import { useRouter } from 'expo-router';
import CartaoAtracao from '../../components/CartaoAtracao';
import Grade from '../../components/Grade';
import Pagina from '../../components/Pagina';
import { atracoes } from '../../data/atracoes';

export default function Atracoes() {
  const router = useRouter();
  return (
    <Pagina>
      <Grade>
        {atracoes.map((a) => (
          <CartaoAtracao
            key={a.id}
            atracao={a}
            onPress={() => router.push({ pathname: '/atracao/[id]', params: { id: a.id } })}
          />
        ))}
      </Grade>
    </Pagina>
  );
}
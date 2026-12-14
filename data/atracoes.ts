import { ImageSourcePropType } from 'react-native';

export type Atracao = {
  id: string;
  nome: string;
  categoria: string;
  resumo: string;
  descricao: string;
  curiosidades: string[];
  dica: string;
  imagem: ImageSourcePropType;
};

// Para usar fotos reais: troque os arquivos em assets/images/atracoes
// mantendo o mesmo nome (ou altere o require abaixo).
export const atracoes: Atracao[] = [
  {
    id: 'relogio-das-flores',
    nome: 'Relógio das Flores',
    categoria: 'Praça',
    resumo: 'O cartão-postal da cidade, com números feitos de plantas vivas.',
    descricao:
      'Localizado na Praça Tavares Correia, no centro, o Relógio das Flores é o símbolo mais conhecido de Garanhuns. O mostrador tem cerca de 4 metros de diâmetro e os números são formados por plantas e flores, trocadas periodicamente. É considerado o único relógio de flores do Norte e Nordeste.',
    curiosidades: [
      'O mecanismo funciona a cristal de quartzo.',
      'Ajuda a explicar o apelido "Cidade das Flores".',
      'No fim do ano costuma fazer parte da decoração do Encantos do Natal.',
    ],
    dica: 'Ponto obrigatório para fotos. Fica no centro, perto de outras atrações, e a visita é gratuita.',
    imagem: require('../assets/images/atracoes/relogio-das-flores.jpg'),
  },
  {
    id: 'parque-ruber',
    nome: 'Parque Ruber van der Linden',
    categoria: 'Natureza',
    resumo: 'O Pau Pombo: uma área de Mata Atlântica no coração da cidade.',
    descricao:
      'Conhecido como Pau Pombo, é uma área verde preservada no centro de Garanhuns, com trilhas curtas, árvores antigas, fontes de água e espaços de contemplação. É uma ótima pedida para caminhadas e para conhecer a vegetação nativa de altitude.',
    curiosidades: [
      'Reúne trilhas, lago e áreas de convivência.',
      'Pode receber apresentações culturais.',
      'É uma das áreas verdes mais importantes do centro urbano.',
    ],
    dica: 'Vá de manhã, quando o clima está mais fresco, e use calçado confortável.',
    imagem: require('../assets/images/atracoes/parque-ruber.jpg'),
  },
  {
    id: 'parque-euclides',
    nome: 'Parque Euclides Dourado',
    categoria: 'Natureza',
    resumo: 'O Bosque dos Eucaliptos, com pista de caminhada e áreas de lazer.',
    descricao:
      'Também chamado de Bosque dos Eucaliptos, o parque tem pista arborizada para caminhada e ciclismo, áreas esportivas e espaços de lazer. É frequentado por moradores e visitantes ao longo do dia.',
    curiosidades: [
      'Abriga zoológico, biblioteca e áreas esportivas.',
      'Mostra como a arborização combina com o clima de altitude da cidade.',
    ],
    dica: 'Confira os horários de funcionamento antes de ir.',
    imagem: require('../assets/images/atracoes/parque-euclides.jpg'),
  },
  {
    id: 'mosteiro-sao-bento',
    nome: 'Mosteiro de São Bento',
    categoria: 'Cultura e fé',
    resumo: 'Arquitetura de tijolo aparente, silêncio e canto gregoriano.',
    descricao:
      'Fundado em 1940, o mosteiro lembra os mosteiros beneditinos europeus. Os monges produzem doces, licores e bolachas artesanais, e o espaço também funciona como hospedaria para quem busca tranquilidade.',
    curiosidades: [
      'Realiza missas com canto gregoriano.',
      'Os licores artesanais incluem sabores como jenipapo, chocolate e ameixa.',
    ],
    dica: 'É um local de oração: vá com roupas discretas e fale baixo.',
    imagem: require('../assets/images/atracoes/mosteiro-sao-bento.jpg'),
  },
  {
    id: 'santuario-mae-rainha',
    nome: 'Santuário Mãe Rainha',
    categoria: 'Cultura e fé',
    resumo: 'Espaço religioso com vista panorâmica do alto da colina.',
    descricao:
      'O Santuário Mãe Rainha é um dos pontos religiosos mais visitados de Garanhuns. Do alto da colina, é possível apreciar uma bela vista da cidade, que é conhecida por ser construída sobre sete colinas.',
    curiosidades: [
      'Costuma entrar nos roteiros de city tour da cidade.',
      'Combina turismo religioso e paisagem.',
    ],
    dica: 'Leve um agasalho, pois o clima de altitude pode ser fresco.',
    imagem: require('../assets/images/atracoes/santuario-mae-rainha.jpg'),
  },
  {
    id: 'mirante-magano',
    nome: 'Mirante do Cristo do Magano',
    categoria: 'Mirante',
    resumo: 'Paisagem ampla do Agreste, ótima para fotos.',
    descricao:
      'O Mirante do Cristo do Magano (também chamado de Alto do Magano) oferece uma vista ampla das colinas e do Agreste pernambucano, sendo uma das paradas favoritas de quem gosta de paisagem.',
    curiosidades: [
      'Faz parte dos roteiros turísticos tradicionais da cidade.',
      'É um bom lugar para ver o pôr do sol.',
    ],
    dica: 'Combine com outros pontos do roteiro no mesmo dia.',
    imagem: require('../assets/images/atracoes/mirante-magano.jpg'),
  },
  {
    id: 'castelo-joao-capao',
    nome: 'Castelo de João Capão',
    categoria: 'Curiosidade',
    resumo: 'Uma construção inusitada feita à mão por um morador local.',
    descricao:
      'Um dos pontos mais curiosos de Garanhuns: o castelo foi erguido manualmente por um morador da cidade e hoje recebe visitantes que querem conhecer essa história diferente.',
    curiosidades: [
      'Mostra a criatividade e a cultura popular local.',
      'É um ponto diferente dos roteiros tradicionais.',
    ],
    dica: 'Pergunte sobre a história do local durante a visita.',
    imagem: require('../assets/images/atracoes/castelo-joao-capao.jpg'),
  },
  {
    id: 'vinicola-vale-das-colinas',
    nome: 'Vinícola Vale das Colinas',
    categoria: 'Gastronomia',
    resumo: 'Tour com degustação de vinhos produzidos em altitude.',
    descricao:
      'A cerca de 10 km do centro, a vinícola oferece tour com degustação e mostra a produção de vinhos em clima de altitude, algo que combina com a fama de "Suíça Pernambucana".',
    curiosidades: [
      'Está a aproximadamente 10 km do centro da cidade.',
      'Costuma aparecer em roteiros que reúnem sabores locais.',
    ],
    dica: 'Verifique horários e se é necessário agendar a visita.',
    imagem: require('../assets/images/atracoes/vinicola-vale-das-colinas.jpg'),
  },
];
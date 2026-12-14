# Guia Turístico de Garanhuns

Aplicativo mobile educativo desenvolvido com **React Native** e **Expo Router**, que apresenta informações sobre os pontos turísticos, a gastronomia, os eventos e as dicas de visita de Garanhuns, a "Suíça Pernambucana", no Agreste de Pernambuco.

| | |
|---|---|
| **Integrantes** | Diego Santana e Ana Vitória de Araújo |

---

## 1. Objetivo

Criar um aplicativo mobile com informações educativas sobre um tema à escolha, com no mínimo 5 telas organizadas de forma intuitiva, contendo textos, imagens, botões e navegação entre as telas. O tema escolhido foi o **turismo em Garanhuns-PE**.

## 2. Requisitos atendidos

| Requisito | Como foi atendido |
|---|---|
| Mínimo de 5 telas | **6 telas**: 5 abas principais + 1 tela de detalhe |
| Textos | Descrições, curiosidades, dicas, sabores, eventos e informações de viagem |
| Imagens | Foto de capa e uma foto para cada uma das 8 atrações |
| Botões | Botões de navegação, "Ver no mapa", "Compartilhar", "Voltar" e link para a programação dos eventos |
| Navegação entre telas | Menu de abas, navegação da lista para o detalhe e botão de voltar |
| Organização intuitiva | Menu fixo com ícones e rótulos, conteúdo dividido por assunto |
| React Native + Expo Router | Rotas baseadas em arquivos (`app/`), com layout de abas e rota dinâmica |

## 3. Telas

| # | Tela | Arquivo | Conteúdo |
|---|---|---|---|
| 1 | **Início** | `app/(tabs)/index.tsx` | Boas-vindas, dados rápidos (842 m de altitude, 7 colinas, Festival de Inverno), atração em destaque e botões de acesso |
| 2 | **Atrações** | `app/(tabs)/atracoes.tsx` | Grade com 8 pontos turísticos |
| 3 | **Detalhe da atração** | `app/atracao/[id].tsx` | Foto, descrição, curiosidades, dica, botões de mapa e compartilhar |
| 4 | **Sabores** | `app/(tabs)/sabores.tsx` | Gastronomia e produtos típicos |
| 5 | **Eventos** | `app/(tabs)/eventos.tsx` | Festival de Inverno de Garanhuns e Encantos do Natal |
| 6 | **Dicas** | `app/(tabs)/dicas.tsx` | Clima, como chegar, o que levar, melhor época, sobre o app e créditos das fotos |

**Atrações incluídas:** Relógio das Flores, Parque Ruber van der Linden (Pau Pombo), Parque Euclides Dourado, Mosteiro de São Bento, Santuário Mãe Rainha, Mirante do Cristo do Magano, Castelo de João Capão e Vinícola Vale das Colinas.

## 4. Navegação

A navegação usa o **Expo Router**, em que cada arquivo da pasta `app/` vira uma rota:

```
Stack (app/_layout.tsx)
├── (tabs)  →  abas: Início · Atrações · Sabores · Eventos · Dicas
└── atracao/[id]  →  detalhe (rota dinâmica, recebe o id da atração)
```

Fluxo principal: **Início** ou **Atrações** → toque em um cartão → **Detalhe** → botão "Voltar".

## 5. Responsividade

O aplicativo se adapta ao tamanho da tela e também pode ser aberto no navegador, no computador:

- **Celular:** 1 coluna e menu de abas na parte de baixo.
- **Tela larga (900 px ou mais):** menu no topo, conteúdo centralizado com largura máxima de 1100 px, grade de 2 a 3 colunas e páginas de Início e Detalhe em duas colunas.

## 6. Tecnologias

- React Native
- Expo e Expo Router (navegação por arquivos)
- TypeScript
- `@expo/vector-icons` (ícones do menu)
- React Native Web (execução no navegador)
- Node.js, para o script de download das fotos

## 7. Como executar

**Pré-requisitos:** Node.js 18 ou superior e, para testar no celular, o app **Expo Go**.

```bash
npm install
npx expo start
```

- **Celular:** escaneie o QR code com o Expo Go (celular e computador na mesma rede Wi-Fi).
- **Emulador Android:** pressione `a` no terminal.
- **Navegador (PC):** pressione `w` no terminal ou rode `npx expo start --web`. Se for a primeira vez, instale antes:

  ```bash
  npx expo install react-native-web react-dom @expo/metro-runtime
  ```

Se o app apresentar comportamento estranho após mudanças, limpe o cache com `npx expo start -c`.

## 8. Fotos e créditos

As fotos das atrações vêm do **Wikimedia Commons** e têm licença livre (Creative Commons ou domínio público). Elas foram baixadas com o script `scripts/baixar-fotos.mjs`, que também registra o autor, a licença e o link de cada foto em `data/creditos.json`. Esses créditos aparecem no próprio aplicativo, na tela de detalhe e na aba **Dicas**.

Caso alguma atração não tenha foto livre disponível, o aplicativo usa uma imagem de reserva com o nome do local.

Para baixar ou atualizar as fotos:

```bash
node scripts/baixar-fotos.mjs
```

## 9. Estrutura de pastas

```
guia-garanhuns/
├── app/                      rotas (Expo Router)
│   ├── _layout.tsx           layout raiz (Stack)
│   ├── (tabs)/               abas principais
│   │   ├── _layout.tsx       menu de abas
│   │   ├── index.tsx         Início
│   │   ├── atracoes.tsx      Atrações
│   │   ├── sabores.tsx       Sabores
│   │   ├── eventos.tsx       Eventos
│   │   └── dicas.tsx         Dicas
│   └── atracao/
│       └── [id].tsx          Detalhe da atração
├── components/               componentes reutilizáveis
│   ├── Botao.tsx
│   ├── CartaoAtracao.tsx
│   ├── Grade.tsx             grade responsiva
│   └── Pagina.tsx            rolagem e centralização
├── hooks/
│   └── useLayout.ts          detecta tela larga
├── constants/
│   └── cores.ts              paleta de cores
├── data/                     conteúdo do guia
│   ├── atracoes.ts
│   ├── conteudo.ts           sabores, eventos e dicas
│   ├── creditos.ts
│   └── creditos.json         autor e licença das fotos
├── scripts/
│   └── baixar-fotos.mjs      download das fotos do Wikimedia Commons
├── assets/images/atracoes/   fotos das atrações
└── README.md
```

## 10. Fontes do conteúdo

Os textos foram elaborados a partir de pesquisa em reportagens e páginas de turismo, consultadas em dezembro de 2026, entre elas Estado de Minas, Correio Braziliense, UAI, A Tarde e Wikipédia, além de informações atribuídas à Prefeitura de Garanhuns nessas reportagens. As fotos têm os créditos indicados na seção 8.

## 11. Observações

- Horários de funcionamento e datas de eventos mudam com frequência. O aplicativo não os informa de propósito e orienta o visitante a confirmar nos canais oficiais antes de viajar.
- O botão "Ver no mapa" abre uma busca no Google Maps com o nome da atração e exige conexão com a internet.
- O botão "Compartilhar" depende do suporte do aparelho ou do navegador.

## 12. Autores

- Diego Santana
- Ana Vitória de Araújo# guia-de-garanhuns

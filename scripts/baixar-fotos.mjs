// Baixa fotos de Garanhuns do Wikimedia Commons (licença livre) para assets/images/atracoes
// e salva autor/licença em data/creditos.json (usado na tela de Dicas e no detalhe).
//
// Uso (na raiz do projeto, Node 18+):  node scripts/baixar-fotos.mjs
//
// Se alguma foto não ficar boa, abra a página dela no Commons, copie o título do arquivo
// (ex.: "File:Nome da foto.jpg") e coloque em `fixos` abaixo. Depois rode o script de novo.
import fs from 'node:fs/promises';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'GuiaGaranhunsTrabalhoEscolar/1.0 (trabalho escolar de React Native)';
const DESTINO = 'assets/images/atracoes';
const ARQ_CREDITOS = 'data/creditos.json';

const alvos = {
  capa: 'Garanhuns Pernambuco',
  'relogio-das-flores': 'Relógio das Flores Garanhuns',
  'parque-ruber': 'Parque Ruber van der Linden Garanhuns',
  'parque-euclides': 'Parque Euclides Dourado Garanhuns',
  'mosteiro-sao-bento': 'Mosteiro São Bento Garanhuns',
  'santuario-mae-rainha': 'Santuário Mãe Rainha Garanhuns',
  'mirante-magano': 'Cristo do Magano Garanhuns',
  'castelo-joao-capao': 'Castelo João Capão Garanhuns',
  'vinicola-vale-das-colinas': 'Vale das Colinas Garanhuns vinícola',
};

// Para escolher uma foto específica: 'relogio-das-flores': 'File:Exemplo.jpg'
const fixos = {};

const PROIBIDAS = /(map|mapa|bras[aã]o|bandeira|flag|logo|coat|escudo|locator)/i;
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const limpa = (s = '') =>
  s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").trim();

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', origin: '*', ...params })}`;
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`API respondeu ${r.status}`);
  return r.json();
}

const PROPS = { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '960' };

function aceita(p) {
  const ii = p.imageinfo?.[0];
  if (!ii || ii.mime !== 'image/jpeg' || ii.width < 800) return false;
  if (PROIBIDAS.test(p.title)) return false;
  const lic = limpa(ii.extmetadata?.LicenseShortName?.value);
  return /^(cc|public domain|pd)/i.test(lic);
}

async function escolher(nome, consulta) {
  let paginas;
  if (fixos[nome]) {
    const j = await api({ action: 'query', titles: fixos[nome], ...PROPS });
    paginas = Object.values(j.query?.pages ?? {});
  } else {
    const j = await api({
      action: 'query', generator: 'search', gsrsearch: consulta,
      gsrnamespace: '6', gsrlimit: '20', ...PROPS,
    });
    paginas = Object.values(j.query?.pages ?? {}).sort((a, b) => a.index - b.index);
  }
  return fixos[nome] ? paginas[0] : paginas.find(aceita);
}

let creditos = {};
try { creditos = JSON.parse(await fs.readFile(ARQ_CREDITOS, 'utf8')); } catch {}

for (const [nome, consulta] of Object.entries(alvos)) {
  try {
    const p = await escolher(nome, consulta);
    if (!p) { console.log(`✗ ${nome}: nenhuma foto livre encontrada (mantendo a provisória)`); continue; }
    const ii = p.imageinfo[0];
    const img = await fetch(ii.thumburl ?? ii.url, { headers: { 'User-Agent': UA } });
    if (!img.ok) throw new Error(`download falhou (${img.status})`);
    await fs.writeFile(`${DESTINO}/${nome}.jpg`, Buffer.from(await img.arrayBuffer()));
    const meta = ii.extmetadata ?? {};
    creditos[nome] = {
      autor: limpa(meta.Artist?.value) || 'Autor desconhecido',
      licenca: limpa(meta.LicenseShortName?.value),
      url: ii.descriptionurl,
    };
    console.log(`✓ ${nome}  ←  ${p.title}`);
  } catch (e) {
    console.log(`✗ ${nome}: ${e.message}`);
  }
  await pausa(600);
}

await fs.writeFile(ARQ_CREDITOS, JSON.stringify(creditos, null, 2));
console.log('\nPronto! Confira as fotos em assets/images/atracoes e créditos em data/creditos.json.');
console.log('Se alguma não combinar com o lugar, use `fixos` no script e rode de novo.');
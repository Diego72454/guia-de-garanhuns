// Acrescenta a meta tag de verificação do Google no index.html gerado pelo Expo.
import { readFileSync, writeFileSync } from 'node:fs';

const arquivo = 'dist/index.html';
const tag = '<meta name="google-site-verification" content="cqzpDlOZmqnYDvnskaWR_MIOiC11sHar9e7Lx5jmepM" />';

let html = readFileSync(arquivo, 'utf8');

if (html.includes('google-site-verification')) {
  console.log('A meta tag do Google já está no index.html');
} else {
  html = html.replace(/<head[^>]*>/, (abertura) => abertura + tag);
  writeFileSync(arquivo, html);
  console.log('Meta tag de verificação do Google adicionada ao dist/index.html');
}

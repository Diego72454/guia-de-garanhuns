import raw from './creditos.json';

export type Credito = { autor: string; licenca: string; url: string };

// Preenchido automaticamente por: node scripts/baixar-fotos.mjs
export const creditos = raw as unknown as Record<string, Credito>;
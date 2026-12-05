// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/data/site.ts';
import { PENDENCIAS } from './src/data/pendencias.ts';

// Trava de publicação: `npm run build:publicar` (e `npm run deploy`) falham
// enquanto houver qualquer pendência aberta em src/data/pendencias.ts.
// Assim nenhum preço não confirmado ou depoimento sem autorização vai ao ar.
if (process.env.PUBLICAR === 'true' && PENDENCIAS.length > 0) {
  const lista = PENDENCIAS.map((p) => `  - [${p.id}] ${p.titulo}`).join('\n');
  throw new Error(
    `\n\nPublicação bloqueada: ${PENDENCIAS.length} pendência(s) aberta(s):\n${lista}\n\n` +
      'Resolva com a Mica e remova de src/data/pendencias.ts.\n',
  );
}

export default defineConfig({
  site: SITE.url,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/pendencias'),
    }),
  ],
});

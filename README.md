# Fearless English by Mica — site

Site institucional da Teacher Mica, feito em [Astro](https://astro.build) e
publicado como site 100% estático na Cloudflare.

Antes de mexer, leia o [`CLAUDE.md`](CLAUDE.md) (escopo, identidade visual) e
os documentos em [`docs/`](docs/).

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Abre em `http://localhost:4321`.

## Onde fica cada coisa

| O que | Onde |
|---|---|
| Links, WhatsApp, domínio | `src/data/site.ts` |
| Preços, depoimentos, listas de texto | `src/data/conteudo.ts` |
| O que falta confirmar com a Mica | `src/data/pendencias.ts` |
| Páginas (`/`, `/sobre`, `/aulas`, `/planos`, `/contato`) | `src/pages/` |
| Cabeçalho, rodapé, logo, depoimentos | `src/components/` |
| Cores, fontes, estilos gerais | `src/styles/global.css` |
| Fotos | `src/assets/fotos/` (o Astro gera WebP e tamanhos menores sozinho) |
| Protótipo antigo, só para consulta | `prototipo/index.html` |

## Pendências e a trava de publicação

Tudo o que ainda depende de resposta da Mica aparece no site com um **selo
amarelo "Pendente"**, e a lista completa fica em `/pendencias`.

Quando ela responder:

1. Aplique a resposta (ex.: preço em `src/data/conteudo.ts`).
2. Apague os `<Pendente id="...">` com aquele id nas páginas.
3. Remova o item de `src/data/pendencias.ts`.

Se sobrar um selo apontando para um id removido, o build quebra e diz onde.

`npm run build:publicar` **falha enquanto houver qualquer pendência**. É de
propósito: impede que preço não confirmado ou depoimento sem autorização vá
ao ar. Para ver o site durante o desenvolvimento, use `npm run build` (sem a
trava).

## Publicar (Cloudflare Workers)

Uma vez só: criar conta na Cloudflare e rodar `npx wrangler login`.

```bash
npm run deploy
```

Isso roda o build com a trava e envia a pasta `dist/` (configuração em
`wrangler.jsonc`). Também dá para conectar o repositório pelo painel da
Cloudflare (Workers & Pages → Create → Import a repository) com o comando de
build `npm run build:publicar`.

O protótipo antigo continua no Vercel enquanto isso. O plano gratuito do
Vercel não permite uso comercial, então ele deve sair de lá quando este site
for publicado. Ver `CLAUDE.md` §3.

## Trocar uma foto pendente

Coloque o arquivo em `src/assets/fotos/`, importe na página e troque o
`<FotoPendente ... />` por:

```astro
<Image src={minhaFoto} alt="Descrição do que aparece na foto" />
```

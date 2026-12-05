# Fearless English by Mica — site

Briefing permanente do projeto. Leia este arquivo antes de qualquer alteração.
Documentos complementares em `docs/`: `roadmap.md`, `modelo-dados.md`, `conteudo.md`.

---

## 1. O que é

Site da **Fearless English by Mica** — aulas de inglês online, ministradas por
Micaellen de Melo (Teacher Mica), professora há mais de 10 anos. Público-alvo:
**mulheres adultas e adolescentes** (meninas), majoritariamente brasileiras,
iniciantes ou retomando o idioma.

Posicionamento: aprender inglês **com leveza, sem julgamento e sem medo de errar**.
Não é escola de idiomas tradicional nem curso gravado — são aulas ao vivo, em
turmas muito pequenas, com material autoral.

**Cliente:** a professora (Mica). **Dev:** aluno/voluntário dela.
Projeto sem orçamento de infraestrutura — tudo deve rodar em camada gratuita,
exceto o domínio.

---

## 2. Escopo — leia antes de propor qualquer funcionalidade

A Mica pediu explicitamente, por mensagem, **um site institucional primeiro**:
divulgar as aulas, explicar a metodologia, mostrar preços e gerar contato.
A área do aluno (login, materiais, tarefas, jogos) foi conversada, mas ela
mesma adiou: *"por enquanto quero um site para divulgar as aulas, no futuro
fazemos melhorias"*.

Portanto:

- **Fase 1 = site institucional estático.** Sem login, sem banco de dados.
- **Fase 2 = área do aluno.** Só começa depois da Fase 1 no ar e aprovada.
- Não construa Fase 2 por antecipação. Não adicione Supabase, auth ou qualquer
  dependência de backend ao projeto enquanto a Fase 1 não estiver publicada.

Ver `docs/roadmap.md` para o detalhamento das fases.

---

## 3. Stack

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | **Astro** (saída estática) | Multi-página, componentes reutilizáveis, otimização de imagem nativa (o site é muito fotográfico), zero JS por padrão |
| Hospedagem | **Cloudflare Workers** (static assets) | Banda ilimitada, uso comercial permitido na camada gratuita. A Cloudflare recomenda Workers em vez de Pages para projetos novos |
| Domínio | `.com.br` no **Registro.br** | ~R$ 40/ano, preço estável na renovação |
| Banco (Fase 2) | **Supabase** (Postgres + Auth + RLS) | Único serviço gratuito que entrega banco, autenticação e políticas de acesso juntos |
| Arquivos (Fase 2) | **Cloudflare R2** | 10 GB grátis vs. 1 GB do Supabase Storage — os PDFs do material não cabem no Supabase |

**Não usar Vercel em produção.** O plano Hobby é restrito a uso pessoal e não
comercial; este site vende aulas. O protótipo atual está no Vercel e deve sair
de lá quando a Fase 1 subir. (O Vercel segue válido para previews descartáveis.)

### Convenções de código

- Português brasileiro em todo conteúdo visível, comentários e nomes de rotas.
- Nomes de variáveis e componentes em inglês.
- Sem framework de CSS. CSS puro com custom properties, como no protótipo atual.
- Sem dependências de UI pesadas. Se precisar de interatividade, ilha Astro com
  JS puro antes de cogitar React.
- Acessibilidade não é opcional: foco visível, contraste AA, `prefers-reduced-motion`
  respeitado, navegação por teclado no menu mobile. O protótipo já faz isso — não regredir.
- Mobile-first. A maior parte do tráfego virá do Instagram, no celular.

---

## 4. Identidade visual

A referência correta é a **proposta comercial no Canva** dela, não o protótipo.
O protótipo acertou as cores em parte, mas **errou a tipografia**.

### Paleta

```css
--verde-escuro:  #2B5B3D;  /* fundo de seções, faixas diagonais */
--verde-profundo:#173824;  /* rodapé, fundos mais densos */
--creme:         #FAF7EF;  /* fundo padrão do site */
--rosa-forte:    #EE3D96;  /* títulos, CTAs, destaque de marca */
--rosa-claro:    #EFA3C0;  /* subtítulos, pílulas, logo secundário */
--lima:          #C5E063;  /* pílula "Aulas VIP" — usar com parcimônia */
--tinta:         #1B2A20;  /* texto corrido */
```

> O "pontinho ciano" que aparece nos prints dos slides **é o cursor do mouse**,
> não um elemento da marca. Não reproduzir.

### Tipografia

- **Display/títulos:** serifada de alto contraste, elegante (estilo editorial).
  Em uso: **Bodoni Moda** (a mais próxima dos títulos dos slides entre as
  gratuitas). Se a Mica disser o nome da fonte do Canva, trocar.
- **Corpo:** **Poppins** (a mesma dos slides).
- Fontes servidas pelo próprio site (Fontsource), sem Google Fonts — nenhuma
  requisição a terceiros, o que também simplifica a LGPD.
- **Script:** só no logo e em acentos pontuais.

### Marca

- Logo: lockup "Fearless ENGLISH by Mica" com coroa. **Pedir o arquivo vetorial
  à Mica** — hoje `src/components/Logo.astro` reconstrói o logo em texto, o que
  não é aceitável na versão final.
- Faixa diagonal verde no topo das seções é um motivo recorrente dos slides dela.
  Vale reproduzir no site.

### Regras de contraste (AA) já decididas

- `--rosa-forte` só em títulos grandes (≥ 24px). Em texto pequeno e botões,
  usar `--rosa-texto` (#C81E78).
- Texto das pílulas em `--rosa-pilula` (#B5176C), nunca rosa-forte sobre lima.
- Texto rosa sobre o verde: `--rosa-sobre-verde` (#F5C4D7), não rosa-claro.

### Princípios de design já aplicados

- A ousadia fica no hero (verde, título enorme, foto com recorte orgânico).
  O resto é calmo: listas no estilo dos slides em vez de grade de cards.
- Animações suaves, a pedido do dev: entrada do hero, blocos que aparecem ao
  rolar (fade lento, itens em sequência), faixa verde que se desenha,
  depoimentos chegando como mensagens e transição entre páginas. Tudo
  desligado com `prefers-reduced-motion` e nada fica escondido sem JS.
- Faixa diagonal verde só nas trocas de fundo, não em toda seção.

---

## 5. Fatos do negócio que não podem ser inventados

Preços, modalidades e textos **devem sair de `docs/conteudo.md`**, nunca da
memória nem do protótipo antigo.

⚠️ **Há divergência entre o protótipo e a proposta comercial da Mica** (preços e
modalidades diferentes). Está mapeada em `docs/conteudo.md` e precisa ser
resolvida *com ela* antes de publicar. Não escolha um dos dois por conta própria.

Links oficiais atuais:

- Instagram: `https://www.instagram.com/fearlessenglishbymica/`
- Formulário de inscrição (Google Forms): ver `docs/conteudo.md`
- Proposta comercial: `https://fearlessenglishbymica.my.canva.site/proposta-comercial`

---

## 6. Referências

- **Protótipo antigo:** `https://fearlessenglish.vercel.app/` (arquivo `prototipo/index.html` neste repo, só para consulta)
- **Site que a Mica gostou:** `https://littleclassicalenglish.com.br/` — ela
  elogiou "o estilo e o menu". É um site multi-página, caloroso, ilustrado, com
  navegação por caminhos ("Três caminhos para a sua família"). Ela avisou que
  **não quer copiar todas as opções de menu**, porque a proposta das aulas dela
  é diferente.
- **Fluxograma da área do aluno:** desenhado pelo dev, descreve a Fase 2.
  Ver ressalvas em `docs/modelo-dados.md` — o fluxo original tem duas falhas de
  segurança que foram corrigidas na modelagem.

---

## 7. Pendências com a cliente

Nada disso pode ser resolvido escrevendo código. Bloqueiam a publicação:

1. Fotos reais em alta resolução (o protótipo está cheio de *placeholders*).
2. Logo vetorial.
3. Preços e modalidades definitivos (ver divergência acima).
4. Domínio escolhido e registrado — em nome dela, não do dev.
5. Autorização de uso de imagem das alunas (há fotos de alunas previstas).
6. Se houver área do aluno com menores de idade: consentimento dos responsáveis
   (LGPD). Ver `docs/modelo-dados.md`.

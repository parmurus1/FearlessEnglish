# Roadmap — site Fearless English by Mica

Atualizado em 05/12/2026.

---

## Princípio que organiza tudo

A Mica pediu um site para **divulgar as aulas**. O fluxograma da área do aluno
é uma visão de futuro, não o pedido atual. Construir login e banco de dados
antes de ter um site institucional no ar seria entregar a parte difícil que
ela não pediu, e nenhuma das partes que ela pediu.

Cada fase precisa estar no ar e aprovada antes de a próxima começar.

---

## Fase 0 — Preparação (não escreve código)

Sem isto, a Fase 1 trava no meio. Faça em paralelo com o início da Fase 1.

| # | Tarefa | Responsável | Bloqueia |
|---|---|---|---|
| 0.1 | Resolver divergência de preços e modalidades (ver `conteudo.md`) | Mica | Seção de planos |
| 0.2 | Entregar fotos em alta resolução (lista em `conteudo.md`) | Mica | Site inteiro |
| 0.3 | Entregar logo em SVG ou PNG transparente | Mica | Cabeçalho, favicon |
| 0.4 | Escolher o domínio | Mica | Publicação |
| 0.5 | Registrar o domínio **em nome dela** | Mica (com apoio) | Publicação |
| 0.6 | Criar conta Cloudflare | Dev | Publicação |
| 0.7 | Criar repositório no GitHub | Dev | Tudo |

**Sobre o domínio:** registre em `registro.br` por volta de **R$ 40/ano**, com
o mesmo valor na renovação. Sugestões: `fearlessenglish.com.br`,
`fearlessenglishbymica.com.br`, `teachermica.com.br`.

O registro **tem que ficar no CPF/CNPJ da Mica**, com o e-mail dela como
contato. Se ficar no nome do dev, ela perde o site no dia em que vocês se
desencontrarem. Isso não é formalidade — é a única parte deste projeto que é
difícil de desfazer depois.

---

## Fase 1 — Site institucional

**Objetivo:** uma aluna chega pelo Instagram, entende a proposta, vê os preços
e entra em contato. Nada além disso.

### Entregável

Site estático, responsivo, publicado no domínio próprio.

### Estrutura de páginas

A Mica gostou do menu do Little Classical English, mas avisou que não quer
todas as opções porque a proposta dela é outra. Proposta enxuta:

| Rota | Conteúdo |
|---|---|
| `/` | Hero, prova social, para quem é, método resumido, modalidades, depoimentos, CTA |
| `/sobre` | História da Mica (texto já pronto nos slides), formação, Londres, Disney |
| `/aulas` | Modalidades em detalhe + o que o curso inclui |
| `/planos` | Preços, material didático, o que está incluso, condições |
| `/contato` | Formulário + WhatsApp + Instagram |

Alternativa igualmente válida: manter **tudo em uma página só** com âncoras,
como está o protótipo, e criar páginas separadas só se o conteúdo crescer.
Decidir com a Mica mostrando as duas opções — ela gostou do menu do site de
referência, o que sugere preferência por multi-página.

### Passo a passo

> **Estado em 05/12/2026:** passos 1 a 4 feitos, 5 a 8 parcialmente (tudo que
> depende da Mica está marcado como pendente no site — ver `/pendencias`).
> Estrutura multipágina escolhida, por ela ter gostado do menu do site de
> referência.

1. **Criar o repo** com `index.html` atual + estes `docs/`. Commit inicial.
2. **Inicializar o Astro** sobre o repo (`npm create astro@latest`), saída estática.
3. **Portar o protótipo** para componentes Astro: `Header`, `Footer`, `Hero`,
   `Card`, `Depoimento`, `PlanoCard`. O CSS atual é bom — reaproveitar.
4. **Corrigir a tipografia** para a identidade dos slides (ver `CLAUDE.md` §4).
   Essa é a maior diferença visual entre o protótipo e a marca real dela.
5. **Trocar os placeholders por fotos reais**, usando `<Image>` do Astro para
   gerar WebP e tamanhos responsivos. As fotos dela são pesadas; sem isso o
   site abre devagar no 4G.
6. **Revisar o conteúdo** contra `conteudo.md` — preços e modalidades corretos.
7. **SEO básico:** `title` e `description` por página, Open Graph com imagem
   real, `sitemap.xml`, dados estruturados de organização local.
8. **Formulário de contato.** O Google Forms atual funciona e custa zero, mas
   tira a pessoa do site. Melhor: formulário nativo que envia por e-mail, ou
   simplesmente um botão de WhatsApp — que é por onde ela já atende. Recomendo
   **WhatsApp como canal principal + formulário como alternativa**.
9. **Publicar na Cloudflare**, conectando ao repositório do GitHub. A Cloudflare
   hoje recomenda **Workers (com static assets)** para projetos novos, em vez de
   Pages, e o `astro add cloudflare` já gera a configuração de Workers. Para um
   site estático os dois funcionam igual e de graça; começar em Workers evita
   migrar na Fase 2, quando entra o adaptador do Astro.
10. **Apontar o domínio** (nameservers do Registro.br para o Cloudflare).
11. **Conferir no celular**, de verdade, num aparelho real.
12. **Entregar para a Mica revisar** antes de ela divulgar.

### Custo da Fase 1

| Item | Custo |
|---|---|
| Domínio `.com.br` | R$ 40/ano |
| Cloudflare (Workers/Pages) | R$ 0 |
| **Total** | **R$ 40/ano** |

O Cloudflare Pages no plano gratuito dá 500 builds por mês e 100 domínios
customizados por projeto, com banda ilimitada e uso comercial permitido.
Para um site desta escala, não há caminho para custo acima de zero.

---

## Fase 2 — Área do aluno

Só começa depois da Fase 1 aprovada e com a Mica confirmando que quer.

### Escopo mínimo que já entrega valor

Pelo fluxograma, a Fase 2 completa é grande. Recomendo cortar na primeira
versão para algo que a Mica consiga usar em um mês:

**Versão 2.0 — só materiais.** A aluna faz login e baixa o material da turma
dela. Sem tarefas, sem jogos, sem correção.

Razão: o ganho real para a Mica é parar de mandar PDF por WhatsApp. Tarefas e
jogos são bonitos no fluxograma, mas exigem que *ela* alimente a plataforma
toda semana — e se ela não alimentar, a área fica vazia e morre. Materiais são
estáticos: sobe uma vez, serve o ano inteiro.

**Versão 2.1 —** tarefas e entregas, se a 2.0 pegar.
**Versão 2.2 —** jogos e exercícios interativos.

### Passo a passo da 2.0

1. Criar projeto no Supabase, região São Paulo.
2. Aplicar o schema de `modelo-dados.md` via migrations versionadas no repo.
3. Ligar RLS em todas as tabelas **antes** de inserir qualquer dado real.
4. Adicionar o adaptador Cloudflare ao Astro e tornar só as rotas `/area/*`
   renderizadas no servidor. O site institucional continua estático.
5. **Desligar o cadastro público** no painel do Supabase e configurar **SMTP
   próprio** (Resend ou Brevo, grátis). Sem SMTP, o Supabase não envia convite
   nem recuperação de senha para as alunas. Ver `modelo-dados.md` §2.
6. Implementar login (e-mail + senha) e recuperação de senha.
7. Implementar o convite de aluna pela professora — **não** cadastro aberto.
   Ver `modelo-dados.md` §2 para o porquê.
8. Painel da aluna: lista de materiais da turma dela, com download.
9. Painel da professora: cadastrar aluna, subir material, associar à turma.
10. Subir os PDFs para o Cloudflare R2 e servir por URL assinada com validade curta.
11. Rotina de backup semanal do banco (o plano gratuito do Supabase não faz backup).
12. Cron semanal tocando o banco, para o projeto não ser pausado por inatividade.
    Fazer pelo Cron Trigger do Cloudflare Workers, não pelo GitHub Actions: o
    GitHub desativa workflows agendados em repositório público sem commits
    há 60 dias — justamente nas férias, quando o cron mais importa.

### Custo da Fase 2

| Item | Grátis até | Depois |
|---|---|---|
| Supabase | 500 MB de banco, 50.000 usuários ativos/mês, 5 GB de tráfego | US$ 25/mês |
| Cloudflare R2 | 10 GB de arquivos | ~US$ 0,015/GB/mês |
| Pages Functions | 100.000 requisições/dia (cota compartilhada com Workers) | US$ 5/mês |

Para uma professora com algumas dezenas de alunas, **nenhum desses limites
chega perto de ser atingido**. 500 MB de Postgres guardam centenas de milhares
de linhas de texto; o risco real não é volume.

### Os dois riscos reais do Supabase gratuito

1. **Projetos gratuitos são pausados após uma semana de inatividade.** Para um
   site com alunas entrando toda semana, não deve acontecer — mas férias de
   julho e dezembro existem. Mitigação: um cron do Cloudflare Workers fazendo
   uma consulta trivial a cada poucos dias.
2. **Não há backup automático no plano gratuito.** Mitigação obrigatória: uma
   GitHub Action semanal rodando `pg_dump` e guardando o resultado. Sem isso,
   um erro apaga o cadastro das alunas sem volta.

Há também o limite de **2 projetos ativos** por conta gratuita — relevante se
você quiser um ambiente de testes separado. Solução: um projeto só, e testar
com dados fictícios em um schema à parte.

### Alternativas consideradas

| Opção | Veredito |
|---|---|
| **Supabase** | **Escolhido.** Único gratuito com banco + autenticação + regras de acesso integrados. A autenticação é o que mais custa tempo para construir à mão. |
| Cloudflare Access (Zero Trust) | Grátis até 50 usuários, login por código no e-mail, sem banco nem código de auth. Serve para uma 2.0 "só materiais" com poucas turmas, mas a Mica teria que gerenciar alunas no painel da Cloudflare, que não é amigável. Plano B se o Supabase complicar. |
| Cloudflare D1 + R2 | Mais barato e sem pausa, mas sem autenticação pronta — você constrói sessão, hash de senha e recuperação por conta. Semanas de trabalho a mais, e é exatamente onde erros viram vazamento. |
| Neon | Postgres bom, mas também sem autenticação nem storage. |
| Firebase | Autenticação ótima, mas o banco é NoSQL e o modelo de dados aqui é claramente relacional. |

Se um dia o Supabase incomodar, a saída é Postgres puro em qualquer provedor —
o schema é portátil. É por isso que vale manter as migrations versionadas.

---

## Fase 3 — Depois (não planejar agora)

Ideias levantadas pela Mica que ficam registradas, sem compromisso: jogos para
praticar inglês, podcast, biblioteca de materiais gratuitos para captação,
área de pagamento/mensalidade.

Nada disso deve influenciar as decisões das Fases 1 e 2.

---

## Como medir se deu certo

Fase 1: a Mica consegue mandar o link no Instagram e recebe contatos por ele.
Fase 2: ela parou de mandar PDF por WhatsApp.

Se a Fase 2 não cumprir isso, foi exercício técnico, não produto.

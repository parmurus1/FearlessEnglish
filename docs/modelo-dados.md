# Modelo de dados — área do aluno (Fase 2)

Derivado do fluxograma desenhado pelo dev, **com duas correções importantes**.
Não implementar antes da Fase 1 estar publicada.

---

## 1. O fluxograma original

```
entra no site → clica "Área do aluno"
  → já tem registro?
      não → tela de registro → e-mail já existe?
              sim → "e-mail já existe, tente logar"
              não → registrar e-mail e senha
      sim → tela de login → e-mail existe no banco?
              sim → é o e-mail da professora?
                      sim → tela de professor
                      não → tela de aluno
```

O desenho do fluxo de navegação está correto. Os dois problemas são de
segurança e aparecem só quando vira código.

---

## 2. Correção 1 — cadastro aberto não serve aqui

No fluxograma, qualquer pessoa com um e-mail cria conta e cai na tela de aluno.
Isso significa que qualquer visitante do site acessa o material didático que a
Mica **vende por R$ 150**. Não é um detalhe de implementação: é o produto dela
sendo distribuído de graça.

**Como deve ser:** a professora cadastra a aluna, o sistema dispara um convite
por e-mail, a aluna define a própria senha pelo link. Não existe tela pública
de "criar conta".

Isso também simplifica o fluxo — somem os ramos de "e-mail já existe".

**Não basta não ter a tela.** A chave pública do Supabase fica no JavaScript do
site, e qualquer pessoa pode chamar `supabase.auth.signUp()` direto do console
do navegador. É obrigatório **desligar "Allow new users to sign up"** em
Authentication → Settings. O convite continua funcionando com isso desligado,
porque é feito pelo servidor com a `service_role` key
(`auth.admin.inviteUserByEmail`) — e essa chave **nunca** vai para o navegador.

**E-mail do convite precisa de SMTP próprio.** Sem SMTP configurado, o Supabase
só entrega e-mails de autenticação (convite, recuperação de senha) para membros
da equipe do projeto — as alunas receberiam "Email address not authorized".
Configurar em Authentication → Emails → SMTP Settings com um provedor gratuito
(Resend ou Brevo, ambos com camada grátis suficiente para dezenas de alunas),
usando um remetente do domínio dela (ex.: `contato@fearlessenglish.com.br`).

```
entra no site → "Área do aluno" → tela de login
  → credenciais válidas?
      não → mensagem genérica de erro
      sim → papel do usuário?
              professora → painel da professora
              aluna      → painel da aluna
```

Fluxo paralelo, iniciado pela professora:

```
professora cadastra aluna (nome + e-mail + turma)
  → sistema envia convite com link de validade limitada
  → aluna abre o link, define senha
  → conta ativa
```

## 3. Correção 2 — não identificar a professora pelo e-mail

Comparar o e-mail com uma string fixa (`if (email === "mica@...")`) quebra no
dia em que ela trocar de e-mail, e qualquer erro de digitação vira escalada de
privilégio.

**Como deve ser:** uma coluna `role` na tabela de perfis, com valores
`aluna` | `professora`. A autorização sai sempre do banco, nunca do e-mail.

---

## 4. Schema (Supabase / Postgres)

O Supabase já traz `auth.users` com e-mail e senha. Não recriar isso.
As tabelas abaixo ficam no schema `public`.

```sql
-- Perfil estendido, 1:1 com auth.users
create table perfis (
  id          uuid primary key references auth.users(id) on delete cascade,
  nome        text not null,
  role        text not null default 'aluna' check (role in ('aluna','professora')),
  telefone    text,
  criado_em   timestamptz not null default now()
);

-- Turmas: individual, dupla ou grupo
create table turmas (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null,              -- "Teens Beginner - Terça 19h"
  nivel       text,                       -- "Beginner 1", "Teens"
  modalidade  text not null check (modalidade in ('individual','dupla','grupo','conversacao')),
  ativa       boolean not null default true,
  criado_em   timestamptz not null default now()
);

-- Quem está em qual turma (uma aluna pode estar em mais de uma)
create table matriculas (
  id          uuid primary key default gen_random_uuid(),
  aluna_id    uuid not null references perfis(id) on delete cascade,
  turma_id    uuid not null references turmas(id) on delete cascade,
  ativa       boolean not null default true,
  criado_em   timestamptz not null default now(),
  unique (aluna_id, turma_id)
);

-- Materiais. O arquivo vive no R2; aqui fica só a referência.
create table materiais (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  descricao   text,
  arquivo_key text not null,              -- chave do objeto no R2
  turma_id    uuid references turmas(id) on delete cascade,
  publicado   boolean not null default false,
  criado_em   timestamptz not null default now()
);

-- Fase 2.1 em diante
create table tarefas (
  id          uuid primary key default gen_random_uuid(),
  turma_id    uuid not null references turmas(id) on delete cascade,
  titulo      text not null,
  enunciado   text,
  prazo       date,
  publicada   boolean not null default false,
  criado_em   timestamptz not null default now()
);

create table entregas (
  id          uuid primary key default gen_random_uuid(),
  tarefa_id   uuid not null references tarefas(id) on delete cascade,
  aluna_id    uuid not null references perfis(id) on delete cascade,
  resposta    text,
  arquivo_key text,
  entregue_em timestamptz not null default now(),
  feedback    text,
  unique (tarefa_id, aluna_id)
);
```

### Criação automática do perfil

```sql
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', ''));
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
```

---

## 5. Row Level Security

**Ligar RLS em todas as tabelas antes de inserir qualquer dado real.** Sem isso,
a chave pública do Supabase — que vai no JavaScript do navegador, à vista de
qualquer pessoa — lê o banco inteiro.

```sql
alter table perfis     enable row level security;
alter table turmas     enable row level security;
alter table matriculas enable row level security;
alter table materiais  enable row level security;
alter table tarefas    enable row level security;
alter table entregas   enable row level security;

-- Helper: o usuário atual é a professora?
create function public.is_professora() returns boolean
language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.perfis
    where id = auth.uid() and role = 'professora'
  );
$$;

-- Perfis: cada uma vê o seu; a professora vê todos
create policy "perfil proprio" on perfis
  for select using (id = auth.uid() or public.is_professora());

-- ⚠️ Uma policy de UPDATE vale para a LINHA inteira, inclusive a coluna `role`.
-- Sem a restrição de colunas abaixo, qualquer aluna roda no console do navegador
--   supabase.from('perfis').update({ role: 'professora' }).eq('id', meuId)
-- e vira professora. RLS sozinho não impede isso.
create policy "editar perfil proprio" on perfis
  for update using (id = auth.uid()) with check (id = auth.uid());

revoke update on perfis from authenticated, anon;
grant  update (nome, telefone) on perfis to authenticated;
-- A troca de `role` só acontece pelo painel do Supabase ou por função no
-- servidor com a service_role key — nunca pelo navegador.

-- Materiais: a aluna só vê o que está publicado nas turmas dela
create policy "materiais da minha turma" on materiais
  for select using (
    publicado and turma_id in (
      select turma_id from matriculas
      where aluna_id = auth.uid() and ativa
    )
  );

create policy "professora gerencia materiais" on materiais
  for all using (public.is_professora()) with check (public.is_professora());
```

Aplicar o mesmo padrão a `turmas`, `matriculas`, `tarefas` e `entregas`:
a aluna enxerga apenas o que está vinculado a ela; a professora enxerga tudo.

**Testes obrigatórios antes de ir ao ar** (logada como aluna, pelo console):

1. Ler o material da turma da aluna B. Se vier conteúdo, a política está errada.
2. `update({ role: 'professora' })` no próprio perfil. Tem que falhar.
3. `supabase.auth.signUp({ email, password })` deslogada. Tem que falhar.
4. Ler `perfis` de outra aluna. Tem que voltar vazio.

---

## 6. Arquivos (PDFs do material)

O Supabase Storage dá 1 GB no plano gratuito, com teto de 50 MB por arquivo.
O material didático dela são livros inteiros em PDF — isso enche rápido.

**Usar Cloudflare R2:** 10 GB gratuitos, mesma conta da hospedagem.

Nunca deixe o PDF numa URL pública e fixa. O fluxo correto:

1. A aluna clica em "baixar".
2. Uma função no servidor confere, pelo RLS, se ela tem direito àquele material.
3. A função gera uma **URL assinada com validade curta** (5 minutos) e redireciona.

Sem isso, basta uma aluna compartilhar o link no WhatsApp e o material que ela
vende está na internet.

Vale conversar com a Mica sobre **marca d'água com o nome da aluna** em cada
PDF. Não impede a cópia, mas torna o vazamento rastreável — e saber disso já
desencoraja.

---

## 7. LGPD — não é opcional aqui

O público inclui **adolescentes**. Tratar dados de menor de idade exige
consentimento específico de pelo menos um dos pais ou responsável, e a lei pede
que o interesse da criança e do adolescente venha em primeiro lugar.

Implicações práticas:

- No cadastro de aluna menor de 18, registrar nome e consentimento do responsável.
- Página de **Política de Privacidade** dizendo o que é coletado, por quê, por
  quanto tempo e como pedir exclusão. O site de referência que ela gostou tem
  uma — siga o exemplo.
- Coletar o mínimo: nome, e-mail, turma. Não pedir CPF, endereço nem data de
  nascimento completa se não houver uso claro.
- Ter um caminho real para apagar a conta quando a aluna sair.

Isso vale também para a Fase 1, se houver formulário de contato: um aviso curto
de privacidade embaixo do formulário já resolve.

---

## 8. Ordem de implementação sugerida

1. Schema + RLS + testes de política (sem interface nenhuma). Cadastro público
   desligado no painel.
2. SMTP próprio configurado. Login e recuperação de senha.
3. Cadastro de aluna pela professora + convite por e-mail.
4. Painel da professora: turmas e upload de material.
5. Painel da aluna: lista e download.
6. Só então: tarefas, entregas, feedback.

Construir a autorização primeiro e a interface depois. O caminho inverso é como
nascem os vazamentos.

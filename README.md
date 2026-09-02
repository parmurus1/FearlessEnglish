# Fearless English by Mica — Site

Site estático de página única (`index.html`), sem build step — pronto para o Vercel.

## Como publicar no Vercel

**Opção mais simples (arrastar e soltar):**
1. Acesse vercel.com e faça login.
2. Clique em "Add New… → Project".
3. Escolha "Deploy" via upload e arraste esta pasta (`fearless-english-site`).
4. O Vercel detecta como projeto estático automaticamente — não precisa configurar build command nem output directory.

**Opção com GitHub (recomendada para poder atualizar depois):**
1. Crie um repositório no GitHub e suba os arquivos desta pasta.
2. No Vercel: "Add New… → Project" → importe o repositório.
3. Em "Framework Preset", deixe como "Other". Não é necessário Build Command nem Output Directory.
4. Clique em "Deploy".

## Editar textos, cores ou o link do formulário

Tudo está em um único arquivo, `index.html`:
- **Cores**: no topo do arquivo, dentro de `<style>`, na seção `:root` (variáveis como `--pink-600`, `--green-800`).
- **Textos**: procure pelo texto que quer mudar diretamente no HTML (está tudo em português, fácil de localizar).
- **Link do formulário**: aparece em dois lugares — botão final (`#cta`) e rodapé — busque por `docs.google.com/forms`.

## Onde entram as fotos reais

Os locais reservados para fotos estão marcados com comentários `<!-- PLACEHOLDER: ... -->` no HTML (hero, seção "Sobre", seção "Para quem"). Quando tiver as imagens, é só trocar o bloco de placeholder (ilustração em SVG) por uma tag `<img src="..." alt="...">`. Posso fazer essa troca por você quando enviar os arquivos.

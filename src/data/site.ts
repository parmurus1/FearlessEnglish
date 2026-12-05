// Dados fixos do site. Fonte da verdade: docs/conteudo.md.
// Não altere preços, links ou textos daqui sem conferir lá.

export const SITE = {
  nome: 'Fearless English by Mica',
  // PENDENTE (dominio): domínio ainda não registrado. Trocar quando a Mica registrar.
  url: 'https://fearlessenglish.com.br',
  descricao:
    'Aulas de inglês online e ao vivo para mulheres e adolescentes, com a Teacher Mica. Aprenda com leveza, sem julgamento e sem medo de errar.',
  instagram: 'https://www.instagram.com/fearlessenglishbymica/',
  instagramUsuario: '@fearlessenglishbymica',
  formulario:
    'https://docs.google.com/forms/d/e/1FAIpQLSeXn7UAXRnavvU_2FKR6QTK8QPI0Kg6G7nWWe3ScERO9dyUWw/viewform',
  // PENDENTE (whatsapp): número oficial de atendimento. Formato: só dígitos, com DDI e DDD.
  // Ex.: '5511999999999'. Enquanto for null, o botão aparece como pendente.
  whatsapp: null as string | null,
  whatsappMensagem: 'Oi, Teacher Mica! Vi o site e quero saber mais sobre as aulas.',
  assinatura: 'Micaellen de Melo · Professora de Inglês',
  professoraDesde: 2014,
} as const;

export function linkWhatsapp(): string | null {
  if (!SITE.whatsapp) return null;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMensagem)}`;
}

export const NAV = [
  { href: '/', rotulo: 'Início' },
  { href: '/sobre/', rotulo: 'Sobre' },
  { href: '/aulas/', rotulo: 'Aulas' },
  { href: '/planos/', rotulo: 'Planos' },
  { href: '/contato/', rotulo: 'Contato' },
] as const;

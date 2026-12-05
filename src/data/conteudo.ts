// Conteúdo estruturado (listas, preços, depoimentos).
// Textos vindos da proposta comercial da Mica — ver docs/conteudo.md.

export const INCLUI = [
  {
    titulo: 'Aulas online e ao vivo',
    texto: 'Encontros pelo Google Meet, com acompanhamento próximo durante todo o processo.',
  },
  {
    titulo: 'Desenvolvimento das 4 habilidades',
    texto:
      'Prática de speaking, listening, reading e writing ao longo das aulas, sem trabalhar o idioma de forma isolada.',
  },
  {
    titulo: 'Revisões e atividades extras quando necessário',
    texto:
      'Se algum conteúdo ainda não estiver consolidado, retomamos a estrutura e incluímos novas práticas antes de seguir adiante.',
  },
  {
    titulo: 'Prática de conversação desde o início',
    texto:
      'Mesmo nos níveis iniciais, você começa a utilizar o que aprende para construir frases e se comunicar dentro do seu nível.',
  },
  {
    titulo: 'Acompanhamento do seu progresso',
    texto:
      'O avanço é acompanhado ao longo das aulas para identificar o que já está sólido e o que ainda precisa de reforço.',
  },
  {
    titulo: 'Um espaço seguro para aprender',
    texto:
      'Você pode perguntar, errar, tentar novamente e desenvolver sua confiança sem pressão para acompanhar o ritmo de outra pessoa.',
  },
] as const;

export const CAMINHOS = [
  {
    titulo: 'Está começando ou recomeçando',
    itens: [
      'quer começar a aprender inglês do zero',
      'estudou no passado e deseja recomeçar sem julgamento',
      'entende algumas coisas, mas trava na hora de falar',
    ],
  },
  {
    titulo: 'Já tem relação com o idioma',
    itens: [
      'gosta de música, filmes, séries e cultura pop',
      'já fala inglês e quer continuar praticando e evoluindo',
    ],
  },
  {
    titulo: 'Tem um objetivo maior',
    itens: [
      'sonha em viajar com mais autonomia',
      'quer melhorar suas oportunidades profissionais',
      'deseja se sentir mais independente',
    ],
  },
] as const;

export const SONHOS = [
  'viajar sem depender de outra pessoa para se comunicar',
  'assistir séries sem precisar acompanhar cada palavra da legenda',
  'entender entrevistas dos seus artistas preferidos',
  'cantar uma música sabendo exatamente o que ela significa',
  'conquistar novas oportunidades profissionais',
] as const;

// Depoimentos reais, da proposta comercial. Sem nome e sem foto até haver
// autorização por escrito (pendência "depoimentos").
export const DEPOIMENTOS = [
  {
    autoria: 'Mãe de aluna',
    hora: '19:41',
    paragrafos: [
      'Hello Teacher! Claro, quer dizer, of course! 😄',
      'Nesse quase um ano, pude notar uma grande evolução principalmente por parte da Rafa que tinha zero conhecimento do idioma e achei fundamental essa retomada pra mim, rever e lembrar de algo que não faz parte do nosso dia a dia é bem difícil, mas com as aulas flui, vejo que temos liberdade nas aulas em ditar o nosso ritmo o que deixa tudo mais confortável. Queria muito poder ter disponibilidade de intensificar as aulas e cursar mais vezes na semana, mas por hora, tem sido muito bom!!!',
    ],
  },
  {
    autoria: 'Mãe de aluna',
    hora: '08:52',
    paragrafos: [
      'A professora Mica tem feito um excelente trabalho. Percebo um avanço muito grande da minha filha, principalmente no diálogo em inglês. Ela está mais segura, participativa e confiante para começar a falar, sem medo de errar.',
      'Sou muito grata pela dedicação e pelo incentivo que ela proporciona em cada aula.',
    ],
  },
  {
    autoria: 'Aluna há 3 anos',
    hora: '10:05',
    paragrafos: [
      'Faço aula de inglês com a Teacher Mica há pelo menos 3 anos e as aulas são incríveis. Além da metodologia e materiais próprios, a Mica é uma pessoa maravilhosa. A aula é meu momento de distração e qualidade de vida.',
    ],
  },
] as const;

// PENDENTE (precos, contrato, nome-vip): valores da proposta comercial 2026,
// ainda não confirmados. NÃO publicar sem confirmação.
export const PLANOS = {
  contrato: 'contrato de 6 meses',
  vip: {
    nome: 'Aulas VIP',
    opcoes: [
      { frequencia: '1 encontro semanal', valor: 470, unidade: '/mês', antigo: 'protótipo: R$ 470 (trimestral) / R$ 430 (semestral)' },
      { frequencia: '2 encontros semanais', valor: 750, unidade: '/mês', antigo: 'protótipo: R$ 650 (trimestral) / R$ 600 (semestral)' },
    ],
  },
  dupla: {
    nome: 'Aulas em dupla',
    opcoes: [
      { frequencia: '1 encontro semanal', valor: 280, unidade: 'por pessoa/mês', antigo: 'protótipo: R$ 250 por aluna' },
    ],
    nota: 'Disponível para duplas já formadas.',
  },
  materiais: [
    { nome: 'Adults Beginner', valor: 150 },
    { nome: 'Teens', valor: 150 },
  ],
} as const;

export const LEGAL_PRECOS =
  'Vagas sujeitas à disponibilidade de horários. Matrícula confirmada após assinatura do contrato e pagamento da primeira mensalidade.';

export function reais(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 });
}

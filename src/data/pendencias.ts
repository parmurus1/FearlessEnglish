// Tudo o que depende de resposta da Mica antes de publicar.
//
// Como funciona:
// - Cada pendência aparece no site como um selo amarelo, via <Pendente id="..." />.
// - A página /pendencias lista todas, com a pergunta a fazer para ela.
// - `npm run build:publicar` FALHA enquanto esta lista não estiver vazia.
//
// Ao resolver: aplique a resposta no código, apague os <Pendente id="..."> que
// usam o id e remova o item daqui. Um <Pendente> com id que não existe mais
// quebra o build — é proposital, para nenhum selo ficar esquecido no site.

export interface Pendencia {
  id: string;
  titulo: string;
  pergunta: string;
  onde: string[];
}

export const PENDENCIAS: Pendencia[] = [
  {
    id: 'precos',
    titulo: 'Valores das aulas',
    pergunta:
      'Os valores da proposta comercial 2026 são os atuais? (VIP 1x/semana R$ 470/mês, VIP 2x/semana R$ 750/mês, dupla R$ 280 por pessoa/mês.) O protótipo antigo tinha R$ 470/430, R$ 650/600 e R$ 250.',
    onde: ['/planos/'],
  },
  {
    id: 'contrato',
    titulo: 'Duração do contrato',
    pergunta: 'Só existe contrato de 6 meses, ou também há opção trimestral?',
    onde: ['/planos/'],
  },
  {
    id: 'modalidades',
    titulo: 'Turma em grupo e conversação',
    pergunta:
      'Turma em grupo (3 a 4 alunas) e aulas de conversação ainda são oferecidas? Se sim, por quanto? Elas não aparecem na proposta 2026.',
    onde: ['/aulas/', '/planos/'],
  },
  {
    id: 'nome-vip',
    titulo: 'Nome da modalidade individual',
    pergunta: 'O site deve usar "Aulas VIP" (como na proposta) ou "Aulas individuais"?',
    onde: ['/', '/aulas/', '/planos/'],
  },
  {
    id: 'material',
    titulo: 'Material didático',
    pergunta:
      'O material a R$ 150 (Adults Beginner e Teens) continua sendo cobrado à parte? Qual é a linha completa? Nos slides aparecem Kids 1, Teens, Beginner 1 e Beginner 2.',
    onde: ['/aulas/', '/planos/'],
  },
  {
    id: 'depoimentos',
    titulo: 'Autorização dos depoimentos',
    pergunta:
      'As alunas e mães autorizam publicar os depoimentos no site (sem nome e sem foto)? Um deles cita o nome da filha ("Rafa"), que é menor — pode manter ou trocamos por "minha filha"?',
    onde: ['/'],
  },
  {
    id: 'fotos',
    titulo: 'Fotos em alta resolução',
    pergunta:
      'Enviar os arquivos originais das fotos: Londres (Tower Bridge e Big Ben), Disneyland Paris, uma foto em ambiente de aula, as capas dos 4 livros e uma página interna do material. As que estão no site hoje são recortes pequenos.',
    onde: ['/', '/sobre/', '/aulas/'],
  },
  {
    id: 'logo',
    titulo: 'Logo em arquivo vetorial',
    pergunta:
      'Enviar o logo "Fearless ENGLISH by Mica" com a coroa em SVG (ou PNG com fundo transparente). Hoje o site reconstrói o logo em texto.',
    onde: ['todas as páginas'],
  },
  {
    id: 'fonte',
    titulo: 'Fonte dos títulos',
    pergunta:
      'Qual o nome da fonte dos títulos no Canva? (Clicar num título como "Quem é a Teacher Mica?" mostra o nome.) O site usa Bodoni Moda como aproximação.',
    onde: ['todas as páginas'],
  },
  {
    id: 'whatsapp',
    titulo: 'WhatsApp de atendimento',
    pergunta: 'Qual número de WhatsApp deve aparecer no site para atendimento?',
    onde: ['/contato/', 'rodapé'],
  },
  {
    id: 'faq',
    titulo: 'Respostas das perguntas frequentes',
    pergunta:
      'As respostas das perguntas frequentes foram escritas pelo dev a partir do protótipo. Revisar se estão corretas e no tom dela.',
    onde: ['/aulas/'],
  },
  {
    id: 'privacidade',
    titulo: 'Aviso de privacidade do formulário',
    pergunta:
      'O aviso embaixo do formulário diz que os dados servem só para ela responder sobre as aulas e que a exclusão pode ser pedida pelo Instagram. Isso está certo? Por quanto tempo ela guarda as respostas do Google Forms?',
    onde: ['/contato/'],
  },
  {
    id: 'dominio',
    titulo: 'Domínio',
    pergunta:
      'Escolher e registrar o domínio no Registro.br, no CPF dela (sugestões: fearlessenglish.com.br, fearlessenglishbymica.com.br, teachermica.com.br).',
    onde: ['configuração'],
  },
];

export function buscarPendencia(id: string): Pendencia {
  const p = PENDENCIAS.find((x) => x.id === id);
  if (!p) {
    throw new Error(
      `<Pendente id="${id}"> não existe em src/data/pendencias.ts. ` +
        'Se a pendência foi resolvida, remova também o selo da página.',
    );
  }
  return p;
}

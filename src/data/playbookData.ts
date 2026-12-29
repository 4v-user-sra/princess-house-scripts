export interface InsightItem {
  id: string;
  date: string;
  title: string;
  evidence: string;
  verdict: string;
  tone: 'red' | 'blue' | 'green' | 'yellow';
}

export interface QueueItem {
  id: string;
  number: string;
  name: string;
  audience: string;
  offer: string;
  source: string;
  startsAt: string;
  ruleNote: string;
  tone: 'yellow' | 'blue' | 'green' | 'neutral';
}

export interface RuleGroup {
  title: string;
  items: {
    number: string;
    label: string;
    detail: string;
    highlight?: string;
  }[];
}

export interface ScriptMessage {
  id: string;
  timing: string;
  templateType: string;
  body: string;
  includeOptOut: boolean;
  note?: string;
}

export interface QueueScripts {
  id: 'fila1' | 'fila2' | 'fila3' | 'fila4' | 'status';
  label: string;
  shortLabel: string;
  subtitle: string;
  variables: ('nome' | 'aniversariante' | 'convidada' | 'mes_ano')[];
  messages: ScriptMessage[];
  ruleAlert?: string;
}

export interface AttendanceStep {
  step: string;
  title: string;
  description: string;
  meta?: string;
}

export interface FollowUpItem {
  when: string;
  asset: string;
  text: string;
}

export interface ObjectionItem {
  objection: string;
  response: string;
}

export interface TimelineRow {
  dueDate: string;
  deliverable: string;
  owner: 'V4' | 'Elaine' | 'Juliana' | 'Conceição' | 'Todos';
}

export const OPT_OUT_LINE = 'Se preferir não receber mensagens, responda SAIR.';

export const diagnosticoInsights: InsightItem[] = [
  {
    id: 'imagem-fria',
    date: 'Registro de 28/12',
    title: 'Imagem fria não funcionou',
    evidence:
      'A Elaine relatou que enviaram uma arte pronta pelo celular para algumas clientes antigas e nenhuma delas respondeu.',
    verdict: 'Evitar peça gráfica na abertura',
    tone: 'red',
  },
  {
    id: 'clique-anuncio',
    date: 'Registro de 23/12',
    title: 'Clique não vira conversa',
    evidence:
      'A Juliana sinalizou que leads vindos de clique direto no anúncio param antes de dar continuidade ao atendimento.',
    verdict: 'Qualificar com pergunta direta',
    tone: 'yellow',
  },
  {
    id: 'mensagem-pessoal',
    date: 'Padrão pós-festa',
    title: 'Mensagem pessoal gera resposta',
    evidence:
      'O agradecimento enviado pela equipe no dia seguinte à festa costuma receber retorno espontâneo das mães das convidadas.',
    verdict: 'Primeira mensagem nominal e curta',
    tone: 'green',
  },
];

export const filasData: QueueItem[] = [
  {
    id: 'fila-1',
    number: '01',
    name: 'Orçamento parado',
    audience: 'Recebeu proposta desde 01/11 e ainda não fechou.',
    offer: 'Valor de 2026 para festa em 2027 + 1 convidada extra, válido até 30/01.',
    source: 'Juliana (etiqueta de orçamento enviado)',
    startsAt: '05/01',
    ruleNote: 'Prioridade máxima: intenção já declarada.',
    tone: 'yellow',
  },
  {
    id: 'fila-2',
    number: '02',
    name: 'Já fez festa',
    audience: 'Cliente antiga com aniversário da criança daqui a dois meses.',
    offer: 'Condição de cliente da casa (tabela 2026 + 1 convidada até 30/01; após, brinde do mês).',
    source: 'Conceição (pronta até julho) e Elaine (julho em diante)',
    startsAt: '11/01',
    ruleNote: 'Regra dos 2 meses: aniversário de março recebe em janeiro.',
    tone: 'blue',
  },
  {
    id: 'fila-3',
    number: '03',
    name: 'Convidada',
    audience: 'Foi à festa de uma amiga em 2026, com aniversário daqui a dois meses.',
    offer: 'Festa de segunda a quinta com valor fechado (base R$ 1.499) ou brinde.',
    source: 'Elaine (transferência dos papéis para planilha única)',
    startsAt: '18/01',
    ruleNote: 'Sem desconto em %: 10% sobre R$ 1.500 compromete a margem.',
    tone: 'green',
  },
  {
    id: 'fila-4',
    number: '04',
    name: 'Contato antigo',
    audience: 'Contatos em Follow 1 sem histórico claro de proposta ou festa.',
    offer: 'Nenhuma oferta na primeira mensagem — apenas validação de interesse.',
    source: 'Base Umbler (10 contatos por dia)',
    startsAt: '05/01',
    ruleNote: 'Triagem simples de "sim" ou "não" para limpar a base.',
    tone: 'neutral',
  },
];

export const regraGrupos: RuleGroup[] = [
  {
    title: 'Canal, Meta e Etiquetagem',
    items: [
      {
        number: '01',
        label: 'Número exclusivo 2200 pela Umbler',
        detail: 'Nenhum disparo em massa pelo celular pessoal ou aparelho paralelo, eliminando risco de bloqueio.',
      },
      {
        number: '02',
        label: 'Modelos de marketing aprovados na Meta',
        detail: 'Passadas 24 horas da última interação da cliente, o canal oficial exige texto previamente aprovado.',
      },
      {
        number: '03',
        label: 'Etiqueta da Juliana antes do envio',
        detail: 'Aplicar a etiqueta antes de disparar. Sem ela, a resposta cai na Lady Princess e reinicia o atendimento do zero.',
      },
      {
        number: '04',
        label: 'Conferência semanal de créditos na Umbler',
        detail: 'Validar saldo antes de cada semana. A automação já ficou de 3 a 4 dias parada por falta de crédito.',
      },
    ],
  },
  {
    title: 'Cadência, Limites e Proteção',
    items: [
      {
        number: '05',
        label: 'Máximo de 2 tentativas sem resposta',
        detail: 'Intervalo de 7 dias entre a primeira e a segunda mensagem. Sem retorno após a segunda, pausa obrigatória de 60 dias.',
      },
      {
        number: '06',
        label: 'Saída fácil em toda mensagem',
        detail: 'Encerrar sempre com "Se preferir não receber mensagens, responda SAIR." para proteger a nota de qualidade na Meta.',
      },
      {
        number: '07',
        label: 'Higienização prévia da lista',
        detail: 'Remover da cadência qualquer família que já tenha contrato ou festa confirmada para 2027.',
      },
    ],
  },
  {
    title: 'Privacidade e Postura da Marca',
    items: [
      {
        number: '08',
        label: 'Vocabulário: sempre "consultora"',
        detail: 'Nunca usar o termo "vendedora" em abordagens, áudios, roteiros ou comunicações internas/externas.',
      },
      {
        number: '09',
        label: 'Planilha única de acesso restrito',
        detail: 'Dados das crianças ficam em um único documento restrito a Elaine, Conceição, Juliana e V4. Proibido circular listas ou fotos em grupos.',
      },
    ],
  },
];

export const scriptsData: QueueScripts[] = [
  {
    id: 'fila1',
    label: 'Fila 1 · Orçamento parado',
    shortLabel: 'Fila 1 · Orçamento',
    subtitle: 'Para quem recebeu proposta desde 01/11 e ainda não fechou · Início 05/01',
    variables: ['nome', 'aniversariante'],
    messages: [
      {
        id: 'f1-m1',
        timing: '1ª Mensagem · Dia 0',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Aqui é a Juliana, da Princess House. Você pediu um orçamento para a festa da [aniversariante] e eu queria saber: a data já está definida ou vocês ainda estão escolhendo?',
        includeOptOut: true,
      },
      {
        id: 'f1-m2',
        timing: '2ª Mensagem · +7 dias sem resposta',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Passei para avisar que o valor de 2026 vale para festas de 2027 fechadas até 30/01, e a [aniversariante] ainda pode trazer uma convidada a mais por nossa conta. Quer que eu refaça a proposta com essa condição?',
        includeOptOut: true,
      },
    ],
  },
  {
    id: 'fila2',
    label: 'Fila 2 · Já fez festa',
    shortLabel: 'Fila 2 · Já fez festa',
    subtitle: 'Clientes antigas com aniversário daqui a 2 meses · Início 11/01',
    variables: ['nome', 'aniversariante', 'mes_ano'],
    ruleAlert: 'Após 30/01, substituir a condição da segunda mensagem pelo brinde vigente do mês.',
    messages: [
      {
        id: 'f2-m1',
        timing: '1ª Mensagem · Dia 0',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Aqui é a Juliana, da Princess House. A festa da [aniversariante] com a gente foi em [mês e ano], e o aniversário dela já está chegando de novo. Vocês já pensaram em como vão comemorar este ano?',
        includeOptOut: true,
      },
      {
        id: 'f2-m2',
        timing: '2ª Mensagem · +7 dias sem resposta',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Para quem já é cliente, seguramos o valor de 2026 até 30/01, com uma convidada a mais. Posso te mostrar uma ideia diferente da última festa?',
        includeOptOut: true,
        note: 'Válido para fechamentos até 30/01. Depois dessa data, usar o brinde do mês.',
      },
    ],
  },
  {
    id: 'fila3',
    label: 'Fila 3 · Convidada',
    shortLabel: 'Fila 3 · Convidada',
    subtitle: 'Esteve em festa de amiga em 2026 · Aniversário em 2 meses · Início 18/01',
    variables: ['nome', 'convidada'],
    ruleAlert:
      'Regra crítica de abordagem: nunca escrever "vi que o aniversário dela é em março". A mãe pode estranhar a casa ter esse dado.',
    messages: [
      {
        id: 'f3-m1',
        timing: '1ª Mensagem · Dia 0',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Aqui é a Juliana, da Princess House. A [convidada] esteve com a gente na festa de uma amiga. Ela gostou do dia aqui? Se o aniversário dela estiver chegando, tenho uma opção de segunda a quinta que fica ótima para um grupo pequeno. Quer que eu te conte?',
        includeOptOut: true,
      },
      {
        id: 'f3-m2',
        timing: '2ª Mensagem · +7 dias sem resposta',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Ficou alguma dúvida sobre a festa da [convidada]? Se quiser, vocês podem vir conhecer o espaço com calma, sem compromisso. Prefere durante a semana ou no sábado?',
        includeOptOut: true,
      },
    ],
  },
  {
    id: 'fila4',
    label: 'Fila 4 · Contato antigo',
    shortLabel: 'Fila 4 · Contato antigo',
    subtitle: 'Contatos em Follow 1 sem histórico claro · 10 disparos/dia · Início 05/01',
    variables: ['nome'],
    messages: [
      {
        id: 'f4-m1',
        timing: 'Mensagem Única · Triagem',
        templateType: 'Modelo Marketing Meta',
        body: 'Oi, [nome]! Aqui é a Juliana, da Princess House. Você falou com a gente há um tempo sobre festa de aniversário. Ainda faz sentido para este ano? Pode responder só “sim” ou “não” que eu já me organizo aqui.',
        includeOptOut: true,
      },
    ],
  },
  {
    id: 'status',
    label: 'Status do WhatsApp',
    shortLabel: 'Status WhatsApp',
    subtitle: 'Publicação recorrente no Status do número oficial até 30/01',
    variables: [],
    messages: [
      {
        id: 'status-m1',
        timing: 'Publicação de Status · Até 30/01',
        templateType: 'Texto de Apoio',
        body: 'Valor de 2026 para festas em 2027, só até 30/01. E mais uma convidada por nossa conta. Me chama que eu te mostro as datas.',
        includeOptOut: false,
      },
    ],
  },
];

export const atendimentoPassos: AttendanceStep[] = [
  {
    step: '01',
    title: 'Responder em até 15 minutos',
    meta: 'Seg–Sex 9h às 18h · Sáb 9h às 16h',
    description: 'Meta sugerida para medição a partir de janeiro, garantindo resposta quente enquanto a mãe está com o celular na mão.',
  },
  {
    step: '02',
    title: 'Ler o resumo da Lady Princess',
    meta: 'Zero repetição',
    description: 'Conferir tudo que a cliente já informou antes de escrever a primeira linha, evitando repetir perguntas já respondidas.',
  },
  {
    step: '03',
    title: 'Confirmar data e número de meninas',
    meta: 'Qualificação essencial',
    description: 'Com essas duas informações definidas, já é possível indicar com segurança o pacote adequado sem dispersar a conversa.',
  },
  {
    step: '04',
    title: 'Apresentar uma opção, não três',
    meta: 'Foco no Prime (30% margem)',
    description: 'Explicar por que o pacote escolhido combina com a aniversariante, detalhar o que está incluso e informar o valor de forma clara.',
  },
  {
    step: '05',
    title: 'Convidar para visitar antes de baixar preço',
    meta: 'Presencial ou vídeo ao vivo',
    description: 'Oferecer dois horários fechados de visita. Para quem não puder ir até a casa, oferecer tour ao vivo por vídeo.',
  },
  {
    step: '06',
    title: 'Pedir o fechamento na conversa',
    meta: 'Contrato imediato',
    description: 'Perguntar objetivamente: "Posso reservar o dia [data] para a [aniversariante]?" Com o sim, enviar o formulário do contrato no mesmo atendimento.',
  },
];

export const retomadasPosOrcamento: FollowUpItem[] = [
  {
    when: 'Dia seguinte',
    asset: 'Vídeo curto do espaço (sem crianças)',
    text: 'Separei um vídeo curtinho do espaço para você mostrar para a [aniversariante]. O que ela achou?',
  },
  {
    when: '3 dias depois',
    asset: 'Convite objetivo para visita',
    text: 'Tenho quinta às 15h ou sábado às 10h para vocês conhecerem a casa. Qual fica melhor?',
  },
  {
    when: '7 dias depois',
    asset: 'Lembrete de prazo (30/01)',
    text: 'O valor de 2026 vale até 30/01. Quer que eu confira se o dia [data] ainda está livre?',
  },
  {
    when: '14 dias depois',
    asset: 'Encerramento gentil de fila',
    text: 'Vou encerrar por aqui para não te incomodar. Se a festa voltar aos planos, é só me chamar.',
  },
];

export const objecoesData: ObjectionItem[] = [
  {
    objection: '“Está caro.”',
    response:
      'Entendo. Você está comparando com buffet ou com outro spa? Aqui já entram buffet, mesa decorada, fotos e lembrancinha. Se quiser, vejo também uma opção de segunda a quinta.',
  },
  {
    objection: '“Vou falar com meu marido.”',
    response:
      'Claro! Quer que eu mande um resumo com o valor e o que está incluso, para você encaminhar? Te chamo amanhã à tarde, pode ser?',
  },
  {
    objection: '“Ainda não sei a data.”',
    response:
      'Sem problema. Em que mês é o aniversário? Já te digo como está a agenda.',
  },
  {
    objection: '“As amigas viajam nas férias.”',
    response:
      'Acontece muito. Muitas famílias comemoram antes ou depois. Quer ver uma data em junho ou agosto?',
  },
  {
    objection: '“Achei mais barato.”',
    response:
      'Pode acontecer. A nossa casa é própria e só faz esse tipo de festa há 9 anos. Vem conhecer antes de decidir? Tenho quinta ou sábado.',
  },
];

export const resumoDiarioTemplate = `Resumo de [data]
Enviadas: __ | Responderam: __ | Orçamentos: __ | Visitas marcadas: __ | Fechadas: __ (R$ __)
Objeção que mais apareceu: preço, data, distância, vai pensar ou sumiu`;

export const umblerTags = [
  { tag: 'orçamento', desc: 'Fila 1 · Orçamento parado' },
  { tag: 'cliente', desc: 'Fila 2 · Já fez festa' },
  { tag: 'convidada', desc: 'Fila 3 · Convidada 2026' },
  { tag: 'antigo', desc: 'Fila 4 · Follow 1 antigo' },
];

export const cronogramaData: TimelineRow[] = [
  {
    dueDate: '30/12',
    deliverable: 'Verificar se a Meta aprovou os modelos enviados em 08/12 (saudação, pré-atendimento e follow-up)',
    owner: 'V4',
  },
  {
    dueDate: '04/01',
    deliverable: 'Cadastrar os novos textos deste briefing para aprovação da Meta',
    owner: 'V4',
  },
  {
    dueDate: '04/01',
    deliverable: 'Confirmar a condição final da fila 3: valor fechado de segunda a quinta ou brinde',
    owner: 'Elaine',
  },
  {
    dueDate: '05/01',
    deliverable: 'Etiquetar quem recebeu orçamento desde 01/11 e iniciar disparos das filas 1 e 4',
    owner: 'Juliana',
  },
  {
    dueDate: '08/01',
    deliverable: 'Entregar a lista de quem já fez festa, com mês de aniversário da criança',
    owner: 'Conceição',
  },
  {
    dueDate: '08/01',
    deliverable: 'Complementar lista de clientes antigas (de julho em diante) com mês de aniversário',
    owner: 'Elaine',
  },
  {
    dueDate: '11/01',
    deliverable: 'Iniciar a fila 2 priorizando as aniversariantes de março',
    owner: 'Juliana',
  },
  {
    dueDate: '15/01',
    deliverable: 'Entregar planilha das convidadas, começando pelas aniversariantes de março e abril',
    owner: 'Elaine',
  },
  {
    dueDate: '15/01',
    deliverable: 'Primeira leitura dos números (regra das 100 mensagens) e ajuste fino dos textos',
    owner: 'Todos',
  },
  {
    dueDate: '18/01',
    deliverable: 'Iniciar disparos da fila 3 (convidadas)',
    owner: 'Juliana',
  },
  {
    dueDate: '30/01',
    deliverable: 'Encerramento da condição especial com valor de 2026',
    owner: 'Todos',
  },
];

export const continuidadeData = [
  {
    month: 'Fevereiro',
    action: 'Campanha perto das escolas',
    detail: 'Ativação com criativos focados em presença de marca na volta às aulas.',
  },
  {
    month: 'Março',
    action: 'Brinde de Páscoa',
    detail: 'Ovo de Páscoa como incentivo para contratos fechados dentro do mês.',
  },
  {
    month: 'Maio',
    action: 'Dia das Mães',
    detail: 'Day spa de mãe e filha para contratos fechados em maio.',
  },
  {
    month: 'Junho',
    action: 'Férias de Julho',
    detail: 'Condição antecipada em junho para fechar agendas das festas de julho.',
  },
];

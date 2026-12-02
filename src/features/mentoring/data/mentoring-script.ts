export type SessionDuration = 30 | 60

export interface ScriptBlock {
  id: string
  title: string
  minutes: Record<SessionDuration, number>
  description: string
  questions: string[]
}

export interface SessionScript {
  id: 'first-session' | 'follow-up'
  title: string
  description: string
  blocks: ScriptBlock[]
}

export interface MenuTopic {
  id: string
  title: string
  questions: string[]
}

export const sessionDurations: SessionDuration[] = [30, 60]

export const scriptHelp = {
  check: 'Marque os blocos durante a conversa. Fica fácil ver onde vocês estão e quanto falta.',
  questions: 'As perguntas de cada bloco servem para currículo, estudo, projeto ou carreira.',
  copy: 'Copie e mande junto com o convite. Assim a outra pessoa chega preparada.',
} as const

export const scripts: [SessionScript, ...SessionScript[]] = [
  {
    id: 'first-session',
    title: 'Primeira sessão',
    description:
      'Para o primeiro encontro, quando vocês ainda estão se conhecendo. Se for uma conversa única, use este roteiro: o último bloco vira o fechamento da conversa.',
    blocks: [
      {
        id: 'opening',
        title: 'Abertura e quebra-gelo',
        minutes: { 60: 5, 30: 3 },
        description:
          'Cumprimente, agradeça o tempo e combine quanto a conversa vai durar. Diga que não existe pergunta boba.',
        questions: ['Como está o seu dia até agora?', 'O que fez você querer esta conversa?'],
      },
      {
        id: 'paths',
        title: 'Trajetórias',
        minutes: { 60: 15, 30: 7 },
        description:
          'Os dois contam como chegaram até aqui. Quem mentora fala também do que deu errado, não só do que deu certo.',
        questions: [
          'Como você chegou até a programação?',
          'O que foi mais difícil no caminho até agora?',
          'Que parte da sua história você quer que eu conheça?',
        ],
      },
      {
        id: 'current-moment',
        title: 'Momento atual e objetivo',
        minutes: { 60: 15, 30: 7 },
        description:
          'Entenda onde a pessoa está hoje e aonde ela quer chegar. Ajude a deixar o objetivo pequeno e concreto.',
        questions: [
          'O que você está estudando ou fazendo agora?',
          'Onde você quer estar daqui a três meses?',
          'Como saberíamos, daqui a duas semanas, que deu certo?',
        ],
      },
      {
        id: 'first-help',
        title: 'Primeira ajuda concreta',
        minutes: { 60: 15, 30: 8 },
        description:
          'Escolham uma dúvida ou um bloqueio real e trabalhem nele juntos. Se você não souber a resposta, busquem juntos.',
        questions: [
          'O que você já tentou?',
          'Onde exatamente travou?',
          'O que você faria se não tivesse medo de errar?',
        ],
      },
      {
        id: 'next-step',
        title: 'Próximo passo (uma ação pequena)',
        minutes: { 60: 5, 30: 3 },
        description:
          'Peça para a pessoa dizer, com as palavras dela, uma única ação pequena que ela vai fazer até a próxima conversa.',
        questions: [
          'Qual é a menor ação que você consegue fazer esta semana?',
          'Quando, exatamente, você vai fazer isso?',
          'O que pode atrapalhar, e o que você faz se isso acontecer?',
        ],
      },
      {
        id: 'agreement',
        title: 'Combinado: vamos continuar? Como?',
        minutes: { 60: 5, 30: 2 },
        description:
          'Decidam juntos se vão continuar e, se sim, com que frequência e por qual canal. Numa conversa única, use este tempo para fechar e agradecer.',
        questions: [
          'Faz sentido a gente conversar de novo?',
          'Qual frequência e qual canal funcionam para você?',
          'O que você leva desta conversa?',
        ],
      },
    ],
  },
  {
    id: 'follow-up',
    title: 'Acompanhamento',
    description: 'Para as conversas seguintes, quando vocês já se conhecem. Quem é mentorado traz o tema do dia.',
    blocks: [
      {
        id: 'check-in',
        title: 'Check-in: como você está',
        minutes: { 60: 5, 30: 3 },
        description:
          'Antes do conteúdo, pergunte como a pessoa está. Cansaço e ansiedade mudam o que dá para fazer hoje.',
        questions: [
          'Como você está de verdade esta semana?',
          'Aconteceu alguma coisa importante desde a última conversa?',
        ],
      },
      {
        id: 'review',
        title: 'Revisão do próximo passo anterior',
        minutes: { 60: 10, 30: 5 },
        description:
          'Revisem a ação combinada na última conversa. Se ela não aconteceu, entendam o motivo sem julgamento.',
        questions: [
          'Como foi com o passo que você combinou?',
          'O que ajudou e o que atrapalhou?',
          'O que você aprendeu com isso?',
        ],
      },
      {
        id: 'topic-of-the-day',
        title: 'Tema do dia (o mentorado traz)',
        minutes: { 60: 30, 30: 15 },
        description:
          'Quem é mentorado escolhe o tema. Faça mais perguntas do que dá respostas e conte o que funcionou para você quando fizer sentido.',
        questions: [
          'O que você quer resolver hoje?',
          'O que você já tentou?',
          'Onde exatamente travou?',
          'Que opções você enxerga agora?',
        ],
      },
      {
        id: 'next-step',
        title: 'Próximo passo (uma ação pequena)',
        minutes: { 60: 10, 30: 5 },
        description: 'Fechem uma única ação pequena, com data. É melhor uma ação feita do que três planejadas.',
        questions: [
          'Qual é a menor ação que você consegue fazer até a próxima conversa?',
          'Como saberíamos, daqui a duas semanas, que deu certo?',
          'Do que você precisa para isso acontecer?',
        ],
      },
      {
        id: 'feedback',
        title: 'Feedback da própria sessão',
        minutes: { 60: 5, 30: 2 },
        description: 'Perguntem um ao outro como foi a conversa. Ajustem o formato antes que ele deixe de funcionar.',
        questions: ['O que funcionou hoje?', 'O que você quer mudar na próxima conversa?'],
      },
    ],
  },
]

export const topicMenu: MenuTopic[] = [
  {
    id: 'study-routine',
    title: 'Rotina de estudos',
    questions: [
      'Como é uma semana normal de estudos para você hoje?',
      'Em que horário você rende mais?',
      'O que costuma tirar você da rotina?',
    ],
  },
  {
    id: 'set-goal',
    title: 'Definir um objetivo',
    questions: [
      'O que você quer conseguir nos próximos três meses?',
      'Por que isso é importante para você?',
      'Qual seria o primeiro sinal de que você está no caminho certo?',
    ],
  },
  {
    id: 'ask-for-help',
    title: 'Como pedir ajuda',
    questions: [
      'Quanto tempo você costuma ficar travado antes de pedir ajuda?',
      'O que você sente quando precisa perguntar algo?',
      'Como você descreveria o seu último bloqueio para alguém?',
    ],
  },
  {
    id: 'portfolio-and-projects',
    title: 'Portfólio e projetos',
    questions: [
      'Que projeto você gostaria de mostrar para alguém?',
      'O que impede você de começar ou terminar um projeto?',
      'Que problema do seu dia a dia daria um bom projeto?',
    ],
  },
  {
    id: 'impostor-syndrome',
    title: 'Síndrome do impostor',
    questions: [
      'Em que situações você sente que não sabe o suficiente?',
      'O que você sabe hoje que não sabia há seis meses?',
      'Com quem você está se comparando?',
    ],
  },
  {
    id: 'network',
    title: 'Rede de contatos',
    questions: [
      'Com quem da área você conversa hoje?',
      'Que comunidade ou evento você gostaria de conhecer?',
      'Como você poderia ajudar alguém que está um passo atrás de você?',
    ],
  },
  {
    id: 'pace-and-rest',
    title: 'Ritmo e descanso',
    questions: [
      'Como está o seu sono e o seu cansaço?',
      'Quando foi a última vez que você parou sem culpa?',
      'Que ritmo de estudo você consegue manter por meses, não só por uma semana?',
    ],
  },
]

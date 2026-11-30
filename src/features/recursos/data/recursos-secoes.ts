import type { Secao } from '@/types/conteudo'

export const secoesRecursos: Secao[] = [
  {
    titulo: 'Trilhas e Roadmaps',
    intro: 'Guias para entender o que estudar e em qual ordem.',
    blocos: [
      {
        recursos: [
          'roadmap-sh',
          'trilha-info',
          'techguide-sh',
        ],
      },
      { dica: 'tip', texto: 'Use os roadmaps como bússola, não como checklist. Foque em uma coisa de cada vez!' },
    ],
  },
  {
    titulo: 'Repositórios e Materiais',
    intro: 'Conteúdos abertos e colaborativos para aprender.',
    blocos: [
      {
        recursos: [
          '4noobs',
          'learn-x-in-y-minutes',
          'padroes-de-projeto-para-front-end',
        ],
      },
    ],
  },
  {
    titulo: 'Modelos e Templates',
    intro: 'Recursos prontos para usar em seus projetos e currículo.',
    blocos: [
      {
        recursos: [
          'modelo-de-curriculo-para-devs',
          'readme-templates',
          'acervo-de-figmas-para-praticar-front-end',
        ],
      },
      { dica: 'insight', texto: 'Um bom README faz toda a diferença no seu portfólio. Dedique tempo para documentar bem seus projetos!' },
    ],
  },
  {
    titulo: 'Ferramentas Úteis',
    intro: 'Ferramentas online para ajudar no dia a dia do desenvolvedor.',
    blocos: [
      {
        recursos: [
          'mermaid-live-editor',
          'excalidraw',
          'tldraw',
          'carbon',
        ],
      },
    ],
  },
  {
    titulo: 'Cursos e Plataformas',
    intro: 'Plataformas com cursos gratuitos de alta qualidade.',
    blocos: [
      {
        recursos: [
          'cs50-harvard',
          'scylladb-university',
          'the-last-algorithms-course-you-ll-need',
          'introduction-to-mongodb',
        ],
      },
      { dica: 'warning', texto: 'O CS50 de Harvard é considerado um dos melhores cursos introdutórios do mundo. Vale muito a pena!' },
    ],
  },
  {
    titulo: 'Leituras Essenciais',
    intro: 'Materiais de leitura para aprofundar seus conhecimentos.',
    blocos: [
      {
        recursos: [
          'conventional-commits',
          'refactoring-guru',
          'functional-light-js',
        ],
      },
    ],
  },
  {
    titulo: 'Desafios e Prática',
    intro: 'Plataformas para praticar e testar suas habilidades.',
    blocos: [
      {
        recursos: [
          'codewars',
          'exercism',
          'project-based-learning',
          'desafios',
          'backend-challenges',
        ],
      },
      { dica: 'insight', texto: 'A prática constante é o que diferencia um bom desenvolvedor. Reserve tempo todo dia para resolver pelo menos um desafio!' },
    ],
  },
]

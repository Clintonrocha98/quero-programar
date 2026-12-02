import type { Section } from '@/types/content'

export const resourceSections: Section[] = [
  {
    title: 'Trilhas e Roadmaps',
    intro: 'Guias para entender o que estudar e em qual ordem.',
    blocks: [
      {
        resources: ['roadmap-sh', 'trilha-info', 'techguide-sh'],
      },
      { tip: 'tip', text: 'Use os roadmaps como bússola, não como checklist. Foque em uma coisa de cada vez!' },
    ],
  },
  {
    title: 'Repositórios e Materiais',
    intro: 'Conteúdos abertos e colaborativos para aprender.',
    blocks: [
      {
        resources: ['4noobs', 'learn-x-in-y-minutes', 'padroes-de-projeto-para-front-end'],
      },
    ],
  },
  {
    title: 'Modelos e Templates',
    intro: 'Recursos prontos para usar em seus projetos e currículo.',
    blocks: [
      {
        resources: ['modelo-de-curriculo-para-devs', 'readme-templates', 'acervo-de-figmas-para-praticar-front-end'],
      },
      {
        tip: 'insight',
        text: 'Um bom README faz toda a diferença no seu portfólio. Dedique tempo para documentar bem seus projetos!',
      },
    ],
  },
  {
    title: 'Ferramentas Úteis',
    intro: 'Ferramentas online para ajudar no dia a dia do desenvolvedor.',
    blocks: [
      {
        resources: ['mermaid-live-editor', 'excalidraw', 'tldraw', 'carbon'],
      },
    ],
  },
  {
    title: 'Cursos e Plataformas',
    intro: 'Plataformas com cursos gratuitos de alta qualidade.',
    blocks: [
      {
        resources: [
          'cs50-harvard',
          'scylladb-university',
          'the-last-algorithms-course-you-ll-need',
          'introduction-to-mongodb',
        ],
      },
      {
        tip: 'warning',
        text: 'O CS50 de Harvard é considerado um dos melhores cursos introdutórios do mundo. Vale muito a pena!',
      },
    ],
  },
  {
    title: 'Leituras Essenciais',
    intro: 'Materiais de leitura para aprofundar seus conhecimentos.',
    blocks: [
      {
        resources: ['conventional-commits', 'refactoring-guru', 'functional-light-js'],
      },
    ],
  },
  {
    title: 'Desafios e Prática',
    intro: 'Plataformas para praticar e testar suas habilidades.',
    blocks: [
      {
        resources: ['codewars', 'exercism', 'project-based-learning', 'desafios', 'backend-challenges'],
      },
      {
        tip: 'insight',
        text: 'A prática constante é o que diferencia um bom desenvolvedor. Reserve tempo todo dia para resolver pelo menos um desafio!',
      },
    ],
  },
]

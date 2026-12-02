import type { Section } from '@/types/content'

export const cssSections: Section[] = [
  {
    title: 'Primeiros Passos',
    level: 'beginner',
    intro: 'Comece aqui se você está aprendendo CSS pela primeira vez.',
    blocks: [
      {
        resources: [
          'css4noobs',
          {
            resource: 'html-css-modulo-1-curso-em-video',
            why: 'Primeiro módulo do curso de HTML e CSS do Guanabara.',
          },
          { resource: 'html-css-modulo-2-curso-em-video', why: 'Continuação do curso com conceitos intermediários.' },
        ],
      },
      { tip: 'tip', text: 'HTML e CSS andam juntos! Aprenda os dois de forma integrada para ter uma base sólida.' },
    ],
  },
  {
    title: 'Documentação e Referências',
    level: 'intermediate',
    blocks: [
      {
        resources: ['aprenda-a-estilizar-html-utilizando-css-mdn', 'css-w3schools', 'css-tutorial-geeksforgeeks'],
      },
    ],
  },
  {
    title: 'Pratique e Teste',
    level: 'intermediate',
    blocks: [
      {
        resources: [
          'css-quiz-w3schools',
          'css-exercicios-w3schools',
          'css-quiz-github',
          'css-quiz-set-1-geeksforgeeks',
          'css-quiz-set-2-geeksforgeeks',
          'css-quiz-set-3-geeksforgeeks',
        ],
      },
    ],
  },
  {
    title: 'Avançando nos Estudos',
    level: 'advanced',
    blocks: [
      {
        resources: ['html-css-modulo-3-curso-em-video', 'html-css-modulo-4-curso-em-video'],
      },
      {
        tip: 'insight',
        text: 'Depois de dominar CSS básico, explore Flexbox e Grid. São essenciais para layouts modernos e responsivos!',
      },
    ],
  },
]

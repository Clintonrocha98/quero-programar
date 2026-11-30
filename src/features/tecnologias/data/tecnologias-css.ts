import type { Secao } from '@/types/conteudo'

export const secoesCss: Secao[] = [
  {
    titulo: 'Primeiros Passos',
    nivel: 'beginner',
    intro: 'Comece aqui se você está aprendendo CSS pela primeira vez.',
    blocos: [
      {
        recursos: [
          'css4noobs',
          { recurso: 'html-css-modulo-1-curso-em-video', porque: 'Primeiro módulo do curso de HTML e CSS do Guanabara.' },
          { recurso: 'html-css-modulo-2-curso-em-video', porque: 'Continuação do curso com conceitos intermediários.' },
        ],
      },
      { dica: 'tip', texto: 'HTML e CSS andam juntos! Aprenda os dois de forma integrada para ter uma base sólida.' },
    ],
  },
  {
    titulo: 'Documentação e Referências',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'aprenda-a-estilizar-html-utilizando-css-mdn',
          'css-w3schools',
          'css-tutorial-geeksforgeeks',
        ],
      },
    ],
  },
  {
    titulo: 'Pratique e Teste',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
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
    titulo: 'Avançando nos Estudos',
    nivel: 'advanced',
    blocos: [
      {
        recursos: [
          'html-css-modulo-3-curso-em-video',
          'html-css-modulo-4-curso-em-video',
        ],
      },
      { dica: 'insight', texto: 'Depois de dominar CSS básico, explore Flexbox e Grid. São essenciais para layouts modernos e responsivos!' },
    ],
  },
]

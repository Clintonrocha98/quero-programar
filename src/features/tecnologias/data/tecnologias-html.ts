import type { Secao } from '@/types/conteudo'

export const secoesHtml: Secao[] = [
  {
    titulo: 'Primeiros Passos',
    nivel: 'beginner',
    intro: 'Comece aqui se você nunca criou uma página web antes.',
    blocos: [
      {
        recursos: [
          'html4noobs',
          'html-css-modulo-1-curso-em-video',
        ],
      },
      { dica: 'tip', texto: 'HTML e CSS andam juntos! Esse curso ensina os dois de forma integrada, que é a melhor maneira de aprender.' },
      {
        recursos: [
          'html-css-modulo-2-curso-em-video',
        ],
      },
    ],
  },
  {
    titulo: 'Documentação e Referências',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'html-w3schools',
          'estruturando-a-web-com-html-mdn',
        ],
      },
      { dica: 'warning', texto: 'Não pule a semântica! Usar as tags corretas (header, main, article, section) melhora a acessibilidade e o SEO do seu site.' },
    ],
  },
  {
    titulo: 'Pratique e Teste',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'html-quiz-w3schools',
          'html-exercicios',
          'html-quiz-github',
          'html-tutorial-geeksforgeeks',
        ],
      },
    ],
  },
  {
    titulo: 'Continuando os Estudos',
    nivel: 'advanced',
    blocos: [
      {
        recursos: [
          'html-css-modulo-3-curso-em-video',
          'html-css-modulo-4-curso-em-video',
        ],
      },
      { dica: 'insight', texto: 'Depois de dominar HTML e CSS, o próximo passo natural é JavaScript. Volte para a página de JavaScript quando estiver pronto!' },
    ],
  },
]

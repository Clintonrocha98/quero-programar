import type { Section } from '@/types/content'

export const htmlSections: Section[] = [
  {
    title: 'Primeiros Passos',
    level: 'beginner',
    intro: 'Comece aqui se você nunca criou uma página web antes.',
    blocks: [
      {
        resources: ['html4noobs', 'html-css-modulo-1-curso-em-video'],
      },
      {
        tip: 'tip',
        text: 'HTML e CSS andam juntos! Esse curso ensina os dois de forma integrada, que é a melhor maneira de aprender.',
      },
      {
        resources: ['html-css-modulo-2-curso-em-video'],
      },
    ],
  },
  {
    title: 'Documentação e Referências',
    level: 'intermediate',
    blocks: [
      {
        resources: ['html-w3schools', 'estruturando-a-web-com-html-mdn'],
      },
      {
        tip: 'warning',
        text: 'Não pule a semântica! Usar as tags corretas (header, main, article, section) melhora a acessibilidade e o SEO do seu site.',
      },
    ],
  },
  {
    title: 'Pratique e Teste',
    level: 'intermediate',
    blocks: [
      {
        resources: ['html-quiz-w3schools', 'html-exercicios', 'html-quiz-github', 'html-tutorial-geeksforgeeks'],
      },
    ],
  },
  {
    title: 'Continuando os Estudos',
    level: 'advanced',
    blocks: [
      {
        resources: ['html-css-modulo-3-curso-em-video', 'html-css-modulo-4-curso-em-video'],
      },
      {
        tip: 'insight',
        text: 'Depois de dominar HTML e CSS, o próximo passo natural é JavaScript. Volte para a página de JavaScript quando estiver pronto!',
      },
    ],
  },
]

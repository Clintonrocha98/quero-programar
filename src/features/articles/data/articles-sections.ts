import type { Section } from '@/types/content'

export const articleSections: Section[] = [
  {
    title: 'Perfis no DEV Community',
    intro: 'Acompanhe esses desenvolvedores para conteúdos frequentes sobre tecnologia e carreira.',
    blocks: [
      {
        resources: [
          'jessilyneh',
          'leandronsp',
          '1cadumagalhaes',
          'danielhe4rt',
          'ocodista',
          'fernandakipper',
          'lixeletto',
          'cherryramatis',
          'm4rri4nne',
          'matheus-fidelis',
        ],
      },
      {
        tip: 'tip',
        text: 'Seguir desenvolvedores ativos é uma ótima forma de se manter atualizado e aprender com a experiência deles!',
      },
    ],
  },
  {
    title: 'Artigos Recomendados',
    intro: 'Leituras que vão expandir seu conhecimento técnico e de carreira.',
    blocks: [
      {
        resources: [
          'node-js-por-baixo-dos-panos-serie',
          'o-minimo-que-voce-precisa-saber-de-javascript',
          'entao-voce-quer-ser-dev',
          '12-dicas-nao-tecnicas-para-o-primeiro-emprego',
          'meus-3-tipos-preferidos-de-diagramas',
          'ddd-para-aplicacoes-web-modernas',
          'how-to-promises',
          'cupid-for-joyful-coding',
        ],
      },
      {
        tip: 'insight',
        text: 'Ler artigos técnicos regularmente é uma das melhores formas de evoluir como desenvolvedor. Reserve um tempo toda semana para isso!',
      },
    ],
  },
]

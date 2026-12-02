import type { Section } from '@/types/content'

export const phpSections: Section[] = [
  {
    title: 'Começando do Zero',
    level: 'beginner',
    blocks: [
      {
        resources: ['php4noobs', 'php4noobs-guia-introdutorio-udemy', 'basico-php-curso-em-video'],
      },
      {
        tip: 'tip',
        text: 'PHP é muito usado com WordPress. Se você quer trabalhar com sites e blogs, PHP é essencial!',
      },
    ],
  },
  {
    title: 'Orientação a Objetos',
    level: 'intermediate',
    blocks: [
      {
        resources: [
          'php-orientado-a-objetos-curso-em-video',
          'curso-de-php-orientado-a-objetos-youtube',
          'curso-de-php-youtube',
        ],
      },
    ],
  },
  {
    title: 'Boas Práticas e Padrões',
    level: 'advanced',
    blocks: [
      {
        resources: ['php-the-right-way', 'php-fig-psr', 'roadmap-php'],
      },
      {
        tip: 'insight',
        text: 'PHP moderno é muito diferente do PHP antigo. Frameworks como Laravel tornaram o desenvolvimento muito mais organizado e produtivo!',
      },
    ],
  },
]

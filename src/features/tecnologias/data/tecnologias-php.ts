import type { Secao } from '@/types/conteudo'

export const secoesPhp: Secao[] = [
  {
    titulo: 'Começando do Zero',
    nivel: 'beginner',
    blocos: [
      {
        recursos: [
          'php4noobs',
          'php4noobs-guia-introdutorio-udemy',
          'basico-php-curso-em-video',
        ],
      },
      { dica: 'tip', texto: 'PHP é muito usado com WordPress. Se você quer trabalhar com sites e blogs, PHP é essencial!' },
    ],
  },
  {
    titulo: 'Orientação a Objetos',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'php-orientado-a-objetos-curso-em-video',
          'curso-de-php-orientado-a-objetos-youtube',
          'curso-de-php-youtube',
        ],
      },
    ],
  },
  {
    titulo: 'Boas Práticas e Padrões',
    nivel: 'advanced',
    blocos: [
      {
        recursos: [
          'php-the-right-way',
          'php-fig-psr',
          'roadmap-php',
        ],
      },
      { dica: 'insight', texto: 'PHP moderno é muito diferente do PHP antigo. Frameworks como Laravel tornaram o desenvolvimento muito mais organizado e produtivo!' },
    ],
  },
]

import type { Secao } from '@/types/conteudo'

export const secoesWeb: Secao[] = [
  {
    titulo: 'Primeiros Passos',
    nivel: 'beginner',
    blocos: [
      {
        recursos: [
          'introducao-a-web-mdn',
          'aprendendo-desenvolvimento-web-mdn',
          'web-development-roadmap-geeksforgeeks',
        ],
      },
      {
        dica: 'tip',
        texto: 'Desenvolvimento web envolve HTML, CSS e JavaScript. Comece por HTML, depois CSS e por fim JavaScript!',
      },
    ],
  },
]

import type { Secao } from '@/types/conteudo'

export const secoesTypescript: Secao[] = [
  {
    titulo: 'Começando',
    nivel: 'beginner',
    blocos: [
      {
        recursos: [
          'typescript-documentacao-oficial',
          'w3schools-typescript',
        ],
      },
      { dica: 'warning', texto: 'Antes de aprender TypeScript, tenha uma boa base de JavaScript. TypeScript é uma extensão do JS!' },
    ],
  },
  {
    titulo: 'Documentação e Trilhas',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'roadmap-typescript',
          'typescript-tutorial-geeksforgeeks',
        ],
      },
      { dica: 'insight', texto: 'TypeScript é quase obrigatório em projetos React modernos. Se você quer trabalhar com frontend, invista tempo aqui!' },
    ],
  },
]

import type { Section } from '@/types/content'

export const typescriptSections: Section[] = [
  {
    title: 'Começando',
    level: 'beginner',
    blocks: [
      {
        resources: ['typescript-documentacao-oficial', 'w3schools-typescript'],
      },
      {
        tip: 'warning',
        text: 'Antes de aprender TypeScript, tenha uma boa base de JavaScript. TypeScript é uma extensão do JS!',
      },
    ],
  },
  {
    title: 'Documentação e Trilhas',
    level: 'intermediate',
    blocks: [
      {
        resources: ['roadmap-typescript', 'typescript-tutorial-geeksforgeeks'],
      },
      {
        tip: 'insight',
        text: 'TypeScript é quase obrigatório em projetos React modernos. Se você quer trabalhar com frontend, invista tempo aqui!',
      },
    ],
  },
]

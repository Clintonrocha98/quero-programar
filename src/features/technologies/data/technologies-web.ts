import type { Section } from '@/types/content'

export const webSections: Section[] = [
  {
    title: 'Primeiros Passos',
    level: 'beginner',
    blocks: [
      {
        resources: [
          'introducao-a-web-mdn',
          'aprendendo-desenvolvimento-web-mdn',
          'web-development-roadmap-geeksforgeeks',
        ],
      },
      {
        tip: 'tip',
        text: 'Desenvolvimento web envolve HTML, CSS e JavaScript. Comece por HTML, depois CSS e por fim JavaScript!',
      },
    ],
  },
]

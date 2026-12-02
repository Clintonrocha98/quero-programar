import type { Section } from '@/types/content'

export const pythonSections: Section[] = [
  {
    title: 'Começando do Zero',
    level: 'beginner',
    blocks: [
      {
        resources: ['python-mundo-1-curso-em-video', 'python-mundo-2-curso-em-video', 'python-mundo-3-curso-em-video'],
      },
      {
        tip: 'tip',
        text: 'Python é conhecida pela sintaxe limpa e legível. É uma ótima primeira linguagem para quem está começando!',
      },
    ],
  },
  {
    title: 'Documentação e Referências',
    level: 'intermediate',
    blocks: [
      {
        resources: ['documentacao-oficial-do-python', 'python-fluente', 'roadmap-python'],
      },
      {
        tip: 'warning',
        text: 'Python tem muitas áreas de atuação (web, dados, automação, IA). Escolha uma área para focar no início!',
      },
    ],
  },
  {
    title: 'Web com Python',
    level: 'advanced',
    blocks: [
      {
        resources: ['fastapi-do-zero'],
      },
      {
        tip: 'insight',
        text: 'FastAPI é um dos frameworks mais modernos e rápidos para criar APIs em Python. Se você quer trabalhar com backend, vale muito a pena aprender!',
      },
    ],
  },
]

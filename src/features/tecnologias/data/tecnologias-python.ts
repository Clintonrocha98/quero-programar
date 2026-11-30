import type { Secao } from '@/types/conteudo'

export const secoesPython: Secao[] = [
  {
    titulo: 'Começando do Zero',
    nivel: 'beginner',
    blocos: [
      {
        recursos: [
          'python-mundo-1-curso-em-video',
          'python-mundo-2-curso-em-video',
          'python-mundo-3-curso-em-video',
        ],
      },
      { dica: 'tip', texto: 'Python é conhecida pela sintaxe limpa e legível. É uma ótima primeira linguagem para quem está começando!' },
    ],
  },
  {
    titulo: 'Documentação e Referências',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'documentacao-oficial-do-python',
          'python-fluente',
          'roadmap-python',
        ],
      },
      { dica: 'warning', texto: 'Python tem muitas áreas de atuação (web, dados, automação, IA). Escolha uma área para focar no início!' },
    ],
  },
  {
    titulo: 'Web com Python',
    nivel: 'advanced',
    blocos: [
      {
        recursos: [
          'fastapi-do-zero',
        ],
      },
      { dica: 'insight', texto: 'FastAPI é um dos frameworks mais modernos e rápidos para criar APIs em Python. Se você quer trabalhar com backend, vale muito a pena aprender!' },
    ],
  },
]

import type { Section } from '@/types/content'

export const javaSections: Section[] = [
  {
    title: 'Começando do Zero',
    level: 'beginner',
    blocks: [
      {
        resources: ['java-para-iniciantes-curso-em-video', 'java4noobs', 'java-e-orientacao-a-objetos-alura'],
      },
      {
        tip: 'tip',
        text: 'Java é verboso por natureza. Não se assuste com a quantidade de código - com o tempo você se acostuma!',
      },
    ],
  },
  {
    title: 'Programação Orientada a Objetos',
    level: 'intermediate',
    blocks: [
      {
        resources: ['poo-com-java-curso-em-video', 'w3schools-java'],
      },
      {
        tip: 'warning',
        text: 'Entender POO é fundamental em Java. Não pule essa etapa - conceitos como herança, polimorfismo e encapsulamento são essenciais!',
      },
    ],
  },
  {
    title: 'Cursos Completos',
    level: 'intermediate',
    blocks: [
      {
        resources: ['java-curso-completo', 'java-intermediario', 'maratona-java-devdojo'],
      },
    ],
  },
  {
    title: 'Estruturas de Dados e Prática',
    level: 'advanced',
    blocks: [
      {
        resources: ['estrutura-de-dados-e-algoritmos-com-java', 'exercism-java-track'],
      },
      {
        tip: 'insight',
        text: 'Java é muito requisitado no mercado enterprise. Se você quer trabalhar em grandes empresas, Java é uma ótima escolha!',
      },
    ],
  },
]

import type { Secao } from '@/types/conteudo'

export const secoesJava: Secao[] = [
  {
    titulo: 'Começando do Zero',
    nivel: 'beginner',
    blocos: [
      {
        recursos: [
          'java-para-iniciantes-curso-em-video',
          'java4noobs',
          'java-e-orientacao-a-objetos-alura',
        ],
      },
      { dica: 'tip', texto: 'Java é verboso por natureza. Não se assuste com a quantidade de código - com o tempo você se acostuma!' },
    ],
  },
  {
    titulo: 'Programação Orientada a Objetos',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'poo-com-java-curso-em-video',
          'w3schools-java',
        ],
      },
      { dica: 'warning', texto: 'Entender POO é fundamental em Java. Não pule essa etapa - conceitos como herança, polimorfismo e encapsulamento são essenciais!' },
    ],
  },
  {
    titulo: 'Cursos Completos',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'java-curso-completo',
          'java-intermediario',
          'maratona-java-devdojo',
        ],
      },
    ],
  },
  {
    titulo: 'Estruturas de Dados e Prática',
    nivel: 'advanced',
    blocos: [
      {
        recursos: [
          'estrutura-de-dados-e-algoritmos-com-java',
          'exercism-java-track',
        ],
      },
      { dica: 'insight', texto: 'Java é muito requisitado no mercado enterprise. Se você quer trabalhar em grandes empresas, Java é uma ótima escolha!' },
    ],
  },
]

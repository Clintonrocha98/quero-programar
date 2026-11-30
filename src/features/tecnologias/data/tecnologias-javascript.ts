import type { Secao } from '@/types/conteudo'

export const secoesJavascript: Secao[] = [
  {
    titulo: 'Começando do Zero',
    nivel: 'beginner',
    intro: 'Se você nunca programou antes, comece por aqui. Esses recursos vão te dar uma base sólida.',
    blocos: [
      {
        recursos: [
          'javascript-curso-em-video',
        ],
      },
      { dica: 'tip', texto: 'Assista na velocidade 1.5x se já tiver noção de lógica de programação. Foque nos exercícios práticos, não apenas assista!' },
      {
        recursos: [
          'javascript4noobs',
          'javascript-para-web-jessica-felix-dia-1',
        ],
      },
    ],
  },
  {
    titulo: 'Documentação e Referências',
    nivel: 'intermediate',
    intro: 'Depois de entender o básico, use essas fontes como material de consulta diária.',
    blocos: [
      {
        recursos: [
          'mdn-javascript',
        ],
      },
      { dica: 'warning', texto: 'A MDN pode parecer técnica no começo, mas é a fonte mais confiável. Use-a como dicionário quando tiver dúvidas sobre métodos ou sintaxe.' },
      {
        recursos: [
          'w3schools-javascript',
          'primeiros-passos-com-javascript-mdn',
        ],
      },
    ],
  },
  {
    titulo: 'Roadmaps e Trilhas',
    nivel: 'tools',
    intro: 'Recursos para entender o que estudar e em qual ordem.',
    blocos: [
      {
        recursos: [
          'roadmap-sh-javascript',
        ],
      },
      { dica: 'insight', texto: 'Não tente aprender tudo de uma vez! Use o roadmap como bússola, não como checklist. Foque em um tópico por vez e pratique bastante antes de avançar.' },
    ],
  },
  {
    titulo: 'Pratique e Teste seus Conhecimentos',
    nivel: 'intermediate',
    intro: 'A melhor forma de aprender é praticando. Use esses quizzes e desafios para fixar o conteúdo.',
    blocos: [
      {
        recursos: [
          'perguntas-sobre-javascript-75-perguntas',
          'perguntas-sobre-javascript-167-perguntas',
          'javascript-tutorial-geeksforgeeks',
        ],
      },
      { dica: 'info', texto: 'Errar nos quizzes faz parte do processo! Anote os tópicos que você errou e revise-os depois.' },
    ],
  },
  {
    titulo: 'Conteúdo Avançado',
    nivel: 'advanced',
    intro: 'Para quem já domina o básico e quer entender closures, event loop, design patterns e mais.',
    blocos: [
      {
        recursos: [
          'operadores-condicoes-e-repeticoes-jessica-felix-dia-2',
          'estrutura-de-dados-jessica-felix-dia-3',
        ],
      },
      { dica: 'insight', texto: 'Dominar estruturas de dados é essencial para entrevistas técnicas em níveis Pleno/Sênior. Invista tempo aqui!' },
    ],
  },
]

import type { Secao } from '@/types/conteudo'

export const secoesGo: Secao[] = [
  {
    titulo: 'Começando do Zero',
    nivel: 'beginner',
    blocos: [
      {
        recursos: [
          'go4noobs',
          'aprenda-go-curso',
          'aprenda-go-com-testes',
        ],
      },
      { dica: 'tip', texto: 'Go é uma linguagem simples por design. Não se assuste com a falta de recursos "mágicos" - isso é intencional!' },
    ],
  },
  {
    titulo: 'Documentação e Referências',
    nivel: 'intermediate',
    blocos: [
      {
        recursos: [
          'go-documentacao-oficial',
          'go-by-example',
          'go-w3schools',
        ],
      },
    ],
  },
  {
    titulo: 'Canais e Comunidade',
    nivel: 'tools',
    blocos: [
      {
        recursos: [
          'aprenda-golang-canal',
          'huncoding-canal',
        ],
      },
    ],
  },
  {
    titulo: 'Prática e Projetos',
    nivel: 'advanced',
    blocos: [
      {
        recursos: [
          'como-implementar-uma-api-do-zero-com-golang-e-postgresql',
          'go-quiz-roadmap-sh',
        ],
      },
      { dica: 'insight', texto: 'Go é muito usado em ferramentas de DevOps (Docker, Kubernetes). Se você quer trabalhar com infraestrutura, Go é uma excelente escolha!' },
    ],
  },
]

import type { Section } from '@/types/content'

export const goSections: Section[] = [
  {
    title: 'Começando do Zero',
    level: 'beginner',
    blocks: [
      {
        resources: ['go4noobs', 'aprenda-go-curso', 'aprenda-go-com-testes'],
      },
      {
        tip: 'tip',
        text: 'Go é uma linguagem simples por design. Não se assuste com a falta de recursos "mágicos" - isso é intencional!',
      },
    ],
  },
  {
    title: 'Documentação e Referências',
    level: 'intermediate',
    blocks: [
      {
        resources: ['go-documentacao-oficial', 'go-by-example', 'go-w3schools'],
      },
    ],
  },
  {
    title: 'Canais e Comunidade',
    level: 'tools',
    blocks: [
      {
        resources: ['aprenda-golang-canal', 'huncoding-canal'],
      },
    ],
  },
  {
    title: 'Prática e Projetos',
    level: 'advanced',
    blocks: [
      {
        resources: ['como-implementar-uma-api-do-zero-com-golang-e-postgresql', 'go-quiz-roadmap-sh'],
      },
      {
        tip: 'insight',
        text: 'Go é muito usado em ferramentas de DevOps (Docker, Kubernetes). Se você quer trabalhar com infraestrutura, Go é uma excelente escolha!',
      },
    ],
  },
]

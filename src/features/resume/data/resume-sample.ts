import type { ResumeBuilderState, ResumeData, ResumeOptionalSections } from '@/features/resume/types/resume'

function createSampleResume(): ResumeData {
  return {
    header: {
      fullName: 'Seu Nome Completo',
      email: 'seu-email@gmail.com',
      phone: '(00) 00000-0000',
      linkedinUrl: 'https://linkedin.com/in/seu-usuario',
      githubUrl: 'https://github.com/seu-usuario',
    },
    summary: {
      summaryText:
        'Tenho objetivo em atuar como Desenvolvedor PHP, com experiência no planejamento técnico de novas funcionalidades, na refatoração de código legado e na definição de escopo e arquitetura de aplicações Laravel. Ao longo da minha trajetória, participei ativamente de decisões que impactam diretamente a manutenibilidade e a escalabilidade dos sistemas, sempre buscando entregar software sustentável e de fácil manutenção em equipe. Utilizo ferramentas de inteligência artificial integradas ao meu fluxo de desenvolvimento para acelerar entregas sem abrir mão da qualidade, o que me permite equilibrar velocidade e robustez técnica em cada projeto que participo.',
    },
    experiences: [
      {
        id: crypto.randomUUID(),
        company: 'Empresa de Tecnologia',
        jobTitle: 'Desenvolvedor Fullstack',
        employmentType: 'CLT',
        startDate: '2025-07',
        endDate: null,
        current: true,
        technologies: ['PHP', 'Laravel', 'Filament', 'Livewire', 'Tailwind', 'Docker'],
        blocks: [
          {
            context:
              'Atuação no desenvolvimento e evolução de uma plataforma SaaS de gestão voltada para aceleradoras de negócios, responsável por centralizar processos de mentoria, acompanhamento de startups e indicadores de performance para múltiplos clientes.',
            achievements: [
              'Participação ativa no planejamento técnico e na definição de escopo de novas funcionalidades',
              'Manutenção e evolução de módulos críticos do painel administrativo em Filament',
              'Implementação de Docker para padronização do ambiente e simplificação do deploy',
              'Refatoração contínua de código legado com cobertura de testes em Pest',
            ],
          },
        ],
      },
      {
        id: crypto.randomUUID(),
        company: 'Autônomo',
        jobTitle: 'Desenvolvedor Fullstack',
        employmentType: 'Autônomo',
        startDate: '2025-01',
        endDate: '2025-06',
        current: false,
        technologies: ['PHP', 'Laravel', 'Livewire', 'MySQL', 'Tailwind'],
        blocks: [
          {
            context:
              'Desenvolvimento de um sistema de agendamento online para uma clínica de fisioterapia, permitindo que pacientes marcassem consultas, recebessem confirmações automáticas e que a equipe administrativa gerenciasse a agenda dos profissionais em tempo real.',
            achievements: [
              'Implementei o módulo de agendamento com verificação automática de conflitos de horário',
              'Otimizei consultas ao banco de dados que reduziram o tempo de carregamento da agenda',
              'Integrei um serviço de envio de SMS para confirmação e lembrete de consultas',
            ],
          },
          {
            context:
              'Construção de uma loja virtual de pequeno porte para um cliente do setor de artesanato, com catálogo de produtos, carrinho de compras e integração com gateway de pagamento.',
            achievements: [
              'Implementei o fluxo completo de checkout, do carrinho ao pagamento',
              'Otimizei o carregamento das páginas de produto com lazy loading de imagens',
              'Integrei o gateway de pagamento para processar cartão de crédito e Pix',
            ],
          },
        ],
      },
      {
        id: crypto.randomUUID(),
        company: 'Agência de Desenvolvimento',
        jobTitle: 'Desenvolvedor Backend',
        employmentType: 'Estágio',
        startDate: '2024-03',
        endDate: '2024-12',
        current: false,
        technologies: ['PHP', 'Laravel', 'MySQL', 'Git'],
        blocks: [
          {
            context:
              'Manutenção e suporte de sites institucionais e APIs internas para clientes de diversos segmentos atendidos pela agência, com foco em correção de bugs e pequenas evoluções sob demanda.',
            achievements: [
              'Corrigi bugs reportados por clientes em sistemas Laravel já em produção',
              'Desenvolvi endpoints de API REST para integração com sites institucionais',
              'Documentei rotinas internas de deploy e configuração de ambiente',
            ],
          },
        ],
      },
    ],
    hardSkills: [
      'PHP',
      'Laravel',
      'Livewire',
      'Filament',
      'Pest',
      'PHPUnit',
      'MySQL',
      'PostgreSQL',
      'Docker',
      'Git',
      'Tailwind',
      'JavaScript',
      'TypeScript',
      'React',
    ],
    projects: [
      {
        id: crypto.randomUUID(),
        name: 'Sistema de Pagamentos',
        scope: 'Back-end',
        link: '',
        stack: ['Express', 'Typescript', 'PostgreSQL', 'Docker', 'Vitest'],
        description:
          'API que simula transferências entre usuários e lojistas, com validação de autorização externa e envio de notificações após cada transação.',
        highlights: [
          'Transações financeiras atômicas para garantir consistência mesmo em caso de falha',
          'Arquitetura em camadas separando regras de negócio, persistência e HTTP',
          'Testes de integração cobrindo os principais fluxos de transferência',
        ],
      },
      {
        id: crypto.randomUUID(),
        name: 'Encurtador de URL',
        scope: 'Fullstack',
        link: '',
        stack: ['Laravel', 'Livewire', 'MySQL', 'Docker'],
        description: 'Aplicação para encurtar URLs e acompanhar o número de cliques em cada link gerado.',
        highlights: [
          'Geração de slugs únicos com verificação de colisão',
          'Painel para acompanhar estatísticas de acesso por link',
        ],
      },
    ],
    optionalSections: {
      education: [],
      certifications: [],
      languages: [],
    },
  }
}

export const sampleResume: ResumeData = createSampleResume()

function regenerateIds(data: ResumeData): ResumeData {
  data.experiences.forEach((experience) => {
    experience.id = crypto.randomUUID()
  })

  data.projects.forEach((project) => {
    project.id = crypto.randomUUID()
  })

  const optionalSections: ResumeOptionalSections = data.optionalSections

  optionalSections.education.forEach((item) => {
    item.id = crypto.randomUUID()
  })

  optionalSections.certifications.forEach((item) => {
    item.id = crypto.randomUUID()
  })

  optionalSections.languages.forEach((item) => {
    item.id = crypto.randomUUID()
  })

  return data
}

export function sampleState(): ResumeBuilderState {
  return {
    data: regenerateIds(structuredClone(sampleResume)),
    activeOptionalSections: { education: false, certifications: false, languages: false },
  }
}

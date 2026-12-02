// scripts/lib/seo-routes.mjs imports this file in Node, without the @/ alias. Use only data and `import type`.
// The order of modules and topics is the reading path. The "Próximo" link follows this order.

export const systemDesignModules = {
  fundamentals: 'Fundamentos',
  scale: 'Escala',
  storage: 'Armazenamento',
  reliability: 'Confiabilidade',
  communication: 'Comunicação',
  architecture: 'Arquitetura',
  security: 'Segurança',
  delivery: 'Entrega',
  'complete-systems': 'Sistemas completos',
} as const

export const systemDesignLevels = {
  beginner: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
} as const

export type SystemDesignModuleId = keyof typeof systemDesignModules
export type SystemDesignLevelId = keyof typeof systemDesignLevels

export type SystemDesignTopicSlug = 'como-uma-requisicao-viaja' | 'latencia-e-throughput' | 'sincrono' | 'assincrono'

interface SystemDesignTopicEntry {
  title: string
  description: string
  module: SystemDesignModuleId
  level: SystemDesignLevelId
  prerequisites?: SystemDesignTopicSlug[]
}

export const systemDesignTopics: Record<SystemDesignTopicSlug, SystemDesignTopicEntry> = {
  'como-uma-requisicao-viaja': {
    title: 'Como uma requisição viaja',
    description:
      'O caminho de uma chamada, do clique à resposta: DNS, conexão, servidor e banco, com o tempo de cada parada.',
    module: 'fundamentals',
    level: 'beginner',
  },
  'latencia-e-throughput': {
    title: 'Latência e throughput',
    description:
      'Quanto tempo uma chamada leva e quantas o sistema aguenta por segundo. Por que a média engana e o que acontece num pico.',
    module: 'fundamentals',
    level: 'beginner',
    prerequisites: ['como-uma-requisicao-viaja'],
  },
  sincrono: {
    title: 'Síncrono',
    description:
      'Quando quem chama espera a resposta: como uma cadeia de chamadas soma latências e multiplica as chances de falha.',
    module: 'fundamentals',
    level: 'beginner',
    prerequisites: ['latencia-e-throughput'],
  },
  assincrono: {
    title: 'Assíncrono',
    description:
      'Responder antes de terminar o trabalho: o que sai do caminho da resposta, como uma fila ajuda e o que isso custa.',
    module: 'fundamentals',
    level: 'beginner',
    prerequisites: ['sincrono'],
  },
}

// When you publish a topic, remove it from this list and add it to systemDesignTopics.
export const plannedSystemDesignTopics: { title: string; module: SystemDesignModuleId }[] = [
  { title: 'Contas de guardanapo', module: 'fundamentals' },
  { title: 'Vertical vs. horizontal', module: 'scale' },
  { title: 'Load balancer', module: 'scale' },
  { title: 'Serviços stateless', module: 'scale' },
  { title: 'Cache', module: 'scale' },
  { title: 'CDN', module: 'scale' },
  { title: 'SQL vs. NoSQL', module: 'storage' },
  { title: 'Índices', module: 'storage' },
  { title: 'Replicação', module: 'storage' },
  { title: 'Sharding', module: 'storage' },
  { title: 'Transações', module: 'storage' },
  { title: 'Timeouts e retries com backoff', module: 'reliability' },
  { title: 'Observabilidade', module: 'reliability' },
  { title: 'Resposta a incidente', module: 'reliability' },
  { title: 'Redundância e failover', module: 'reliability' },
  { title: 'Rate limiting', module: 'reliability' },
  { title: 'Aceitar agora, processar depois', module: 'communication' },
  { title: 'Filas', module: 'communication' },
  { title: 'Concorrência entre workers', module: 'communication' },
  { title: 'Idempotência', module: 'communication' },
  { title: 'Falha no meio do processamento', module: 'communication' },
  { title: 'Mensagem veneno e DLQ', module: 'communication' },
  { title: 'Ordem de eventos', module: 'communication' },
  { title: 'Backfill junto com tempo real', module: 'communication' },
  { title: 'Isolamento entre tenants', module: 'communication' },
  { title: 'Pub/Sub', module: 'communication' },
  { title: 'Autenticação', module: 'security' },
  { title: 'Autorização', module: 'security' },
  { title: 'Ingestão de webhooks', module: 'complete-systems' },
  { title: 'Encurtador de URL', module: 'complete-systems' },
]

export function isSystemDesignTopic(slug: string): slug is SystemDesignTopicSlug {
  return Object.prototype.hasOwnProperty.call(systemDesignTopics, slug)
}

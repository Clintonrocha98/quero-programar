// scripts/lib/rotas-seo.mjs importa este arquivo no Node, sem o alias @/. Use só dado e `import type`.
// A ordem dos módulos e dos tópicos é o caminho de leitura: o "Próximo" segue esta ordem.

export const modulosSystemDesign = {
  fundamentos: 'Fundamentos',
  escala: 'Escala',
  armazenamento: 'Armazenamento',
  confiabilidade: 'Confiabilidade',
  comunicacao: 'Comunicação',
  arquitetura: 'Arquitetura',
  seguranca: 'Segurança',
  entrega: 'Entrega',
  'sistemas-completos': 'Sistemas completos',
} as const

export const niveisSystemDesign = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
} as const

export type IdModuloSystemDesign = keyof typeof modulosSystemDesign
export type IdNivelSystemDesign = keyof typeof niveisSystemDesign

export type SlugTopicoSystemDesign = 'como-uma-requisicao-viaja' | 'latencia-e-throughput' | 'sincrono' | 'assincrono'

interface TopicoSystemDesign {
  titulo: string
  descricao: string
  modulo: IdModuloSystemDesign
  nivel: IdNivelSystemDesign
  antes?: SlugTopicoSystemDesign[]
}

export const topicosSystemDesign: Record<SlugTopicoSystemDesign, TopicoSystemDesign> = {
  'como-uma-requisicao-viaja': {
    titulo: 'Como uma requisição viaja',
    descricao:
      'O caminho de uma chamada, do clique à resposta: DNS, conexão, load balancer, servidor e banco, com o tempo de cada parada.',
    modulo: 'fundamentos',
    nivel: 'iniciante',
  },
  'latencia-e-throughput': {
    titulo: 'Latência e throughput',
    descricao:
      'Quanto tempo uma chamada leva e quantas o sistema aguenta por segundo. Por que a média engana e o que acontece num pico.',
    modulo: 'fundamentos',
    nivel: 'iniciante',
    antes: ['como-uma-requisicao-viaja'],
  },
  sincrono: {
    titulo: 'Síncrono',
    descricao:
      'Quando quem chama espera a resposta: como uma cadeia de chamadas soma latências e multiplica as chances de falha.',
    modulo: 'fundamentos',
    nivel: 'iniciante',
    antes: ['latencia-e-throughput'],
  },
  assincrono: {
    titulo: 'Assíncrono',
    descricao:
      'Responder antes de terminar o trabalho: o que sai do caminho da resposta, como uma fila ajuda e o que isso custa.',
    modulo: 'fundamentos',
    nivel: 'iniciante',
    antes: ['sincrono'],
  },
}

// Ao publicar um tópico, tire-o desta lista e registre-o em topicosSystemDesign.
export const topicosPlanejadosSystemDesign: { titulo: string; modulo: IdModuloSystemDesign }[] = [
  { titulo: 'Contas de guardanapo', modulo: 'fundamentos' },
  { titulo: 'Vertical vs. horizontal', modulo: 'escala' },
  { titulo: 'Load balancer', modulo: 'escala' },
  { titulo: 'Serviços stateless', modulo: 'escala' },
  { titulo: 'Cache', modulo: 'escala' },
  { titulo: 'CDN', modulo: 'escala' },
  { titulo: 'SQL vs. NoSQL', modulo: 'armazenamento' },
  { titulo: 'Índices', modulo: 'armazenamento' },
  { titulo: 'Replicação', modulo: 'armazenamento' },
  { titulo: 'Sharding', modulo: 'armazenamento' },
  { titulo: 'Transações', modulo: 'armazenamento' },
  { titulo: 'Timeouts e retries com backoff', modulo: 'confiabilidade' },
  { titulo: 'Observabilidade', modulo: 'confiabilidade' },
  { titulo: 'Resposta a incidente', modulo: 'confiabilidade' },
  { titulo: 'Redundância e failover', modulo: 'confiabilidade' },
  { titulo: 'Rate limiting', modulo: 'confiabilidade' },
  { titulo: 'Aceitar agora, processar depois', modulo: 'comunicacao' },
  { titulo: 'Filas', modulo: 'comunicacao' },
  { titulo: 'Concorrência entre workers', modulo: 'comunicacao' },
  { titulo: 'Idempotência', modulo: 'comunicacao' },
  { titulo: 'Falha no meio do processamento', modulo: 'comunicacao' },
  { titulo: 'Mensagem veneno e DLQ', modulo: 'comunicacao' },
  { titulo: 'Ordem de eventos', modulo: 'comunicacao' },
  { titulo: 'Backfill junto com tempo real', modulo: 'comunicacao' },
  { titulo: 'Isolamento entre tenants', modulo: 'comunicacao' },
  { titulo: 'Pub/Sub', modulo: 'comunicacao' },
  { titulo: 'Autenticação', modulo: 'seguranca' },
  { titulo: 'Autorização', modulo: 'seguranca' },
  { titulo: 'Ingestão de webhooks', modulo: 'sistemas-completos' },
  { titulo: 'Encurtador de URL', modulo: 'sistemas-completos' },
]

export function ehTopicoSystemDesign(slug: string): slug is SlugTopicoSystemDesign {
  return Object.prototype.hasOwnProperty.call(topicosSystemDesign, slug)
}

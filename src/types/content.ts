import type { CalloutType } from '@/components/callout'
import type { Level } from '@/components/content-section'
import type { resources } from '@/data/resources'

export type MaterialKind =
  | 'curso'
  | 'leitura'
  | 'documentacao'
  | 'repositorio'
  | 'artigo'
  | 'quiz'
  | 'ferramenta'
  | 'desafio'
  | 'tutorial'
  | 'perfil'
  | 'exercicio'
  | 'modelo'
  | 'roadmap'
  | 'youtube'
  | 'recursos'

export interface Resource {
  title: string
  url: string
  kind: MaterialKind
  why: string
  author?: string
}

export type ResourceId = keyof typeof resources

export interface ResourceUsage {
  resource: ResourceId
  title?: string
  why?: string
}

export type Block = { resources: (ResourceId | ResourceUsage)[] } | { tip: CalloutType; text: string }

export interface Section {
  title: string
  level?: Level
  intro?: string
  blocks: Block[]
}

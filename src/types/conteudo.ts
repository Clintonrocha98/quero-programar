import type { CalloutType } from '@/components/callout'
import type { Nivel } from '@/components/content-section'
import type { recursos } from '@/data/recursos'

export type TipoMaterial =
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

export interface Recurso {
  titulo: string
  url: string
  tipo: TipoMaterial
  porque: string
  autor?: string
}

export type IdRecurso = keyof typeof recursos

export interface UsoRecurso {
  recurso: IdRecurso
  titulo?: string
  porque?: string
}

export type Bloco = { recursos: (IdRecurso | UsoRecurso)[] } | { dica: CalloutType; texto: string }

export interface Secao {
  titulo: string
  nivel?: Nivel
  intro?: string
  blocos: Bloco[]
}

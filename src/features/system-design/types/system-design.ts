import type { ComponentType } from 'react'
import type { IdRecurso, UsoRecurso } from '@/types/conteudo'

export type TipoEntidade = 'cliente' | 'dns' | 'balanceador' | 'servidor' | 'servico' | 'banco' | 'fila' | 'worker'

export interface Entidade {
  rotulo: string
  tipo: TipoEntidade
  g: [number, number]
}

export interface Conexao<E extends string = string> {
  de: E
  para: E
}

export interface Fluxo<E extends string = string> {
  rota: [E, E, ...E[]]
  idaEVolta?: boolean
  resposta?: true
}

export type TipoTrecho = 'requisicao' | 'resposta'

export interface Metrica {
  rotulo: string
  valor: string
}

/** Um passo guarda o estado completo da cena, não a diferença para o passo anterior. */
export interface Passo<E extends string = string, C extends string = string> {
  id: string
  curto?: string
  titulo: string
  texto: string
  visiveis: (E | C)[]
  fluxos?: Fluxo<E>[]
  rotulos?: Partial<Record<E, string>>
  metricas?: Metrica[]
}

export interface Cena<E extends string = string, C extends string = string> {
  entidades: Record<E, Entidade>
  conexoes: Record<C, Conexao<E>>
  passos: [Passo<E, C>, ...Passo<E, C>[]]
}

export type LinguagemCodigo = 'pseudocodigo' | 'typescript' | 'php' | 'python'

type LinguagemReal = Exclude<LinguagemCodigo, 'pseudocodigo'>

export type ExemploCodigo = { pseudocodigo: string } & Partial<Record<LinguagemReal, string>> &
  ({ typescript: string } | { php: string } | { python: string })

export interface Alternativa {
  texto: string
  explicacao: string
  correta?: true
}

export interface Pergunta {
  enunciado: string
  alternativas: [Alternativa, Alternativa, ...Alternativa[]]
}

export interface Objetivo {
  texto: string
  passo: number
}

type RecursoTopico = IdRecurso | UsoRecurso

export interface DadosTopico {
  minutos: number
  objetivos: Objetivo[]
  cena: Cena
  questionario: Pergunta[]
  recursos: [RecursoTopico] | [RecursoTopico, RecursoTopico] | [RecursoTopico, RecursoTopico, RecursoTopico]
}

export interface ConteudoTopico extends DadosTopico {
  Gancho: ComponentType
  Codigo: ComponentType
  MundoReal: ComponentType
  TradeOffs: ComponentType
}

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

export type TipoPasso = 'contexto' | 'tecnica' | 'problema' | 'solucao' | 'resumo'

export interface Balao {
  tipo: 'bom-saber' | 'ideia-chave'
  texto: string
}

export interface BlocoChecklist {
  forma: 'checklist'
  pontos: [string, string, ...string[]]
}

type Linhas<V> = { rotulo: string; valores: V; nota?: number }[]

interface Comparacao<V> {
  forma: 'comparacao'
  colunas: V
  linhas: Linhas<V>
  notas?: string[]
}

export type BlocoComparacao =
  Comparacao<[string, string]> | Comparacao<[string, string, string]> | Comparacao<[string, string, string, string]>

export type BlocoResumo = BlocoChecklist | BlocoComparacao

export type TomRotulo = 'alerta' | 'ok'

export type Rotulo = string | { texto: string; tom: TomRotulo }

/** Um passo guarda o estado completo da cena, não a diferença para o passo anterior. */
interface PassoBase<E extends string, C extends string> {
  id: string
  curto?: string
  titulo: string
  texto: string
  visiveis: (E | C)[]
  fluxos?: Fluxo<E>[]
  rotulos?: Partial<Record<E | C, Rotulo>>
  posicoes?: Partial<Record<E, [number, number]>>
  metricas?: Metrica[]
}

export type PassoDoTipo<T extends TipoPasso, E extends string = string, C extends string = string> = T extends 'resumo'
  ? PassoBase<E, C> & { tipo: T; blocos?: BlocoResumo[]; aSeguir?: string }
  : PassoBase<E, C> & { tipo: T; balao?: Balao }

export type Passo<E extends string = string, C extends string = string> = PassoDoTipo<TipoPasso, E, C>

export interface Cena<E extends string = string, C extends string = string> {
  entidades: Record<E, Entidade>
  conexoes: Record<C, Conexao<E>>
  passos: readonly [Passo<E, C>, ...Passo<E, C>[]]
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
  Codigo: ComponentType
  MundoReal: ComponentType
  TradeOffs: ComponentType
}

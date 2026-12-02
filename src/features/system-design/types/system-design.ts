import type { ComponentType } from 'react'
import type { ResourceId, ResourceUsage } from '@/types/content'

export type EntityKind = 'client' | 'dns' | 'load-balancer' | 'server' | 'service' | 'database' | 'queue' | 'worker'

export interface Entity {
  label: string
  kind: EntityKind
  g: [number, number]
}

export interface Connection<E extends string = string> {
  from: E
  to: E
}

export interface Flow<E extends string = string> {
  route: [E, E, ...E[]]
  roundTrip?: boolean
  response?: true
}

export type SegmentKind = 'request' | 'response'

export interface Metric {
  label: string
  value: string
}

export type StepKind = 'context' | 'technique' | 'problem' | 'solution' | 'summary'

export interface Callout {
  kind: 'good-to-know' | 'key-idea'
  text: string
}

export interface ChecklistBlock {
  shape: 'checklist'
  points: [string, string, ...string[]]
}

type Rows<V> = { label: string; values: V; note?: number }[]

interface Comparison<V> {
  shape: 'comparison'
  columns: V
  rows: Rows<V>
  notes?: string[]
}

export type ComparisonBlock =
  Comparison<[string, string]> | Comparison<[string, string, string]> | Comparison<[string, string, string, string]>

export type SummaryBlock = ChecklistBlock | ComparisonBlock

export type LabelTone = 'alert' | 'ok'

export type Label = string | { text: string; tone: LabelTone }

/** A step keeps the full state of the scene, not the difference from the previous step. */
interface StepBase<E extends string, C extends string> {
  id: string
  short?: string
  title: string
  text: string
  visible: (E | C)[]
  flows?: Flow<E>[]
  labels?: Partial<Record<E | C, Label>>
  positions?: Partial<Record<E, [number, number]>>
  metrics?: Metric[]
}

export type StepOfKind<T extends StepKind, E extends string = string, C extends string = string> = T extends 'summary'
  ? StepBase<E, C> & { kind: T; blocks?: SummaryBlock[]; upNext?: string }
  : StepBase<E, C> & { kind: T; callout?: Callout }

export type Step<E extends string = string, C extends string = string> = StepOfKind<StepKind, E, C>

export interface Scene<E extends string = string, C extends string = string> {
  entities: Record<E, Entity>
  connections: Record<C, Connection<E>>
  steps: readonly [Step<E, C>, ...Step<E, C>[]]
}

export type CodeLanguage = 'pseudocode' | 'typescript' | 'php' | 'python'

type RealLanguage = Exclude<CodeLanguage, 'pseudocode'>

export type CodeExample = { pseudocode: string } & Partial<Record<RealLanguage, string>> &
  ({ typescript: string } | { php: string } | { python: string })

export interface QuizOption {
  text: string
  explanation: string
  correct?: true
}

export interface Question {
  prompt: string
  options: [QuizOption, QuizOption, ...QuizOption[]]
}

export interface Goal {
  text: string
  step: number
}

type TopicResource = ResourceId | ResourceUsage

export interface TopicData {
  minutes: number
  goals: Goal[]
  scene: Scene
  quiz: Question[]
  resources: [TopicResource] | [TopicResource, TopicResource] | [TopicResource, TopicResource, TopicResource]
}

export interface TopicContent extends TopicData {
  Code: ComponentType
  RealWorld: ComponentType
  TradeOffs: ComponentType
}

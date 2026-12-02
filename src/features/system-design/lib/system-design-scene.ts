import type {
  Scene,
  Connection,
  Entity,
  Flow,
  Step,
  StepOfKind,
  Label,
  EntityKind,
  StepKind,
  SegmentKind,
  LabelTone,
} from '@/features/system-design/types/system-design'
import type { Point } from '@/features/system-design/lib/system-design-silhouette'

type ArcStage = 'start' | Exclude<StepKind, 'summary'> | 'end'

// The arc: context+ → technique* → (problem solution?)* → summary. `never` means the step cannot come there.
type NextStage<S extends ArcStage, T extends StepKind> = S extends 'start'
  ? T extends 'context'
    ? T
    : never
  : S extends 'end'
    ? never
    : T extends 'summary'
      ? 'end'
      : S extends 'context'
        ? T extends 'context' | 'technique' | 'problem'
          ? T
          : never
        : S extends 'technique'
          ? T extends 'technique' | 'problem'
            ? T
            : never
          : S extends 'problem'
            ? T extends 'problem' | 'solution'
              ? T
              : never
            : T extends 'problem'
              ? T
              : never

type ArcError<
  T extends readonly StepKind[],
  S extends ArcStage = 'start',
  N extends unknown[] = [unknown],
> = T extends readonly [infer A extends StepKind, ...infer R extends StepKind[]]
  ? [NextStage<S, A>] extends [never]
    ? S extends 'start'
      ? 'the first step must be a context'
      : `passo ${N['length']}: '${A}' não pode vir depois de '${S extends 'end' ? 'summary' : S}'`
    : ArcError<R, NextStage<S, A>, [...N, unknown]>
  : S extends 'end'
    ? never
    : 'the last step must be a summary'

type ValidArc<T extends readonly StepKind[]> = [ArcError<T>] extends [never] ? unknown : { arcError: ArcError<T> }

interface SceneDefinition<E extends string, C extends string, T extends readonly StepKind[]> {
  entities: Record<E, Entity>
  connections: Record<C, Connection<NoInfer<E>>>
  steps: { [I in keyof T]: StepOfKind<T[I], NoInfer<E>, NoInfer<C>> }
}

// Ids come only from the keys of `entities` and `connections`, and the order of `kind` follows the arc. An error in one of them fails tsc.
export function defineScene<E extends string, C extends string, const T extends readonly [StepKind, ...StepKind[]]>(
  scene: SceneDefinition<E, C, T> & ValidArc<T>,
): Scene {
  return scene
}

export interface StepChange {
  sign: '+' | '−'
  label: string
}

export function stepChanges(scene: Scene, index: number): StepChange[] {
  const current = scene.steps[index]
  const previous = scene.steps[index - 1]

  if (!current || !previous) {
    return []
  }

  const entities = Object.entries(scene.entities)
  const entered = entities.filter(([id]) => current.visible.includes(id) && !previous.visible.includes(id))
  const exited = entities.filter(([id]) => !current.visible.includes(id) && previous.visible.includes(id))

  return [
    ...entered.map(([, entity]) => ({ sign: '+' as const, label: entity.label })),
    ...exited.map(([, entity]) => ({ sign: '−' as const, label: entity.label })),
  ]
}

export const UNIT = 56

const ISOMETRIC_COSINE = 0.866

export function project(g: [number, number], height = 0): { x: number; y: number } {
  const [gx, gy] = g

  return {
    x: (gx - gy) * ISOMETRIC_COSINE * UNIT,
    y: (gx + gy) * 0.5 * UNIT - height * UNIT,
  }
}

/** `base` is the `y` of the label pill, below the shape. `top` is the `y` of the step pill, above it. */
export const anchorsByKind: Record<EntityKind, { base: number; top: number }> = {
  client: { base: 70, top: -72 },
  dns: { base: 56, top: -78 },
  'load-balancer': { base: 62, top: -60 },
  server: { base: 60, top: -96 },
  service: { base: 58, top: -80 },
  database: { base: 48, top: -106 },
  queue: { base: 63, top: -66 },
  worker: { base: 58, top: -80 },
}

// On desktop the camera is far and the nodes have more space between them. On a phone, this would only make the shapes smaller below the pills.
const CAMERAS = {
  far: { spacing: 1.75, side: 200, top: 260, bottom: 170 },
  near: { spacing: 1.15, side: 120, top: 180, bottom: 100 },
}

export type Camera = keyof typeof CAMERAS

/**
 * The `positions` of the step override the `g` of the entity.
 * The spacing moves the nodes apart and does not change the size of the shapes.
 */
export function positionAtStep(scene: Scene, id: string, index: number, camera: Camera): Point | undefined {
  const entity = scene.entities[id]

  if (!entity) {
    return undefined
  }

  const { spacing } = CAMERAS[camera]
  const [x, y] = scene.steps[index]?.positions?.[id] ?? entity.g
  return project([x * spacing, y * spacing])
}

export function connectionLine(scene: Scene, id: string, index: number, camera: Camera) {
  const connection = scene.connections[id]
  const from = connection && positionAtStep(scene, connection.from, index, camera)
  const to = connection && positionAtStep(scene, connection.to, index, camera)

  return from && to ? { from, to, mid: { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 } } : undefined
}

export const linePath = (from: Point, to: Point) => `M ${from.x} ${from.y} L ${to.x} ${to.y}`
export const translation = ({ x, y }: Point) => `translate(${x} ${y})`

export function sceneViewBox(scene: Scene, index: number, camera: Camera): string {
  const margin = CAMERAS[camera]
  const points = Object.keys(scene.entities).flatMap((id) => positionAtStep(scene, id, index, camera) ?? [])
  const xs = points.map((point) => point.x)
  const ys = points.map((point) => point.y)
  const minX = Math.min(...xs) - margin.side
  const minY = Math.min(...ys) - margin.top
  const width = Math.max(...xs) + margin.side - minX
  const height = Math.max(...ys) + margin.bottom - minY

  return `${minX} ${minY} ${width} ${height}`
}

export interface Segment<E extends string = string> {
  from: E
  to: E
  kind: SegmentKind
}

export function flowSegments<E extends string>(flow: Flow<E>): Segment<E>[] {
  const outbound = flow.route.slice(1).map((to, position) => [flow.route[position] ?? to, to] as const)
  const seen = new Set<string>()

  const segments = outbound.map(([from, to]): Segment<E> => {
    const isResponse = flow.response === true || seen.has(`${to}>${from}`)
    seen.add(`${from}>${to}`)

    return { from, to, kind: isResponse ? 'response' : 'request' }
  })

  if (!flow.roundTrip) {
    return segments
  }

  const inbound = [...segments].reverse().map(({ from, to }): Segment<E> => ({ from: to, to: from, kind: 'response' }))

  return [...segments, ...inbound]
}

export interface StepSegment extends Segment {
  key: string
  flow: number
}

export function stepSegments(step: Step | undefined): StepSegment[] {
  return (step?.flows ?? []).flatMap((flow, position) =>
    flowSegments(flow).map((segment, order) => ({ ...segment, flow: position, key: `${position}-${order}` })),
  )
}

export interface StepLabel {
  key: string
  target: string
  text: string
  tone?: LabelTone
}

const readLabel = (label: Label): { text: string; tone?: LabelTone } =>
  typeof label === 'string' ? { text: label } : label

const labelPair = (target: string, { text, tone }: { text: string; tone?: LabelTone }) =>
  `${target}\n${text}\n${tone ?? ''}`

/** One pill for each target, text and tone. Steps with the same label show the same pill, so it does not flash. */
export function sceneLabels(scene: Scene): StepLabel[] {
  const labels = new Map<string, StepLabel>()

  for (const step of scene.steps) {
    for (const [target, label] of Object.entries(step.labels ?? {})) {
      const pair = label && labelPair(target, readLabel(label))

      if (label && pair && !labels.has(pair)) {
        labels.set(pair, { key: `${target}-${labels.size}`, target, ...readLabel(label) })
      }
    }
  }

  return [...labels.values()]
}

export function stepLabelsAt(labels: StepLabel[], step: Step | undefined): StepLabel[] {
  return labels.filter((label) => {
    const stepLabels = step?.labels?.[label.target]
    return stepLabels !== undefined && labelPair(label.target, readLabel(stepLabels)) === labelPair(label.target, label)
  })
}

export function isAlert(step: Step, id: string): boolean {
  const label = step.labels?.[id]
  return label !== undefined && readLabel(label).tone === 'alert'
}

export function metricParts(value: string): { number: number; suffix: string } | null {
  const parts = /^(\d+)(?!\d|[.,]\d)(.*)$/.exec(value)

  return parts ? { number: Number(parts[1]), suffix: parts[2] ?? '' } : null
}

export interface Arrow {
  key: string
  from: string
  to: string
  source: { x: number; y: number }
  target: { x: number; y: number }
  angle: number
}

function arrowBetween(from: string, to: string, source: Point, target: Point): Arrow {
  return {
    key: `${from}>${to}`,
    from,
    to,
    source,
    target,
    angle: (Math.atan2(target.y - source.y, target.x - source.x) * 180) / Math.PI,
  }
}

/** Each arrow is at the target end and shows the flow direction. Without animation, the arrows are sufficient to read the step. */
export function stepArrows(scene: Scene, index: number, camera: Camera = 'far'): Arrow[] {
  const arrows = new Map<string, Arrow>()

  for (const flow of scene.steps[index]?.flows ?? []) {
    for (const { from, to } of flowSegments(flow)) {
      const key = `${from}>${to}`
      const source = positionAtStep(scene, from, index, camera)
      const target = positionAtStep(scene, to, index, camera)

      if (source && target && !arrows.has(key)) {
        arrows.set(key, arrowBetween(from, to, source, target))
      }
    }
  }

  return [...arrows.values()]
}

export function activeConnections(scene: Scene, index: number): Set<string> {
  const arrows = new Set(stepArrows(scene, index).map((arrow) => arrow.key))

  return new Set(
    Object.entries(scene.connections)
      .filter(
        ([, connection]) =>
          arrows.has(`${connection.from}>${connection.to}`) || arrows.has(`${connection.to}>${connection.from}`),
      )
      .map(([id]) => id),
  )
}

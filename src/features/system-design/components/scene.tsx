import { useEffect, useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EntityBase, OUTLINE, EntityShape, Pill } from '@/features/system-design/components/isometric-shapes'
import { SceneMetrics } from '@/features/system-design/components/scene-metrics'
import { PACKET_RADIUS, applyPillScale, useSceneMotion } from '@/features/system-design/hooks/use-scene-motion'
import { useStepShortcut } from '@/features/system-design/hooks/use-step-shortcut'
import { useSceneStep } from '@/features/system-design/hooks/use-scene-step'
import { useWideScreen } from '@/features/system-design/hooks/use-wide-screen'
import {
  UNIT,
  linePath,
  activeConnections,
  isAlert,
  anchorsByKind,
  connectionLine,
  positionAtStep,
  project,
  sceneLabels,
  stepArrows,
  translation,
  stepSegments,
  sceneViewBox,
  type Arrow,
} from '@/features/system-design/lib/system-design-scene'
import { segmentContact, pointOnLine } from '@/features/system-design/lib/system-design-silhouette'
import type { Scene as DadosCena, SegmentKind } from '@/features/system-design/types/system-design'

const GRID_WIDTH = 2 * project([1, 0]).x
const GRID_HEIGHT = UNIT
const EDGE_GAP = 8
const ARROW_TIP = 6
const ARROW_GAP = 3
const UNMEASURED_INSET = 48

function arrowTransform(arrow: Arrow, impact: number) {
  const { x, y } = pointOnLine(arrow.source, arrow.target, impact - ARROW_GAP - ARROW_TIP)
  return `translate(${x} ${y}) rotate(${arrow.angle})`
}

function attachArrows(svg: SVGSVGElement, arrows: Arrow[]) {
  arrows.forEach((arrow) => {
    const { impact } = segmentContact(svg, arrow.from, arrow.to, arrow.source, arrow.target)
    svg.querySelector(`[data-scene-arrow="${arrow.key}"]`)?.setAttribute('transform', arrowTransform(arrow, impact))
  })
}

function fitPills(svg: SVGSVGElement) {
  const frame = svg.getBoundingClientRect()
  const sceneScale = applyPillScale(svg)

  if (!sceneScale) {
    return
  }

  svg.querySelectorAll<SVGGElement>('[data-scene-label] > g').forEach((pill) => {
    pill.style.translate = ''
    const box = pill.getBoundingClientRect()
    const rightOverflow = Math.max(0, frame.left + EDGE_GAP - box.left)
    const leftOverflow = Math.max(0, box.right + EDGE_GAP - frame.right)
    pill.style.translate = `${(rightOverflow - leftOverflow) / sceneScale}px`
  })
}

const segmentColor: Record<SegmentKind, { text: string; background: string; caption: string }> = {
  request: { text: 'text-amber-accent', background: 'bg-amber-accent', caption: 'requisição' },
  response: { text: 'text-emerald-accent', background: 'bg-emerald-accent', caption: 'resposta' },
}

interface SceneProps {
  scene: DadosCena
  onFinish: () => void
}

export function Scene({ scene, onFinish }: SceneProps) {
  const ref = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const total = scene.steps.length
  const { index, goForward, goBack } = useSceneStep(total)

  const camera = useWideScreen() ? 'far' : 'near'
  const settle = () => {
    if (svgRef.current) {
      attachArrows(svgRef.current, stepArrows(scene, index, camera))
      fitPills(svgRef.current)
    }
  }
  const { paused, togglePause } = useSceneMotion(scene, index, camera, {
    scope: ref,
    onSettle: settle,
  })

  const step = scene.steps[index] ?? scene.steps[0]
  const activeIds = activeConnections(scene, index)
  const arrows = stepArrows(scene, index, camera)
  const labels = sceneLabels(scene)
  const segments = stepSegments(step).flatMap((segment) => {
    const source = positionAtStep(scene, segment.from, index, camera)
    const target = positionAtStep(scene, segment.to, index, camera)
    return source && target ? [{ ...segment, source, target }] : []
  })
  const metrics = step.metrics ?? []
  const pauseLabel = paused ? 'Retomar' : 'Pausar'
  const PauseIcon = paused ? Play : Pause
  const entitiesBackToFront = Object.entries(scene.entities).sort(([, a], [, b]) => a.g[0] + a.g[1] - (b.g[0] + b.g[1]))
  const isLast = index === total - 1

  useEffect(() => {
    if (isLast) onFinish()
  }, [isLast, onFinish])

  useLayoutEffect(() => {
    if (svgRef.current) {
      attachArrows(svgRef.current, stepArrows(scene, index, camera))
    }
  }, [scene, index, camera])

  useEffect(() => {
    const svg = svgRef.current

    if (!svg) {
      return
    }

    const observer = new ResizeObserver(() => fitPills(svg))
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])

  useStepShortcut((direction) => {
    if (direction === 1) goForward()
    else goBack()
  })

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === ' ' && event.target === event.currentTarget) {
      event.preventDefault()
      togglePause()
    }
  }

  return (
    <section
      id="cena"
      ref={ref}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Cena passo a passo. Use as setas do teclado para mudar de passo."
      className="relative h-full w-full overflow-hidden rounded-xl border border-metal-700 bg-metal-900 outline-none focus-visible:ring-2 focus-visible:ring-steel-blue"
    >
      <svg
        ref={svgRef}
        viewBox={sceneViewBox(scene, 0, camera)}
        className="h-full w-full"
        role="img"
        aria-label={step.title}
      >
        <defs>
          <pattern id="isometric-grid" width={GRID_WIDTH} height={GRID_HEIGHT} patternUnits="userSpaceOnUse">
            <path
              d={`M 0 0 L ${GRID_WIDTH} ${GRID_HEIGHT} M 0 ${GRID_HEIGHT} L ${GRID_WIDTH} 0`}
              strokeWidth={1}
              className="stroke-metal-700"
            />
          </pattern>
        </defs>
        <rect x={-4000} y={-4000} width={8000} height={8000} fill="url(#isometric-grid)" />

        {Object.keys(scene.connections).map((id) => {
          const line = connectionLine(scene, id, 0, camera)
          const active = activeIds.has(id)

          return (
            line && (
              <g key={id} data-scene-item={id}>
                <path
                  data-scene-stroke={id}
                  d={linePath(line.from, line.to)}
                  fill="none"
                  strokeWidth={active ? 3 : 2}
                  strokeDasharray={active ? undefined : '6 6'}
                  strokeLinecap="round"
                  className={cn('transition-[stroke] duration-300', active ? 'stroke-metal-100' : 'stroke-metal-600')}
                />
              </g>
            )
          )
        })}

        <g key={`pacotes-${step.id}`}>
          {segments.map((segment) => (
            <path
              key={segment.key}
              data-scene-segment={segment.key}
              d={`M ${segment.source.x} ${segment.source.y} L ${segment.target.x} ${segment.target.y}`}
              fill="none"
            />
          ))}
          {segments.map((segment) => (
            <circle
              key={segment.key}
              data-scene-packet={segment.key}
              data-type={segment.kind}
              data-segment={`${segment.from}>${segment.to}`}
              r={PACKET_RADIUS}
              opacity={0}
              fill="currentColor"
              stroke={OUTLINE}
              strokeWidth={2}
              className={segmentColor[segment.kind].text}
            />
          ))}
        </g>

        {entitiesBackToFront.map(([id, entity]) => {
          const position = positionAtStep(scene, id, 0, camera)

          return (
            <g key={id} data-scene-item={id}>
              <g data-scene-at={id} transform={position && translation(position)}>
                <EntityBase alert={isAlert(step, id)} />
                <g data-scene-node={id}>
                  <EntityShape kind={entity.kind} />
                </g>
              </g>
            </g>
          )
        })}

        {arrows.map((arrow) => (
          <polygon
            key={arrow.key}
            data-scene-arrow={arrow.key}
            points={`-6,-5 ${ARROW_TIP},0 -6,5`}
            transform={arrowTransform(
              arrow,
              Math.hypot(arrow.target.x - arrow.source.x, arrow.target.y - arrow.source.y) - UNMEASURED_INSET,
            )}
            stroke={OUTLINE}
            strokeWidth={1.5}
            strokeLinejoin="round"
            className="fill-metal-100"
          />
        ))}

        <g key={`ecos-${step.id}`}>
          {segments.map((segment) => (
            <circle
              key={segment.key}
              data-scene-echo={segment.key}
              cx={segment.target.x}
              cy={segment.target.y}
              r={16}
              opacity={0}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              className={segmentColor[segment.kind].text}
            />
          ))}
        </g>

        {Object.keys(scene.connections).map((id) => {
          const line = connectionLine(scene, id, 0, camera)

          return (
            line && (
              <g key={id} data-scene-at={id} transform={translation(line.mid)}>
                {labels
                  .filter((label) => label.target === id)
                  .map((label) => (
                    <g key={label.key} data-scene-label={id} data-scene-step-label={label.key}>
                      <Pill x={0} y={0} text={label.text} tone={label.tone} highlight />
                    </g>
                  ))}
              </g>
            )
          )
        })}

        {entitiesBackToFront.map(([id, entity]) => {
          const anchor = anchorsByKind[entity.kind]
          const position = positionAtStep(scene, id, 0, camera)

          return (
            <g key={id} data-scene-labels={id}>
              <g data-scene-at={id} transform={position && translation(position)}>
                <g data-scene-label={id}>
                  <Pill x={0} y={anchor.base} text={entity.label} />
                </g>
                {labels
                  .filter((label) => label.target === id)
                  .map((label) => (
                    <g key={label.key} data-scene-label={id} data-scene-step-label={label.key}>
                      <Pill x={0} y={anchor.top} text={label.text} tone={label.tone} highlight />
                    </g>
                  ))}
              </g>
            </g>
          )
        })}
      </svg>

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-3">
        <div className="min-w-0 lg:hidden">
          <SceneMetrics metrics={metrics} compact />
        </div>
        <div className="hidden min-w-0 lg:block">
          <SceneMetrics metrics={metrics} />
        </div>
        <button
          type="button"
          onClick={togglePause}
          aria-label={pauseLabel}
          className="pointer-events-auto ml-auto inline-flex flex-shrink-0 motion-reduce:hidden items-center justify-center gap-1.5 rounded-lg border border-metal-700 bg-metal-900/90 p-2 text-sm text-metal-200 transition-colors hover:border-metal-500 hover:text-metal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue lg:w-28 lg:px-3 lg:py-1.5"
        >
          <PauseIcon className="h-4 w-4" aria-hidden="true" />
          <span className="hidden lg:inline">{pauseLabel}</span>
        </button>
      </div>

      <ul className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-4 font-mono text-xs text-metal-400 lg:flex">
        {Object.values(segmentColor).map((color) => (
          <li key={color.caption} className="flex items-center gap-1.5">
            <span className={cn('h-2.5 w-2.5 rounded-full', color.background)} aria-hidden="true" />
            {color.caption}
          </li>
        ))}
      </ul>
    </section>
  )
}

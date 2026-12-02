import { useRef } from 'react'
import { useStateMotion } from '@/hooks/use-state-motion'
import { gsap } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { metricParts } from '@/features/system-design/lib/system-design-scene'
import type { Metric } from '@/features/system-design/types/system-design'

interface SceneMetricsProps {
  metrics: Metric[]
  compact?: boolean
}

export function SceneMetrics({ metrics, compact = false }: SceneMetricsProps) {
  const ref = useRef<HTMLUListElement>(null)
  const shownValues = useRef(new Map<string, { number: number; suffix: string }>())
  const visible = compact ? metrics.filter((metric) => metric.label === 'Total') : metrics

  useStateMotion(
    (instant) => {
      const values = ref.current?.querySelectorAll('[data-metric-value]') ?? []
      const previousValues = shownValues.current
      shownValues.current = new Map()

      visible.forEach((metric, position) => {
        const target = values[position]
        const newLabel = metricParts(metric.value)
        const shown = previousValues.get(metric.label)

        if (!target) {
          return
        }

        if (shown) {
          gsap.killTweensOf(shown)
        }

        if (instant || !newLabel || shown?.suffix !== newLabel.suffix) {
          target.textContent = metric.value
          if (newLabel) {
            shownValues.current.set(metric.label, newLabel)
          }
          return
        }

        shownValues.current.set(metric.label, shown)
        gsap.to(shown, {
          number: newLabel.number,
          duration: 0.4,
          ease: 'power2.out',
          onUpdate: () => {
            target.textContent = `${Math.round(shown.number)}${newLabel.suffix}`
          },
        })
      })
    },
    { scope: ref, dependencies: [metrics, compact] },
  )

  return (
    <ul ref={ref} className="flex flex-wrap gap-2">
      {visible.map((metric) => (
        <li
          key={metric.label}
          className={cn(
            'flex items-baseline gap-1.5 rounded-full border bg-metal-900/90 px-3 py-1 font-mono text-xs',
            metric.label === 'Total' ? 'border-amber-accent' : 'border-metal-700',
          )}
        >
          <span className="text-metal-400">{metric.label}</span>
          {/* O texto do valor é escrito pelo efeito, para a contagem não brigar com o React. */}
          <span
            data-metric-value
            className="font-semibold text-metal-100 tabular-nums"
            style={{ minWidth: `${metric.value.length}ch` }}
          />
        </li>
      ))}
    </ul>
  )
}

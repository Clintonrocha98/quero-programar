import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { Tag, type TagProps } from '@/components/ui/tag'
import { systemDesignModules, systemDesignLevels, systemDesignTopics } from '@/data/system-design'
import type { SystemDesignTopicSlug } from '@/data/system-design'
import { StepCallout } from '@/features/system-design/components/step-callout'
import { SceneMetrics } from '@/features/system-design/components/scene-metrics'
import { Goals } from '@/features/system-design/components/goals'
import { StepSummary } from '@/features/system-design/components/step-summary'
import { useSceneStep } from '@/features/system-design/hooks/use-scene-step'
import { stepChanges } from '@/features/system-design/lib/system-design-scene'
import type { TopicContent, StepKind } from '@/features/system-design/types/system-design'

const badgeByKind: Record<StepKind, { label: string; variant: TagProps['variant'] }> = {
  context: { label: 'Contexto', variant: 'default' },
  technique: { label: 'Técnica', variant: 'info' },
  problem: { label: 'Problema', variant: 'error' },
  solution: { label: 'Solução', variant: 'success' },
  summary: { label: 'Resumo', variant: 'primary' },
}

interface StepTabProps {
  slug: SystemDesignTopicSlug
  content: TopicContent
}

export function StepTab({ slug, content }: StepTabProps) {
  const { scene, goals, minutes } = content
  const meta = systemDesignTopics[slug]
  const total = scene.steps.length
  const { index } = useSceneStep(total)
  const step = scene.steps[index] ?? scene.steps[0]
  const changes = stepChanges(scene, index)

  return (
    <div className="space-y-4">
      <div className="space-y-3 lg:hidden">
        <p className="text-sm text-metal-300">{meta.description}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Tag variant="primary" size="sm">
            {systemDesignModules[meta.module]}
          </Tag>
          <Tag variant="info" size="sm">
            {systemDesignLevels[meta.level]}
          </Tag>
          <Tag variant="outline" size="sm" icon={<Clock className="h-3 w-3" aria-hidden="true" />}>
            <span className="tabular-nums">{minutes} min</span>
          </Tag>
        </div>
        {meta.prerequisites && (
          <p className="text-xs text-metal-400">
            Ajuda ter lido:{' '}
            {meta.prerequisites.map((previous, position) => (
              <span key={previous}>
                {position > 0 && ', '}
                <Link to={`/system-design/${previous}`} className="text-steel-blue-light hover:underline">
                  {systemDesignTopics[previous].title}
                </Link>
              </span>
            ))}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-xs text-metal-400">
          PASSO {index + 1} / {total}
        </p>
        <Tag variant={badgeByKind[step.kind].variant} size="sm" className="font-mono uppercase">
          {badgeByKind[step.kind].label}
        </Tag>
      </div>

      <h2 className="text-xl font-semibold leading-snug">{step.title}</h2>
      <p className="text-sm leading-relaxed text-metal-300">{step.text}</p>

      {step.kind === 'summary' ? (
        <StepSummary slug={slug} step={step} />
      ) : (
        step.callout && <StepCallout callout={step.callout} />
      )}

      {changes.length > 0 && (
        <div>
          <p className="mb-1 font-mono text-[11px] uppercase text-metal-400">O que mudou</p>
          <ul className="space-y-1 font-mono text-xs text-emerald-accent">
            {changes.map((change) => (
              <li key={change.label}>
                {change.sign} {change.label}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step.metrics && (
        <div className="lg:hidden">
          <p className="mb-1 font-mono text-[11px] uppercase text-metal-400">Métricas</p>
          <SceneMetrics metrics={step.metrics} />
        </div>
      )}

      <Goals goals={goals} totalSteps={total} className="lg:hidden" />
    </div>
  )
}

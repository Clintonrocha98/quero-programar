import { TipButton } from '@/features/resume/components/tips/tip-button'
import { BulletList } from '@/features/resume/components/inline/bullet-list'
import { InlineSelect } from '@/features/resume/components/inline/inline-select'
import { InlineTags } from '@/features/resume/components/inline/inline-tags'
import { InlineText } from '@/features/resume/components/inline/inline-text'
import { InlineTextarea } from '@/features/resume/components/inline/inline-textarea'
import { ItemControls } from '@/features/resume/components/inline/item-controls'
import { useResume } from '@/features/resume/hooks/use-resume'
import { PROJECT_SCOPES, LIMITS } from '@/features/resume/lib/resume-constants'
import type { Project } from '@/features/resume/types/resume'
import { useHoverMotion } from '@/hooks/use-hover-motion'

export interface ProjectItemProps {
  project: Project
  index: number
  total: number
}

export function ProjectItem({ project, index, total }: ProjectItemProps) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const { dispatch } = useResume()
  const hasFilledHighlight = project.highlights.some((highlight) => highlight.trim() !== '')

  return (
    <div className="group/proj relative space-y-1.5" {...revealControls}>
      <ItemControls
        onRemove={() => dispatch({ type: 'removeProject', id: project.id })}
        onMoveUp={index > 0 ? () => dispatch({ type: 'moveProject', id: project.id, direction: 'up' }) : undefined}
        onMoveDown={
          index < total - 1 ? () => dispatch({ type: 'moveProject', id: project.id, direction: 'down' }) : undefined
        }
        itemLabel="project"
        className="absolute right-0 top-0 rounded bg-white/90 opacity-0"
      />

      <div className="flex flex-wrap items-baseline gap-x-1 font-bold text-sm">
        <InlineText
          value={project.name}
          onChange={(value) => dispatch({ type: 'updateProject', id: project.id, patch: { name: value } })}
          label="Nome do projeto"
          placeholder="Nome do projeto"
          autoResize
        />
        <span className="text-neutral-400">-</span>
        <InlineSelect
          value={project.scope}
          options={PROJECT_SCOPES}
          onChange={(value) => {
            if (value === '') return
            dispatch({ type: 'updateProject', id: project.id, patch: { scope: value } })
          }}
          label="Escopo do projeto"
          className="text-sm font-bold"
        />
        <span className="text-neutral-400">-</span>
        <InlineText
          value={project.link}
          onChange={(value) => dispatch({ type: 'updateProject', id: project.id, patch: { link: value } })}
          label="Link do projeto"
          placeholder="URL do repositório/demo"
          autoResize
          className="font-normal text-xs text-neutral-500"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1 text-sm">
        <span className="font-semibold">Stack:</span>
        <InlineTags
          tags={project.stack}
          onChange={(stack) => dispatch({ type: 'updateProject', id: project.id, patch: { stack } })}
          label="Stack do projeto"
          placeholder="Nova tecnologia"
          sortable={false}
        />
      </div>

      <InlineTextarea
        value={project.description}
        onChange={(value) => dispatch({ type: 'updateProject', id: project.id, patch: { description: value } })}
        label="Descrição do projeto"
        placeholder="O que o projeto faz, em 1–3 linhas."
        className="text-sm leading-relaxed"
        suggestedMax={LIMITS.projectDescriptionMax}
      />

      <div className="flex items-center justify-between gap-2">
        <p className="font-sans text-[10px] uppercase tracking-wide text-neutral-400">Destaques</p>
        <TipButton kind="highlights" />
      </div>

      <BulletList
        items={project.highlights}
        onChange={(highlights) => dispatch({ type: 'updateProject', id: project.id, patch: { highlights } })}
        itemLabel="highlight"
        addText="adicionar destaque"
        maxPerItem={LIMITS.achievementMax}
        minItems={hasFilledHighlight ? LIMITS.highlightsMin : undefined}
        maxItems={hasFilledHighlight ? LIMITS.highlightsMax : undefined}
        placeholder="Decisão técnica ou funcionalidade que merece destaque"
      />
    </div>
  )
}

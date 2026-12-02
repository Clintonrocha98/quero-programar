import { Plus } from 'lucide-react'
import { BlockItem } from '@/features/resume/components/document/block-item'
import { InlinePeriod } from '@/features/resume/components/inline/inline-period'
import { InlineSelect } from '@/features/resume/components/inline/inline-select'
import { InlineTags } from '@/features/resume/components/inline/inline-tags'
import { InlineText } from '@/features/resume/components/inline/inline-text'
import { ItemControls } from '@/features/resume/components/inline/item-controls'
import { useResume } from '@/features/resume/hooks/use-resume'
import { EMPLOYMENT_TYPES } from '@/features/resume/lib/resume-constants'
import { experiencePeriod } from '@/features/resume/lib/resume-render'
import type { Experience } from '@/features/resume/types/resume'
import { useHoverMotion } from '@/hooks/use-hover-motion'

export interface ExperienceItemProps {
  experience: Experience
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const { dispatch, warnings } = useResume()

  const prefix = `experiences.${experience.id}.`
  const itemWarnings = warnings.filter(
    (warning) => warning.field.startsWith(prefix) && !warning.field.includes('.blocks.'),
  )
  const periodWarning = itemWarnings.some((warning) => warning.field.startsWith(`${prefix}endDate`))

  return (
    <div className="group/exp relative space-y-1.5" {...revealControls}>
      <ItemControls
        onRemove={() => dispatch({ type: 'removeExperience', id: experience.id })}
        itemLabel="experiência"
        className="absolute right-0 top-0 rounded bg-white/90 opacity-0"
      />

      <div className="flex flex-wrap items-baseline gap-x-1 font-bold text-sm">
        <InlineText
          value={experience.company}
          onChange={(value) =>
            dispatch({
              type: 'updateExperience',
              id: experience.id,
              patch: { company: value },
            })
          }
          label="Empresa"
          placeholder="Empresa"
          autoResize
        />
        <span className="text-neutral-400">-</span>
        <InlineText
          value={experience.jobTitle}
          onChange={(value) =>
            dispatch({
              type: 'updateExperience',
              id: experience.id,
              patch: { jobTitle: value },
            })
          }
          label="Cargo"
          placeholder="Cargo"
          autoResize
        />
        <InlineSelect
          value={experience.employmentType ?? ''}
          options={EMPLOYMENT_TYPES}
          onChange={(value) =>
            dispatch({
              type: 'updateExperience',
              id: experience.id,
              patch: { employmentType: value === '' ? null : value },
            })
          }
          label="Vínculo"
          placeholder="Vínculo"
          allowEmpty
          className="text-xs font-normal text-neutral-500"
        />
        <span className="text-neutral-400">-</span>
        <InlinePeriod
          startDate={experience.startDate}
          endDate={experience.endDate}
          current={experience.current}
          onChange={(values) => dispatch({ type: 'updateExperience', id: experience.id, patch: values })}
          shownText={experiencePeriod(experience)}
          warning={periodWarning}
        />
      </div>

      {itemWarnings.length > 0 && (
        <div className="space-y-0.5">
          {itemWarnings.map((warning) => (
            <p key={warning.field} className="font-sans text-[10px] text-amber-600">
              {warning.message}
            </p>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1 text-sm">
        <span className="font-semibold">Tecnologias:</span>
        <InlineTags
          tags={experience.technologies}
          onChange={(technologies) =>
            dispatch({
              type: 'updateExperience',
              id: experience.id,
              patch: { technologies },
            })
          }
          label="Tecnologias da experiência"
          placeholder="Nova tecnologia"
          sortable={false}
        />
      </div>

      <div className="space-y-3">
        {experience.blocks.map((_, blockIndex) => (
          <BlockItem key={blockIndex} experience={experience} blockIndex={blockIndex} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => dispatch({ type: 'addBlock', experienceId: experience.id })}
        title="Um bloco novo serve para descrever um contexto, cliente ou produto diferente dentro da mesma experiência."
        className="inline-flex items-center gap-1 font-sans text-xs text-neutral-400 hover:text-neutral-700"
      >
        <Plus className="h-3 w-3" />
        adicionar bloco de atuação
      </button>
    </div>
  )
}

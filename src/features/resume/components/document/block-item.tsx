import { TipButton } from '@/features/resume/components/tips/tip-button'
import { BulletList } from '@/features/resume/components/inline/bullet-list'
import { InlineTextarea } from '@/features/resume/components/inline/inline-textarea'
import { ItemControls } from '@/features/resume/components/inline/item-controls'
import { useResume } from '@/features/resume/hooks/use-resume'
import { LIMITS } from '@/features/resume/lib/resume-constants'
import type { Experience } from '@/features/resume/types/resume'
import { useHoverMotion } from '@/hooks/use-hover-motion'

export interface BlockItemProps {
  experience: Experience
  blockIndex: number
}

export function BlockItem({ experience, blockIndex }: BlockItemProps) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const { dispatch } = useResume()
  const block = experience.blocks[blockIndex]
  const canRemove = experience.blocks.length > 1

  if (!block) return null

  return (
    <div className="group/bloco relative space-y-1" {...revealControls}>
      {canRemove && (
        <ItemControls
          onRemove={() => dispatch({ type: 'removeBlock', experienceId: experience.id, blockIndex })}
          itemLabel="block"
          className="absolute right-0 top-6 rounded bg-white/90 opacity-0"
        />
      )}

      <div className="flex items-center justify-between gap-2">
        <p className="font-sans text-[10px] uppercase tracking-wide text-neutral-400">Atuação e realizações</p>
        <TipButton kind="experience" />
      </div>

      <InlineTextarea
        value={block.context}
        onChange={(value) =>
          dispatch({
            type: 'updateBlock',
            experienceId: experience.id,
            blockIndex,
            patch: { context: value },
          })
        }
        label="Contexto do bloco"
        placeholder="Descreva o cenário, o produto ou o problema em que você atuou (não as tarefas)."
        className="text-justify text-sm leading-relaxed"
        suggestedMax={LIMITS.contextMax}
      />

      <BulletList
        items={block.achievements}
        onChange={(achievements) =>
          dispatch({
            type: 'updateBlock',
            experienceId: experience.id,
            blockIndex,
            patch: { achievements },
          })
        }
        itemLabel="realização"
        addText="adicionar realização"
        maxPerItem={LIMITS.achievementMax}
        minItems={LIMITS.achievementsMin}
        maxItems={LIMITS.achievementsMax}
        placeholder="Comece com um verbo e mostre resultado + meio (ex.: Implementei X para reduzir Y)"
      />
    </div>
  )
}

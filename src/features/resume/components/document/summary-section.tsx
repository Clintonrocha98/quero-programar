import { TipButton } from '@/features/resume/components/tips/tip-button'
import { InlineTextarea } from '@/features/resume/components/inline/inline-textarea'
import { useResume } from '@/features/resume/hooks/use-resume'
import { LIMITS } from '@/features/resume/lib/resume-constants'

export function SummarySection() {
  const { state, dispatch } = useResume()

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <p className="font-sans text-[10px] uppercase tracking-wide text-neutral-400">Resumo profissional</p>
        <TipButton kind="summary" />
      </div>
      <InlineTextarea
        value={state.data.summary.summaryText}
        onChange={(value) => dispatch({ type: 'updateSummary', field: 'summaryText', value })}
        label="Resumo profissional"
        placeholder="Objetivo, principais competências, o valor que você entrega e o seu diferencial."
        className="text-justify text-sm leading-relaxed"
        suggestedMax={LIMITS.summaryTextMax}
        suggestedMin={LIMITS.summaryTextMin}
      />
    </div>
  )
}

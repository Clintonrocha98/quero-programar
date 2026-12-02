import { Plus } from 'lucide-react'
import { ExperienceItem } from '@/features/resume/components/document/experience-item'
import { useResume } from '@/features/resume/hooks/use-resume'
import { sortExperiences } from '@/features/resume/lib/resume-render'

const TITLE_CLASSES =
  'text-[0.95em] font-bold uppercase tracking-wide border-b border-neutral-300 pb-1 mb-3 text-neutral-900'

export function ExperiencesSection() {
  const { state, dispatch, warnings } = useResume()
  const experiences = sortExperiences(state.data.experiences)
  const currentWarning = warnings.find((warning) => warning.field === 'experiences.current')

  return (
    <section>
      <h2 className={TITLE_CLASSES}>Experiências Profissionais</h2>

      {currentWarning && <p className="mb-2 font-sans text-[10px] text-amber-600">{currentWarning.message}</p>}

      <p className="mb-3 font-sans text-[10px] text-neutral-400">
        As experiências são ordenadas automaticamente da mais recente para a mais antiga.
      </p>

      <div className="space-y-5">
        {experiences.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => dispatch({ type: 'addExperience' })}
        className="mt-4 inline-flex items-center gap-1 font-sans text-xs text-neutral-400 hover:text-neutral-700"
      >
        <Plus className="h-3 w-3" />
        adicionar experiência
      </button>
    </section>
  )
}

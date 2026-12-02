import { Plus } from 'lucide-react'
import { ProjectItem } from '@/features/resume/components/document/project-item'
import { useResume } from '@/features/resume/hooks/use-resume'

export function ProjectsSection() {
  const { state, dispatch } = useResume()
  const projects = state.data.projects

  return (
    <section>
      <h2 className="text-[0.95em] font-bold uppercase tracking-wide border-b border-neutral-300 pb-1 mb-3 text-neutral-900">
        Projetos
      </h2>

      <div className="space-y-5">
        {projects.map((project, index) => (
          <ProjectItem key={project.id} project={project} index={index} total={projects.length} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => dispatch({ type: 'addProject' })}
        className="mt-4 inline-flex items-center gap-1 font-sans text-xs text-neutral-400 hover:text-neutral-700"
      >
        <Plus className="h-3 w-3" />
        adicionar projeto
      </button>
    </section>
  )
}

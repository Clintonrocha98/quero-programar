import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { templateGroups, templates, type Sender } from '@/features/mentoring/data/mentoring-templates'
import type { Role } from '@/features/mentoring/data/mentoring-guides'
import { CopyableTemplate } from './copyable-template'
import { roleStyle } from './role'

type Filter = Role | 'all'

const filterOptions: { id: Filter; label: string; points: Sender[] }[] = [
  { id: 'all', label: 'Todos', points: ['mentor', 'mentee'] },
  { id: 'mentor', label: roleStyle.mentor.label, points: ['mentor'] },
  { id: 'mentee', label: roleStyle.mentee.label, points: ['mentee'] },
]

function matchesFilter(sender: Sender, filter: Filter) {
  return filter === 'all' || sender === 'both' || sender === filter
}

export function TemplateList() {
  const { hash } = useLocation()
  const [choice, setChoice] = useState<{ filter: Filter; hash: string }>({ filter: 'all', hash })

  const filter = choice.hash === hash ? choice.filter : 'all'
  const hashId = decodeURIComponent(hash.slice(1))
  const visibleCount = templates.filter((template) => matchesFilter(template.sender, filter)).length

  return (
    <div className="not-prose my-8 space-y-8">
      <div className="space-y-2">
        <div
          role="group"
          aria-label="Filtrar por quem envia"
          className="inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-metal-700 bg-metal-950/60 p-1"
        >
          {filterOptions.map((option) => {
            const active = option.id === filter

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setChoice({ filter: option.id, hash })}
                className={cn(
                  'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
                  active
                    ? 'bg-metal-800 text-metal-100 shadow-sm'
                    : 'text-metal-300 hover:bg-metal-800/60 hover:text-metal-100',
                )}
              >
                <span aria-hidden="true" className="flex -space-x-0.5">
                  {option.points.map((role) => (
                    <span
                      key={role}
                      className={cn('h-2 w-2 rounded-full ring-1 ring-metal-950', roleStyle[role].point)}
                    />
                  ))}
                </span>
                {option.label}
              </button>
            )
          })}
        </div>
        <p aria-live="polite" className="text-sm text-metal-300">
          Mostrando {visibleCount} de {templates.length}
        </p>
      </div>

      {templateGroups.map((group) => {
        const groupTemplates = templates.filter((template) => template.group === group.id)
        const groupWithoutVisible = !groupTemplates.some((template) => matchesFilter(template.sender, filter))

        return (
          <section
            key={group.id}
            hidden={groupWithoutVisible}
            aria-labelledby={`grupo-${group.id}`}
            className="space-y-4"
          >
            <div className="space-y-1">
              <h3 id={`grupo-${group.id}`} className="scroll-mt-24 text-xl font-bold text-metal-100">
                {group.title}
              </h3>
              <p className="text-sm text-metal-300">{group.description}</p>
            </div>

            <div className="space-y-4">
              {groupTemplates.map((template) => (
                <CopyableTemplate
                  key={template.id}
                  template={template}
                  hidden={!matchesFilter(template.sender, filter)}
                  initiallyOpen={template.id === hashId}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

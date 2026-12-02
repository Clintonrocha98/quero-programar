import { useState } from 'react'
import { Link, useMatch } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Info, Package, Square, SquareCheck, SquareDashed } from 'lucide-react'
import { ToggleIcon } from '@/components/ui/toggle-icon'
import { cn } from '@/lib/utils'
import { isSystemDesignTopic, systemDesignTopics, type SystemDesignModuleId } from '@/data/system-design'
import { useReadTopics } from '@/features/system-design/hooks/use-read-topics'
import { topicGroups } from '@/features/system-design/lib/system-design-catalog'

const colorByModule: Record<SystemDesignModuleId, string> = {
  fundamentals: 'text-amber-200',
  scale: 'text-green-500',
  storage: 'text-violet-400',
  reliability: 'text-blue-500',
  communication: 'text-orange-400',
  architecture: 'text-teal-500',
  security: 'text-pink-500',
  delivery: 'text-lime-600',
  'complete-systems': 'text-slate-400',
}

const topLink =
  'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-metal-300 transition-colors hover:bg-metal-900 hover:text-metal-100 hover:no-underline'

export default function SystemDesignSidebar() {
  const readSlugs = useReadTopics()
  const activeSlug = useMatch('/system-design/:topic')?.params.topic
  const activeModule = activeSlug && isSystemDesignTopic(activeSlug) ? systemDesignTopics[activeSlug].module : null

  const [open, setOpen] = useState(activeModule)
  const [previousModule, setPreviousModule] = useState(activeModule)

  if (activeModule !== previousModule) {
    setPreviousModule(activeModule)
    setOpen(activeModule)
  }

  return (
    <nav className="flex h-full flex-1 flex-col gap-5 pb-6" aria-label="Navegação de System Design">
      <div className="space-y-0.5 px-3">
        <p className="px-2 pb-3 pt-1 font-mono text-[15px] font-semibold text-metal-100">
          <span className="text-primary">~/</span>system-design
        </p>
        <Link to="/" className={topLink}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          QueroProgramar
        </Link>
        <Link to="/system-design" className={topLink}>
          <Info className="h-4 w-4" aria-hidden="true" />
          Sobre a seção
        </Link>
      </div>

      <ol className="flex-1 space-y-0.5 px-3">
        {topicGroups.map(({ module, title, published, planned }, position) => {
          const isOpen = open === module
          const empty = published.length === 0 && planned.length === 0
          const readInGroup = published.filter((slug) => readSlugs.has(slug)).length
          const number = String(position + 1).padStart(2, '0')

          return (
            <li key={module}>
              <button
                type="button"
                disabled={empty}
                aria-expanded={empty ? undefined : isOpen}
                onClick={() => setOpen(isOpen ? null : module)}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium text-metal-200 transition-colors hover:bg-metal-900 hover:text-metal-100 disabled:cursor-default disabled:text-metal-500 disabled:hover:bg-transparent"
              >
                <ToggleIcon
                  icon={ChevronRight}
                  open={isOpen}
                  degrees={90}
                  className={cn('h-3.5 w-3.5 shrink-0 text-metal-500', empty && 'invisible')}
                />
                <Package className={cn('h-4 w-4 shrink-0', colorByModule[module])} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="font-mono text-xs tabular-nums text-metal-500">{number}.</span> {title}
                </span>
                {published.length > 0 ? (
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-metal-500">
                    <span aria-hidden="true">
                      {readInGroup}/{published.length}
                    </span>
                    <span className="sr-only">
                      , {readInGroup} de {published.length} tópicos lidos
                    </span>
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-[11px] text-metal-500">em breve</span>
                )}
              </button>

              {isOpen && (
                <ul className="mb-1 ml-[15px] space-y-0.5 border-l border-metal-800 py-1 pl-2">
                  {published.map((slug) => {
                    const read = readSlugs.has(slug)
                    const Icon = read ? SquareCheck : Square

                    return (
                      <li key={slug}>
                        <Link
                          to={`/system-design/${slug}`}
                          aria-current={activeSlug === slug ? 'page' : undefined}
                          className={cn(
                            'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:no-underline',
                            activeSlug === slug
                              ? 'bg-metal-900 text-metal-100 shadow-[inset_2px_0_0_var(--primary)]'
                              : 'text-metal-400 hover:bg-metal-900 hover:text-metal-100',
                          )}
                        >
                          <Icon
                            className={cn('h-4 w-4 shrink-0', read ? 'text-emerald-accent' : 'text-metal-500')}
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{systemDesignTopics[slug].title}</span>
                          {read && <span className="sr-only">(lido)</span>}
                        </Link>
                      </li>
                    )
                  })}
                  {planned.map((plannedTopic) => (
                    <li key={plannedTopic} className="flex items-center gap-2 px-2 py-1.5 text-sm text-metal-500">
                      <SquareDashed className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="min-w-0">{plannedTopic}</span>
                      <span className="sr-only">(em breve)</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

import { useState } from 'react'
import { Check, ChevronDown, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useClipboard } from '@/hooks/use-clipboard'
import { FadeUp } from '@/components/ui/fade-up'
import { ToggleIcon } from '@/components/ui/toggle-icon'
import {
  scriptHelp,
  sessionDurations,
  scripts,
  type SessionDuration,
  type SessionScript as Roteiro,
} from '@/features/mentoring/data/mentoring-script'
import { computeRanges, formatRange, buildScriptText } from '@/features/mentoring/lib/mentoring-script'
import { ScriptTimeBar } from './script-time-bar'

const optionStyle = (active: boolean) =>
  cn(
    'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
    active ? 'bg-steel-blue text-metal-100 shadow-sm' : 'text-metal-300 hover:bg-metal-800 hover:text-metal-100',
  )

export function SessionScript() {
  const [scriptId, setScriptId] = useState<Roteiro['id']>(scripts[0].id)
  const [duration, setDuration] = useState<SessionDuration>(60)
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({})
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})
  const { copied, error, copy } = useClipboard()

  const script = scripts.find((item) => item.id === scriptId) ?? scripts[0]
  const ranges = computeRanges(script.blocks, duration)
  const checkedCount = script.blocks.filter((block) => checkedIds[block.id]).length

  const switchScript = (id: Roteiro['id']) => {
    if (id === scriptId) {
      return
    }

    setScriptId(id)
    setCheckedIds({})
    setExpandedIds({})
  }

  const toggleChecked = (id: string) => {
    setCheckedIds((previous) => ({ ...previous, [id]: !previous[id] }))
  }

  const toggleExpanded = (id: string) => {
    setExpandedIds((previous) => ({ ...previous, [id]: !previous[id] }))
  }

  return (
    <div className="not-prose my-8 rounded-lg border border-metal-700 bg-metal-900/60">
      <div className="flex flex-col gap-4 border-b border-metal-700/50 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span id="script-kind-label" className="text-sm font-medium text-metal-200">
              Escolha o tipo
            </span>
            <div
              role="group"
              aria-labelledby="script-kind-label"
              className="inline-flex w-fit rounded-lg border border-metal-700 bg-metal-950/60 p-1"
            >
              {scripts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === scriptId}
                  onClick={() => switchScript(item.id)}
                  className={optionStyle(item.id === scriptId)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span id="script-duration-label" className="text-sm font-medium text-metal-200">
              Escolha o tempo
            </span>
            <div
              role="group"
              aria-labelledby="script-duration-label"
              className="inline-flex w-fit rounded-lg border border-metal-700 bg-metal-950/60 p-1"
            >
              {sessionDurations.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={option === duration}
                  onClick={() => setDuration(option)}
                  className={optionStyle(option === duration)}
                >
                  {option} min
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-metal-300">{script.description}</p>
      </div>

      <FadeUp key={script.id} className="border-b border-metal-700/50 p-4 sm:px-5">
        <ScriptTimeBar ranges={ranges} duration={duration} checkedIds={checkedIds} />
      </FadeUp>

      <p className="px-4 pt-4 text-xs leading-relaxed text-metal-300 sm:px-5">{scriptHelp.questions}</p>

      <ol className="divide-y divide-metal-800/60">
        {ranges.map(({ block, start, end }) => {
          const fieldId = `roteiro-${script.id}-${block.id}`
          const questionsId = `${fieldId}-perguntas`
          const checked = !!checkedIds[block.id]
          const expanded = !!expandedIds[block.id]

          return (
            <li key={block.id} className={cn('transition-colors', checked && 'bg-metal-800/20')}>
              <div className="flex items-start gap-3 p-4 sm:px-5">
                <input
                  id={fieldId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleChecked(block.id)}
                  className="mt-1 h-5 w-5 flex-shrink-0 cursor-pointer accent-steel-blue"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <label htmlFor={fieldId} className="flex cursor-pointer flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-sm tabular-nums text-cyan-accent">
                      {formatRange(start, end)} min
                    </span>
                    <span
                      className={cn(
                        'font-semibold transition-colors',
                        checked ? 'text-metal-300 line-through' : 'text-metal-100',
                      )}
                    >
                      {block.title}
                    </span>
                  </label>
                  <p className="text-sm leading-relaxed text-metal-300">{block.description}</p>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={questionsId}
                    onClick={() => toggleExpanded(block.id)}
                    className="inline-flex items-center gap-1 rounded text-sm font-medium text-steel-blue-light transition-colors hover:text-cyan-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light"
                  >
                    <ToggleIcon icon={ChevronDown} open={expanded} degrees={180} className="h-4 w-4" />
                    Perguntas-guia
                  </button>

                  {expanded && (
                    <FadeUp>
                      <ul id={questionsId} className="grid list-disc gap-1 pl-5 pt-2 text-sm text-metal-300">
                        {block.questions.map((question) => (
                          <li key={question}>{question}</li>
                        ))}
                      </ul>
                    </FadeUp>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex flex-col gap-3 border-t border-metal-700/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="text-sm text-metal-300" aria-live="polite">
          <span className="font-semibold text-steel-blue-light">{checkedCount}</span> de {script.blocks.length} blocos
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-sm leading-relaxed text-metal-300 sm:max-w-xs sm:text-right">{scriptHelp.copy}</p>
          <button
            type="button"
            onClick={() => void copy(buildScriptText(script, duration))}
            className="inline-flex w-fit flex-shrink-0 items-center gap-2 rounded-lg bg-steel-blue px-4 py-2 text-sm font-semibold text-metal-100 transition-colors hover:bg-steel-blue-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span aria-live="polite">{copied ? 'Copiado!' : error ? 'Não foi possível copiar' : 'Copiar roteiro'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

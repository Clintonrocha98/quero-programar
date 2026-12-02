import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Keyboard } from 'lucide-react'
import { ResourceCard } from '@/components/resource-card'
import { systemDesignTopics, type SystemDesignTopicSlug } from '@/data/system-design'
import { StepTab } from '@/features/system-design/components/step-tab'
import { Quiz } from '@/features/system-design/components/quiz'
import { usePressedArrow } from '@/features/system-design/hooks/use-step-shortcut'
import { useSceneStep } from '@/features/system-design/hooks/use-scene-step'
import { nextTopic } from '@/features/system-design/lib/system-design-catalog'
import type { TopicContent } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'step', label: 'Passo' },
  { id: 'code', label: 'Código' },
  { id: 'real-world', label: 'Mundo real' },
  { id: 'trade-offs', label: 'Trade-offs' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'go-deeper', label: 'Aprofundar' },
] as const

type TabId = (typeof tabs)[number]['id']

const prose =
  'prose prose-invert prose-metal max-w-none space-y-4 text-sm prose-headings:text-metal-100 prose-p:text-metal-300 prose-strong:text-metal-100 prose-li:text-metal-300'

const footerButton = 'inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm'

const keyCap = 'grid h-5 min-w-5 place-items-center rounded border border-metal-600 px-1 text-metal-300'
const keyCapLit = 'border-amber-accent bg-amber-accent/15 text-amber-accent'

function KeyboardHint() {
  const pressedArrow = usePressedArrow()

  return (
    <p className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-metal-400">
      <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
      <kbd className={cn(keyCap, pressedArrow === -1 && keyCapLit)}>←</kbd>
      <kbd className={cn(keyCap, pressedArrow === 1 && keyCapLit)}>→</kbd>
      passo
    </p>
  )
}

interface TopicPanelProps {
  slug: SystemDesignTopicSlug
  content: TopicContent
}

export function TopicPanel({ slug, content }: TopicPanelProps) {
  const [active, setActive] = useState<TabId>('step')
  const { Code, RealWorld, TradeOffs, scene, quiz } = content
  const { index, goForward, goBack } = useSceneStep(scene.steps.length)
  const nextStep = scene.steps[index + 1]
  const next = nextTopic(slug)
  const resources = content.resources.map((usage) => (typeof usage === 'string' ? { resource: usage } : usage))

  const navigateByKeyboard = (event: KeyboardEvent, position: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0

    if (!step) return

    const target = tabs[(position + step + tabs.length) % tabs.length]?.id ?? 'step'
    setActive(target)
    document.getElementById(`aba-${target}`)?.focus()
  }

  const footer = (() => {
    if (nextStep) {
      return (
        <button
          type="button"
          onClick={goForward}
          className={cn(footerButton, 'min-w-0 flex-1 justify-between bg-amber-accent font-medium text-metal-950')}
        >
          <span className="truncate">Próximo: {nextStep.title}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      )
    }

    if (next) {
      return (
        <Link
          to={`/system-design/${next}`}
          className={cn(
            footerButton,
            'min-w-0 flex-1 justify-between bg-amber-accent font-medium text-metal-950 hover:no-underline',
          )}
        >
          <span className="truncate">Próximo tópico: {systemDesignTopics[next].title}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      )
    }

    return (
      <button
        type="button"
        disabled
        className={cn(
          footerButton,
          'min-w-0 flex-1 justify-between bg-amber-accent font-medium text-metal-950 opacity-40',
        )}
      >
        <span className="truncate">Próximo: fim da trilha</span>
      </button>
    )
  })()

  const panels: Record<TabId, ReactNode> = {
    step: <StepTab slug={slug} content={content} />,
    code: (
      <div className={prose}>
        <Code />
      </div>
    ),
    'real-world': (
      <div className={prose}>
        <RealWorld />
      </div>
    ),
    'trade-offs': (
      <div className={prose}>
        <TradeOffs />
      </div>
    ),
    quiz: <Quiz key={slug} questions={quiz} />,
    'go-deeper': (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          {resources.map((usage) => (
            <ResourceCard key={usage.resource} {...usage} />
          ))}
        </div>
        {next && (
          <nav aria-label="Próximo tópico" className="border-t border-metal-800 pt-4">
            <Link
              to={`/system-design/${next}`}
              className="group flex flex-col gap-1 rounded-lg border border-metal-700 bg-metal-900/50 p-4 transition-colors hover:border-metal-500 hover:no-underline"
            >
              <span className="font-mono text-xs text-metal-400">Próximo</span>
              <span className="inline-flex items-center gap-1 font-semibold text-metal-100 transition-colors group-hover:text-steel-blue-light">
                {systemDesignTopics[next].title}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm text-metal-300">{systemDesignTopics[next].description}</span>
            </Link>
          </nav>
        )}
      </div>
    ),
  }

  return (
    <aside
      aria-label="Painel do tópico"
      className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-metal-700 bg-metal-900"
    >
      <div
        role="tablist"
        aria-label="Seções do tópico"
        className="flex shrink-0 gap-1 overflow-x-auto border-b border-metal-700 p-2 text-xs"
      >
        {tabs.map((tab, position) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`aba-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`painel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)}
            onKeyDown={(event) => navigateByKeyboard(event, position)}
            className={cn(
              'whitespace-nowrap rounded-md px-2 py-1.5 transition-colors',
              active === tab.id ? 'bg-metal-800 text-metal-100' : 'text-metal-400 hover:text-metal-100',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`painel-${tab.id}`}
          aria-labelledby={`aba-${tab.id}`}
          hidden={active !== tab.id}
          className="min-h-0 flex-1 overflow-y-auto p-5"
        >
          {panels[tab.id]}
        </div>
      ))}

      <div className="hidden shrink-0 space-y-2 border-t border-metal-700 p-3 lg:block">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={goBack}
            disabled={index === 0}
            className={cn(footerButton, 'border border-metal-600 disabled:opacity-40')}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar
          </button>
          {footer}
        </div>
        <KeyboardHint />
      </div>
    </aside>
  )
}

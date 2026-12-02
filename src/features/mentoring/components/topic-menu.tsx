import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { FadeUp } from '@/components/ui/fade-up'
import { topicMenu } from '@/features/mentoring/data/mentoring-script'

interface TopicMenuProps {
  title: string
  children: ReactNode
}

export function TopicMenu({ title, children }: TopicMenuProps) {
  const [topicId, setTopicId] = useState<string | null>(null)

  const selectedTopic = topicMenu.find((topic) => topic.id === topicId)

  return (
    <section
      aria-labelledby="topic-menu-title"
      className="not-prose my-10 rounded-lg border border-metal-700 bg-metal-900/60 p-4 sm:p-5"
    >
      <h2 id="topic-menu-title" className="text-xl font-bold text-metal-100">
        {title}
      </h2>
      <div className="mt-1 text-sm text-metal-300">{children}</div>

      <div role="group" aria-label="Temas" className="mt-4 flex flex-wrap gap-2">
        {topicMenu.map((topic) => {
          const active = topic.id === topicId

          return (
            <button
              key={topic.id}
              type="button"
              aria-pressed={active}
              aria-controls="topic-menu-questions"
              onClick={() => setTopicId(active ? null : topic.id)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
                active
                  ? 'border-steel-blue bg-steel-blue/20 text-steel-blue-light'
                  : 'border-metal-700 bg-metal-800/50 text-metal-300 hover:border-metal-500 hover:text-metal-100',
              )}
            >
              {topic.title}
            </button>
          )
        })}
      </div>

      <div id="topic-menu-questions" aria-live="polite" className="mt-4">
        {selectedTopic ? (
          <FadeUp key={selectedTopic.id} className="rounded-md border border-metal-700/60 bg-metal-950/50 p-4">
            <p className="text-sm font-semibold !text-cyan-accent">{selectedTopic.title}</p>
            <ul className="grid list-disc gap-1 pl-5 pt-2 text-sm text-metal-300">
              {selectedTopic.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </FadeUp>
        ) : (
          <p className="text-sm text-metal-300">Escolha um tema para ver perguntas que ajudam a começar a conversa.</p>
        )}
      </div>
    </section>
  )
}

import { Link, useParams } from 'react-router-dom'
import { Clock, PanelLeft } from 'lucide-react'
import NotFound from '@/components/not-found'
import { Tag } from '@/components/ui/tag'
import { useSidebar } from '@/app/hooks/use-sidebar'
import { isSystemDesignTopic, systemDesignModules, systemDesignLevels, systemDesignTopics } from '@/data/system-design'
import { Scene } from '@/features/system-design/components/scene'
import { Goals } from '@/features/system-design/components/goals'
import { TopicPanel } from '@/features/system-design/components/topic-panel'
import { StepTimeline } from '@/features/system-design/components/step-timeline'
import { CodeLanguageProvider } from '@/features/system-design/contexts/code-language-provider'
import { systemDesignContents } from '@/features/system-design/data/system-design-contents'
import { topicGroups } from '@/features/system-design/lib/system-design-catalog'
import { markTopicRead } from '@/features/system-design/lib/system-design-progress'

export default function SystemDesignTopic() {
  const { topic = '' } = useParams()
  const slug = topic.toLowerCase()
  const { toggleSidebar } = useSidebar()

  if (!isSystemDesignTopic(slug)) {
    return <NotFound />
  }

  const meta = systemDesignTopics[slug]
  const content = systemDesignContents[slug]
  const { scene, minutes } = content
  const module = topicGroups.find((group) => group.module === meta.module)
  const published = module?.published ?? []
  const position = `Tópico ${published.indexOf(slug) + 1} de ${published.length}`
  const moduleNumber = Object.keys(systemDesignModules).indexOf(meta.module) + 1
  const moduleName = `${String(moduleNumber).padStart(2, '0')}. ${systemDesignModules[meta.module]}`

  return (
    <CodeLanguageProvider key={slug}>
      <div className="flex h-[calc(100dvh-4rem)] flex-col gap-3 overflow-hidden p-3 text-metal-100 lg:grid lg:h-dvh lg:grid-rows-[auto_minmax(0,1fr)]">
        <header className="flex shrink-0 items-end justify-between gap-6 px-1 lg:px-3 lg:pt-1">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSidebar}
                className="hidden items-center gap-1.5 rounded-md border border-metal-700 px-2.5 py-1 text-xs text-metal-300 transition-colors hover:border-metal-500 hover:text-metal-100 lg:inline-flex xl:hidden"
              >
                <PanelLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Módulos
              </button>
              <p className="font-mono text-xs text-metal-400">
                <span className="hidden lg:inline">{moduleName} / </span>
                {position}
              </p>
            </div>
            <h1 className="mt-1 truncate text-lg font-semibold tracking-tight lg:text-2xl">{meta.title}</h1>
            <p className="hidden text-sm text-metal-400 lg:block">{meta.description}</p>
            {meta.prerequisites && (
              <p className="mt-1 hidden text-xs text-metal-400 lg:block">
                Ajuda ter lido:{' '}
                {meta.prerequisites.map((previous, index) => (
                  <span key={previous}>
                    {index > 0 && ', '}
                    <Link to={`/system-design/${previous}`} className="text-steel-blue-light hover:underline">
                      {systemDesignTopics[previous].title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
          <div className="hidden shrink-0 flex-wrap items-center justify-end gap-2 lg:flex">
            <Tag variant="primary" size="sm">
              {systemDesignModules[meta.module]}
            </Tag>
            <Tag variant="info" size="sm">
              {systemDesignLevels[meta.level]}
            </Tag>
            <Tag variant="outline" size="sm" icon={<Clock className="h-3 w-3" aria-hidden="true" />}>
              <span className="tabular-nums">{minutes} min</span>
            </Tag>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_480px]">
          <div className="contents lg:flex lg:min-h-0 lg:flex-col lg:gap-3">
            <div className="h-[40%] min-h-0 shrink-0 lg:h-auto lg:flex-1 lg:shrink">
              <Scene key={slug} scene={scene} onFinish={() => markTopicRead(slug)} />
            </div>
            <StepTimeline steps={scene.steps} />
          </div>
          <div className="contents lg:flex lg:min-h-0 lg:flex-col lg:gap-3">
            <TopicPanel slug={slug} content={content} />
            <Goals
              goals={content.goals}
              totalSteps={scene.steps.length}
              className="hidden shrink-0 rounded-xl border border-metal-700 bg-metal-900 p-4 lg:block"
            />
          </div>
        </div>
      </div>
    </CodeLanguageProvider>
  )
}

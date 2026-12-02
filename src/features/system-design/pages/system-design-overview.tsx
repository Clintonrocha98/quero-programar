import { Link } from 'react-router-dom'
import { ArrowRight, Network } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useHoverMotion } from '@/hooks/use-hover-motion'
import { cn } from '@/lib/utils'
import {
  systemDesignModules,
  systemDesignLevels,
  systemDesignTopics,
  type SystemDesignModuleId,
  type SystemDesignLevelId,
} from '@/data/system-design'
import { firstTopicOfLevel, topicsInOrder } from '@/features/system-design/lib/system-design-catalog'

const profiles: Record<SystemDesignLevelId, string> = {
  beginner:
    'Você já fez uma API e quer entender o que acontece entre o clique e a resposta. É o que a entrevista de júnior pergunta.',
  intermediate:
    'Você já trabalha com backend e precisa desenhar um fluxo que não perde nem duplica dados quando algo falha. É o que a entrevista de pleno cobra.',
  advanced:
    'Você projeta sistemas que rodam em várias máquinas e decide que garantia cada parte oferece. É o que a entrevista de sênior cobra.',
}

const levels = Object.entries(systemDesignLevels) as [SystemDesignLevelId, string][]
const modules = Object.entries(systemDesignModules) as [SystemDesignModuleId, string][]

export default function SystemDesignOverview() {
  const linkMotion = useHoverMotion([{ target: '[data-hover-arrow]', hover: { x: 4 }, duration: 0.15 }])

  return (
    <div className="space-y-14">
      <header className="space-y-4">
        <h1 className="flex items-center gap-3 text-4xl font-bold tracking-tight text-metal-100">
          <Network className="h-10 w-10 text-steel-blue-light" aria-hidden="true" />
          System Design
        </h1>
        <p className="max-w-3xl text-xl font-medium leading-relaxed text-metal-100">
          Como as partes de um sistema (servidores, banco, cache, filas) se conectam para aguentar carga e falha.
        </p>
        <p className="max-w-3xl text-lg leading-relaxed text-metal-300">
          Cada tópico parte de um problema concreto e mostra a solução numa cena passo a passo, com código em várias
          linguagens, um caso do mundo real e um questionário. Para quem se prepara para entrevista técnica e para quem
          estuda sozinho.
        </p>
      </header>

      <section aria-labelledby="floor-title">
        <Card>
          <div className="space-y-3 p-6">
            <h2 id="floor-title" className="text-xl font-bold text-metal-100">
              Antes de começar
            </h2>
            <p className="text-metal-300">
              Esta seção assume que você já escreveu um programa simples e já consumiu uma API web: sabe o que são
              request, response e JSON. Os termos acima disso (DNS, load balancer, fila) são explicados quando aparecem.
            </p>
            <p className="text-metal-300">
              Ainda não chegou aí?{' '}
              <Link to="/plano-de-estudos" className="font-semibold text-steel-blue-light hover:underline">
                Comece pelo Plano de Estudos
              </Link>{' '}
              e volte depois.
            </p>
          </div>
        </Card>
      </section>

      <section aria-labelledby="levels-title" className="space-y-4">
        <h2 id="levels-title" className="text-2xl font-bold text-metal-100">
          Escolha pelo nível
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {levels.map(([level, label]) => {
            const first = firstTopicOfLevel(level)

            return (
              <Card key={level} className={cn('h-full', !first && 'opacity-70')}>
                <div className="flex h-full flex-col gap-3 p-5">
                  <h3 className="text-lg font-semibold text-metal-100">{label}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-metal-300">{profiles[level]}</p>
                  {first ? (
                    <Link
                      to={`/system-design/${first}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-steel-blue-light hover:no-underline"
                      {...linkMotion}
                    >
                      Começar por {systemDesignTopics[first].title}
                      <ArrowRight data-hover-arrow className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="font-mono text-xs text-metal-500">em breve</span>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="map-title" className="space-y-4">
        <div className="space-y-1">
          <h2 id="map-title" className="text-2xl font-bold text-metal-100">
            Mapa da seção
          </h2>
          <p className="text-metal-300">
            A ordem é uma sugestão, não uma trilha: cada tópico é uma página solta, e você lê na ordem que quiser.
          </p>
        </div>
        <ol className="space-y-3">
          {modules.map(([module, label], position) => {
            const topics = topicsInOrder.filter((slug) => systemDesignTopics[slug].module === module)

            return (
              <li
                key={module}
                className="flex flex-col gap-2 rounded-lg border border-metal-800 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="flex items-baseline gap-2 sm:w-56 sm:flex-shrink-0">
                  <span className="font-mono text-xs text-metal-500 tabular-nums">{position + 1}.</span>
                  <span className="font-semibold text-metal-100">{label}</span>
                </span>
                {topics.length > 0 ? (
                  <span className="flex flex-wrap gap-x-4 gap-y-1">
                    {topics.map((slug) => (
                      <Link
                        key={slug}
                        to={`/system-design/${slug}`}
                        className="text-sm text-steel-blue-light hover:underline"
                      >
                        {systemDesignTopics[slug].title}
                      </Link>
                    ))}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-metal-500">em breve</span>
                )}
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

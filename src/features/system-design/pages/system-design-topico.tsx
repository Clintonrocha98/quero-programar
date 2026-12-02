import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import NotFound from '@/components/not-found'
import { ResourceCard } from '@/components/resource-card'
import { Tag } from '@/components/ui/tag'
import { useHoverMotion } from '@/hooks/use-hover-motion'
import {
  ehTopicoSystemDesign,
  modulosSystemDesign,
  niveisSystemDesign,
  topicosSystemDesign,
} from '@/data/system-design'
import { Cena } from '@/features/system-design/components/cena'
import { Objetivos } from '@/features/system-design/components/objetivos'
import { Questionario } from '@/features/system-design/components/questionario'
import { SecaoTopico } from '@/features/system-design/components/secao-topico'
import { LinguagemCodigoProvider } from '@/features/system-design/contexts/linguagem-codigo-provider'
import { conteudosSystemDesign } from '@/features/system-design/data/system-design-conteudos'
import { proximoTopico } from '@/features/system-design/lib/system-design-catalogo'
import { marcarTopicoLido } from '@/features/system-design/lib/system-design-progresso'

export default function SystemDesignTopico() {
  const { topico = '' } = useParams()
  const slug = topico.toLowerCase()
  const movimentoProximo = useHoverMotion([{ target: '[data-hover-arrow]', hover: { x: 4 }, duration: 0.15 }])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!ehTopicoSystemDesign(slug)) {
    return <NotFound />
  }

  const meta = topicosSystemDesign[slug]
  const { Gancho, Codigo, MundoReal, TradeOffs, ...dados } = conteudosSystemDesign[slug]
  const proximo = proximoTopico(slug)
  const recursos = dados.recursos.map((uso) => (typeof uso === 'string' ? { recurso: uso } : uso))

  return (
    <LinguagemCodigoProvider key={slug}>
      <article className="space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="font-mono text-sm text-metal-400">
            <Link to="/system-design" className="text-metal-400 hover:text-metal-100">
              system-design
            </Link>
            <span className="text-metal-600"> / </span>
            {modulosSystemDesign[meta.modulo].toLowerCase()}
          </p>
          <h1 className="text-3xl font-bold text-metal-100 md:text-5xl">{meta.titulo}</h1>
          <p className="text-lg leading-relaxed text-metal-300">{meta.descricao}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="primary" size="sm">
              {modulosSystemDesign[meta.modulo]}
            </Tag>
            <Tag variant="info" size="sm">
              {niveisSystemDesign[meta.nivel]}
            </Tag>
            <Tag variant="outline" size="sm" icon={<Clock className="h-3 w-3" aria-hidden="true" />}>
              <span className="tabular-nums">{dados.minutos} min</span>
            </Tag>
          </div>
          {meta.antes && (
            <p className="text-sm text-metal-400">
              Ajuda ter lido:{' '}
              {meta.antes.map((anterior, posicao) => (
                <span key={anterior}>
                  {posicao > 0 && ', '}
                  <Link to={`/system-design/${anterior}`} className="text-steel-blue-light hover:underline">
                    {topicosSystemDesign[anterior].titulo}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </header>

        <SecaoTopico id="problema" titulo="O problema" prosa>
          <Gancho />
        </SecaoTopico>

        <SecaoTopico id="objetivos" titulo="O que você vai entender">
          <Objetivos objetivos={dados.objetivos} totalPassos={dados.cena.passos.length} />
        </SecaoTopico>

        <SecaoTopico id="passo-a-passo" titulo="Passo a passo">
          <Cena key={slug} cena={dados.cena} aoTerminar={() => marcarTopicoLido(slug)} />
        </SecaoTopico>

        <SecaoTopico id="codigo" titulo="Em código" prosa>
          <Codigo />
        </SecaoTopico>

        <SecaoTopico id="mundo-real" titulo="No mundo real" prosa>
          <MundoReal />
        </SecaoTopico>

        <SecaoTopico id="trade-offs" titulo="Trade-offs: o que você ganha e o que paga" prosa>
          <TradeOffs />
        </SecaoTopico>

        <SecaoTopico id="questionario" titulo="Teste o que ficou">
          <div className="max-w-3xl">
            <Questionario key={slug} perguntas={dados.questionario} />
          </div>
        </SecaoTopico>

        <SecaoTopico id="aprofundar" titulo="Para aprofundar">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recursos.map((uso) => (
              <ResourceCard key={uso.recurso} {...uso} />
            ))}
          </div>
        </SecaoTopico>

        {proximo && (
          <nav aria-label="Próximo tópico" className="border-t border-metal-800 pt-8">
            <Link
              to={`/system-design/${proximo}`}
              className="group flex max-w-xl flex-col gap-1 rounded-lg border border-metal-700 bg-metal-900/50 p-4 transition-colors hover:border-metal-500 hover:no-underline"
              {...movimentoProximo}
            >
              <span className="font-mono text-xs text-metal-400">Próximo</span>
              <span className="inline-flex items-center gap-1 font-semibold text-metal-100 transition-colors group-hover:text-steel-blue-light">
                {topicosSystemDesign[proximo].titulo}
                <ArrowRight data-hover-arrow className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm text-metal-300">{topicosSystemDesign[proximo].descricao}</span>
            </Link>
          </nav>
        )}
      </article>
    </LinguagemCodigoProvider>
  )
}

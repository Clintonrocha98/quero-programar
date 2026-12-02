import { Link, useParams } from 'react-router-dom'
import { Clock, PanelLeft } from 'lucide-react'
import NotFound from '@/components/not-found'
import { Tag } from '@/components/ui/tag'
import { useSidebar } from '@/app/hooks/use-sidebar'
import {
  ehTopicoSystemDesign,
  modulosSystemDesign,
  niveisSystemDesign,
  topicosSystemDesign,
} from '@/data/system-design'
import { Cena } from '@/features/system-design/components/cena'
import { Objetivos } from '@/features/system-design/components/objetivos'
import { PainelTopico } from '@/features/system-design/components/painel-topico'
import { LinhaDePassos } from '@/features/system-design/components/linha-de-passos'
import { LinguagemCodigoProvider } from '@/features/system-design/contexts/linguagem-codigo-provider'
import { conteudosSystemDesign } from '@/features/system-design/data/system-design-conteudos'
import { gruposTopicos } from '@/features/system-design/lib/system-design-catalogo'
import { marcarTopicoLido } from '@/features/system-design/lib/system-design-progresso'

export default function SystemDesignTopico() {
  const { topico = '' } = useParams()
  const slug = topico.toLowerCase()
  const { toggleSidebar } = useSidebar()

  if (!ehTopicoSystemDesign(slug)) {
    return <NotFound />
  }

  const meta = topicosSystemDesign[slug]
  const conteudo = conteudosSystemDesign[slug]
  const { cena, minutos } = conteudo
  const modulo = gruposTopicos.find((grupo) => grupo.modulo === meta.modulo)
  const publicados = modulo?.publicados ?? []
  const posicao = `Tópico ${publicados.indexOf(slug) + 1} de ${publicados.length}`
  const numeroModulo = Object.keys(modulosSystemDesign).indexOf(meta.modulo) + 1
  const nomeModulo = `${String(numeroModulo).padStart(2, '0')}. ${modulosSystemDesign[meta.modulo]}`

  return (
    <LinguagemCodigoProvider key={slug}>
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
                <span className="hidden lg:inline">{nomeModulo} / </span>
                {posicao}
              </p>
            </div>
            <h1 className="mt-1 truncate text-lg font-semibold tracking-tight lg:text-2xl">{meta.titulo}</h1>
            <p className="hidden text-sm text-metal-400 lg:block">{meta.descricao}</p>
            {meta.antes && (
              <p className="mt-1 hidden text-xs text-metal-400 lg:block">
                Ajuda ter lido:{' '}
                {meta.antes.map((anterior, indice) => (
                  <span key={anterior}>
                    {indice > 0 && ', '}
                    <Link to={`/system-design/${anterior}`} className="text-steel-blue-light hover:underline">
                      {topicosSystemDesign[anterior].titulo}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
          <div className="hidden shrink-0 flex-wrap items-center justify-end gap-2 lg:flex">
            <Tag variant="primary" size="sm">
              {modulosSystemDesign[meta.modulo]}
            </Tag>
            <Tag variant="info" size="sm">
              {niveisSystemDesign[meta.nivel]}
            </Tag>
            <Tag variant="outline" size="sm" icon={<Clock className="h-3 w-3" aria-hidden="true" />}>
              <span className="tabular-nums">{minutos} min</span>
            </Tag>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_480px]">
          <div className="contents lg:flex lg:min-h-0 lg:flex-col lg:gap-3">
            <div className="h-[40%] min-h-0 shrink-0 lg:h-auto lg:flex-1 lg:shrink">
              <Cena key={slug} cena={cena} aoTerminar={() => marcarTopicoLido(slug)} />
            </div>
            <LinhaDePassos passos={cena.passos} />
          </div>
          <div className="contents lg:flex lg:min-h-0 lg:flex-col lg:gap-3">
            <PainelTopico slug={slug} conteudo={conteudo} />
            <Objetivos
              objetivos={conteudo.objetivos}
              totalPassos={cena.passos.length}
              className="hidden shrink-0 rounded-xl border border-metal-700 bg-metal-900 p-4 lg:block"
            />
          </div>
        </div>
      </div>
    </LinguagemCodigoProvider>
  )
}

import { useState } from 'react'
import { Link, useMatch } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Info, Package, Square, SquareCheck, SquareDashed } from 'lucide-react'
import { ToggleIcon } from '@/components/ui/toggle-icon'
import { cn } from '@/lib/utils'
import { ehTopicoSystemDesign, topicosSystemDesign, type IdModuloSystemDesign } from '@/data/system-design'
import { useTopicosLidos } from '@/features/system-design/hooks/use-topicos-lidos'
import { gruposTopicos } from '@/features/system-design/lib/system-design-catalogo'

const corPorModulo: Record<IdModuloSystemDesign, string> = {
  fundamentos: 'text-amber-200',
  escala: 'text-green-500',
  armazenamento: 'text-violet-400',
  confiabilidade: 'text-blue-500',
  comunicacao: 'text-orange-400',
  arquitetura: 'text-teal-500',
  seguranca: 'text-pink-500',
  entrega: 'text-lime-600',
  'sistemas-completos': 'text-slate-400',
}

const linkTopo =
  'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-metal-300 transition-colors hover:bg-metal-900 hover:text-metal-100 hover:no-underline'

export default function SystemDesignSidebar() {
  const lidos = useTopicosLidos()
  const ativo = useMatch('/system-design/:topico')?.params.topico
  const moduloAtivo = ativo && ehTopicoSystemDesign(ativo) ? topicosSystemDesign[ativo].modulo : null

  const [aberto, setAberto] = useState(moduloAtivo)
  const [moduloAnterior, setModuloAnterior] = useState(moduloAtivo)

  if (moduloAtivo !== moduloAnterior) {
    setModuloAnterior(moduloAtivo)
    setAberto(moduloAtivo)
  }

  return (
    <nav className="flex h-full flex-1 flex-col gap-5 pb-6" aria-label="Navegação de System Design">
      <div className="space-y-0.5 px-3">
        <p className="px-2 pb-3 pt-1 font-mono text-[15px] font-semibold text-metal-100">
          <span className="text-primary">~/</span>system-design
        </p>
        <Link to="/" className={linkTopo}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          QueroProgramar
        </Link>
        <Link to="/system-design" className={linkTopo}>
          <Info className="h-4 w-4" aria-hidden="true" />
          Sobre a seção
        </Link>
      </div>

      <ol className="flex-1 space-y-0.5 px-3">
        {gruposTopicos.map(({ modulo, titulo, publicados, planejados }, posicao) => {
          const estaAberto = aberto === modulo
          const vazio = publicados.length === 0 && planejados.length === 0
          const lidosNoGrupo = publicados.filter((slug) => lidos.has(slug)).length
          const numero = String(posicao + 1).padStart(2, '0')

          return (
            <li key={modulo}>
              <button
                type="button"
                disabled={vazio}
                aria-expanded={vazio ? undefined : estaAberto}
                onClick={() => setAberto(estaAberto ? null : modulo)}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium text-metal-200 transition-colors hover:bg-metal-900 hover:text-metal-100 disabled:cursor-default disabled:text-metal-500 disabled:hover:bg-transparent"
              >
                <ToggleIcon
                  icon={ChevronRight}
                  open={estaAberto}
                  degrees={90}
                  className={cn('h-3.5 w-3.5 shrink-0 text-metal-500', vazio && 'invisible')}
                />
                <Package className={cn('h-4 w-4 shrink-0', corPorModulo[modulo])} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="font-mono text-xs tabular-nums text-metal-500">{numero}.</span> {titulo}
                </span>
                {publicados.length > 0 ? (
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-metal-500">
                    <span aria-hidden="true">
                      {lidosNoGrupo}/{publicados.length}
                    </span>
                    <span className="sr-only">
                      , {lidosNoGrupo} de {publicados.length} tópicos lidos
                    </span>
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-[11px] text-metal-500">em breve</span>
                )}
              </button>

              {estaAberto && (
                <ul className="mb-1 ml-[15px] space-y-0.5 border-l border-metal-800 py-1 pl-2">
                  {publicados.map((slug) => {
                    const lido = lidos.has(slug)
                    const Icone = lido ? SquareCheck : Square

                    return (
                      <li key={slug}>
                        <Link
                          to={`/system-design/${slug}`}
                          aria-current={ativo === slug ? 'page' : undefined}
                          className={cn(
                            'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:no-underline',
                            ativo === slug
                              ? 'bg-metal-900 text-metal-100 shadow-[inset_2px_0_0_var(--primary)]'
                              : 'text-metal-400 hover:bg-metal-900 hover:text-metal-100',
                          )}
                        >
                          <Icone
                            className={cn('h-4 w-4 shrink-0', lido ? 'text-emerald-accent' : 'text-metal-500')}
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{topicosSystemDesign[slug].titulo}</span>
                          {lido && <span className="sr-only">(lido)</span>}
                        </Link>
                      </li>
                    )
                  })}
                  {planejados.map((planejado) => (
                    <li key={planejado} className="flex items-center gap-2 px-2 py-1.5 text-sm text-metal-500">
                      <SquareDashed className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="min-w-0">{planejado}</span>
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

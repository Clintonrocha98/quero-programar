import { useEffect, useRef, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCenaMotion } from '@/features/system-design/hooks/use-cena-motion'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import {
  conexoesAtivas,
  mudancasDoPasso,
  projetar,
  setasDoPasso,
  viewBoxDaCena,
} from '@/features/system-design/lib/system-design-cena'
import type { Cena as DadosCena, TipoEntidade } from '@/features/system-design/types/system-design'

const LARGURA_NO = 96
const ALTURA_NO = 40

const bordaPorTipo: Record<TipoEntidade, string> = {
  cliente: 'stroke-steel-blue-light',
  dns: 'stroke-cyan-accent',
  balanceador: 'stroke-amber-accent',
  servidor: 'stroke-metal-400',
  servico: 'stroke-metal-400',
  banco: 'stroke-emerald-accent',
  fila: 'stroke-amber-accent',
  worker: 'stroke-steel-blue-light',
}

const botaoPasso =
  'inline-flex items-center gap-1 rounded-md border border-metal-700 px-3 py-1.5 text-sm text-metal-200 transition-colors hover:border-metal-500 hover:text-metal-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-metal-700'

interface CenaProps {
  cena: DadosCena
  aoTerminar: () => void
}

export function Cena({ cena, aoTerminar }: CenaProps) {
  const ref = useRef<HTMLElement>(null)
  const total = cena.passos.length
  const { indice, avancar, voltar } = usePassoCena(total)

  const { marcarSalto } = useCenaMotion(cena, indice, { scope: ref })

  const passo = cena.passos[indice] ?? cena.passos[0]
  const ativas = conexoesAtivas(cena, indice)
  const setas = setasDoPasso(cena, indice)
  const mudancas = mudancasDoPasso(cena, indice)
  const ehPrimeiro = indice === 0
  const ehUltimo = indice === total - 1

  useEffect(() => {
    if (ehUltimo) aoTerminar()
  }, [ehUltimo, aoTerminar])

  const navegarPeloTeclado = (event: KeyboardEvent<HTMLElement>) => {
    const mover = event.key === 'ArrowRight' ? avancar : event.key === 'ArrowLeft' ? voltar : null

    if (!mover) {
      return
    }

    event.preventDefault()
    marcarSalto()
    mover()
  }

  return (
    <section
      id="cena"
      ref={ref}
      tabIndex={0}
      onKeyDown={navegarPeloTeclado}
      aria-label="Cena passo a passo. Use as setas do teclado para mudar de passo."
      className="scroll-mt-20 rounded-xl border border-metal-700 bg-metal-900 p-4 outline-none focus-visible:ring-2 focus-visible:ring-steel-blue sm:p-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-4">
          <svg viewBox={viewBoxDaCena(cena)} className="h-auto w-full" role="img" aria-label={passo.titulo}>
            {Object.entries(cena.conexoes).map(([id, conexao]) => {
              const entidadeDe = cena.entidades[conexao.de]
              const entidadePara = cena.entidades[conexao.para]
              const de = entidadeDe && projetar(entidadeDe.g)
              const para = entidadePara && projetar(entidadePara.g)

              return (
                de &&
                para && (
                  <g key={id} data-scene-item={id}>
                    <line
                      x1={de.x}
                      y1={de.y}
                      x2={para.x}
                      y2={para.y}
                      strokeWidth={2}
                      className={cn(
                        'transition-[stroke] duration-300',
                        ativas.has(id) ? 'stroke-steel-blue-light' : 'stroke-metal-600',
                      )}
                    />
                  </g>
                )
              )
            })}

            {setas.map((seta) => (
              <polygon
                key={seta.chave}
                points="-5,-4 5,0 -5,4"
                transform={`translate(${seta.x} ${seta.y}) rotate(${seta.angulo})`}
                className="fill-steel-blue-light"
              />
            ))}

            {(passo.fluxos ?? []).map((_, posicao) => (
              <circle
                key={`${passo.id}-${posicao}`}
                data-scene-packet={posicao}
                r={6}
                opacity={0}
                className="fill-cyan-accent"
              />
            ))}

            {Object.entries(cena.entidades).map(([id, entidade]) => {
              const rotulo = passo.rotulos?.[id]
              const { x, y } = projetar(entidade.g)

              return (
                <g key={id} data-scene-item={id}>
                  <rect
                    x={x - LARGURA_NO / 2}
                    y={y - ALTURA_NO / 2}
                    width={LARGURA_NO}
                    height={ALTURA_NO}
                    rx={8}
                    strokeWidth={1.5}
                    className={cn('fill-metal-850', bordaPorTipo[entidade.tipo])}
                  />
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-metal-100 text-[13px] font-medium"
                  >
                    {entidade.rotulo}
                  </text>
                  {rotulo && (
                    <text
                      x={x}
                      y={y + ALTURA_NO / 2 + 15}
                      textAnchor="middle"
                      strokeWidth={4}
                      paintOrder="stroke"
                      className="fill-cyan-accent stroke-metal-900 font-mono text-[11px]"
                    >
                      {rotulo}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>

          <div className="flex items-center justify-between gap-3">
            <button type="button" className={botaoPasso} disabled={ehPrimeiro} onClick={voltar}>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Voltar
            </button>
            <span className="font-mono text-xs text-metal-400 tabular-nums">
              passo {indice + 1}/{total}
            </span>
            <button type="button" className={botaoPasso} disabled={ehUltimo} onClick={avancar}>
              Avançar
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="space-y-4" aria-live="polite">
          <h3 className="text-xl font-semibold text-metal-100">{passo.titulo}</h3>
          <p className="leading-relaxed text-metal-300">{passo.texto}</p>

          {mudancas.length > 0 && (
            <ul className="flex flex-wrap gap-2 font-mono text-xs" aria-label="O que mudou na cena">
              {mudancas.map((mudanca) => (
                <li
                  key={`${mudanca.sinal}${mudanca.rotulo}`}
                  className={cn(
                    'rounded border px-2 py-0.5',
                    mudanca.sinal === '+'
                      ? 'border-emerald-accent/30 text-emerald-accent'
                      : 'border-rose-accent/30 text-rose-accent',
                  )}
                >
                  {mudanca.sinal} {mudanca.rotulo}
                </li>
              ))}
            </ul>
          )}

          {passo.metricas && passo.metricas.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-metal-700 bg-metal-950 p-3 font-mono text-sm">
              {passo.metricas.map((metrica) => (
                <div key={metrica.rotulo} className="flex flex-col">
                  <dt className="text-xs text-metal-400">{metrica.rotulo}</dt>
                  <dd className="text-metal-100 tabular-nums">{metrica.valor}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}

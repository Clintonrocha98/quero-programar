import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  BaseEntidade,
  CONTORNO,
  FONTE_PILULA,
  FormaEntidade,
  Pilula,
} from '@/features/system-design/components/formas-isometricas'
import { MetricasCena } from '@/features/system-design/components/metricas-cena'
import { useCenaMotion } from '@/features/system-design/hooks/use-cena-motion'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import {
  UNIDADE,
  conexoesAtivas,
  encaixesPorTipo,
  projetar,
  rotulosDaCena,
  setasDoPasso,
  trechosDoPasso,
  viewBoxDaCena,
} from '@/features/system-design/lib/system-design-cena'
import type { Cena as DadosCena, TipoTrecho } from '@/features/system-design/types/system-design'

const LARGURA_GRADE = 2 * projetar([1, 0]).x
const ALTURA_GRADE = UNIDADE
const MENOR_FONTE_DA_PILULA_NA_TELA = 11.5
const FOLGA_DA_BORDA = 8

/**
 * Numa tela estreita a cena encolhe e a pílula cresce na mesma medida, para o texto
 * não ficar menor que MENOR_FONTE_DA_PILULA_NA_TELA. Uma pílula maior pode passar da
 * borda da cena: ela anda para dentro na horizontal.
 */
function ajustarPilulas(svg: SVGSVGElement) {
  const { width, height } = svg.viewBox.baseVal
  const quadro = svg.getBoundingClientRect()

  if (!width || !height) {
    return
  }

  const escalaDaCena = Math.min(quadro.width / width, quadro.height / height)
  const escalaDaPilula = Math.max(1, MENOR_FONTE_DA_PILULA_NA_TELA / (FONTE_PILULA * escalaDaCena))
  svg.style.setProperty('--escala-pilula', String(escalaDaPilula))

  svg.querySelectorAll<SVGGElement>('[data-scene-label] > g').forEach((pilula) => {
    pilula.style.translate = ''
    const caixa = pilula.getBoundingClientRect()
    const paraDireita = Math.max(0, quadro.left + FOLGA_DA_BORDA - caixa.left)
    const paraEsquerda = Math.max(0, caixa.right + FOLGA_DA_BORDA - quadro.right)
    pilula.style.translate = `${(paraDireita - paraEsquerda) / escalaDaCena}px`
  })
}

const corDoTrecho: Record<TipoTrecho, { texto: string; fundo: string; legenda: string }> = {
  requisicao: { texto: 'text-amber-accent', fundo: 'bg-amber-accent', legenda: 'requisição' },
  resposta: { texto: 'text-emerald-accent', fundo: 'bg-emerald-accent', legenda: 'resposta' },
}

interface CenaProps {
  cena: DadosCena
  aoTerminar: () => void
}

export function Cena({ cena, aoTerminar }: CenaProps) {
  const ref = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const total = cena.passos.length
  const { indice, avancar, voltar } = usePassoCena(total)

  const { marcarSalto, pausado, alternarPausa } = useCenaMotion(cena, indice, { scope: ref })

  const passo = cena.passos[indice] ?? cena.passos[0]
  const ativas = conexoesAtivas(cena, indice)
  const setas = setasDoPasso(cena, indice)
  const rotulos = rotulosDaCena(cena)
  const trechos = trechosDoPasso(passo).flatMap((trecho) => {
    const de = cena.entidades[trecho.de]
    const para = cena.entidades[trecho.para]
    return de && para ? [{ ...trecho, origem: projetar(de.g), destino: projetar(para.g) }] : []
  })
  const metricas = passo.metricas ?? []
  const rotuloPausa = pausado ? 'Retomar' : 'Pausar'
  const IconePausa = pausado ? Play : Pause
  const entidadesDeTrasParaFrente = Object.entries(cena.entidades).sort(
    ([, a], [, b]) => a.g[0] + a.g[1] - (b.g[0] + b.g[1]),
  )
  const ehUltimo = indice === total - 1

  useEffect(() => {
    if (ehUltimo) aoTerminar()
  }, [ehUltimo, aoTerminar])

  useEffect(() => {
    const svg = svgRef.current

    if (!svg) {
      return
    }

    const observador = new ResizeObserver(() => ajustarPilulas(svg))
    observador.observe(svg)
    return () => observador.disconnect()
  }, [])

  const usarTeclado = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === ' ' && event.target === event.currentTarget) {
      event.preventDefault()
      alternarPausa()
      return
    }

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
      onKeyDown={usarTeclado}
      aria-label="Cena passo a passo. Use as setas do teclado para mudar de passo e Espaço para pausar."
      className="relative h-full w-full scroll-mt-20 overflow-hidden rounded-xl border border-metal-700 bg-metal-900 outline-none focus-visible:ring-2 focus-visible:ring-steel-blue"
    >
      <svg ref={svgRef} viewBox={viewBoxDaCena(cena)} className="h-full w-full" role="img" aria-label={passo.titulo}>
        <defs>
          <pattern id="grade-isometrica" width={LARGURA_GRADE} height={ALTURA_GRADE} patternUnits="userSpaceOnUse">
            <path
              d={`M 0 0 L ${LARGURA_GRADE} ${ALTURA_GRADE} M 0 ${ALTURA_GRADE} L ${LARGURA_GRADE} 0`}
              strokeWidth={1}
              className="stroke-metal-700"
            />
          </pattern>
        </defs>
        <rect x={-4000} y={-4000} width={8000} height={8000} fill="url(#grade-isometrica)" />

        {Object.entries(cena.conexoes).map(([id, conexao]) => {
          const entidadeDe = cena.entidades[conexao.de]
          const entidadePara = cena.entidades[conexao.para]
          const de = entidadeDe && projetar(entidadeDe.g)
          const para = entidadePara && projetar(entidadePara.g)
          const ativa = ativas.has(id)

          return (
            de &&
            para && (
              <g key={id} data-scene-item={id}>
                <path
                  data-scene-stroke={id}
                  d={`M ${de.x} ${de.y} L ${para.x} ${para.y}`}
                  fill="none"
                  strokeWidth={ativa ? 3 : 2}
                  strokeDasharray={ativa ? undefined : '6 6'}
                  strokeLinecap="round"
                  className={cn('transition-[stroke] duration-300', ativa ? 'stroke-metal-100' : 'stroke-metal-600')}
                />
              </g>
            )
          )
        })}

        {entidadesDeTrasParaFrente.map(([id, entidade]) => {
          const { x, y } = projetar(entidade.g)

          return (
            <g key={id} data-scene-item={id}>
              <g transform={`translate(${x} ${y})`}>
                <BaseEntidade />
                <g data-scene-node={id}>
                  <FormaEntidade tipo={entidade.tipo} />
                </g>
              </g>
            </g>
          )
        })}

        {setas.map((seta) => (
          <polygon
            key={seta.chave}
            data-scene-arrow={seta.chave}
            points="-6,-5 6,0 -6,5"
            transform={`translate(${seta.x} ${seta.y}) rotate(${seta.angulo})`}
            stroke={CONTORNO}
            strokeWidth={1.5}
            strokeLinejoin="round"
            className="fill-metal-100"
          />
        ))}

        <g key={passo.id}>
          {trechos.map((trecho) => (
            <path
              key={trecho.chave}
              data-scene-segment={trecho.chave}
              d={`M ${trecho.origem.x} ${trecho.origem.y} L ${trecho.destino.x} ${trecho.destino.y}`}
              fill="none"
            />
          ))}
          {trechos.map((trecho) => (
            <circle
              key={trecho.chave}
              data-scene-echo={trecho.chave}
              cx={trecho.destino.x}
              cy={trecho.destino.y}
              r={24}
              opacity={0}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              className={corDoTrecho[trecho.tipo].texto}
            />
          ))}
          {trechos.map((trecho) => (
            <circle
              key={trecho.chave}
              data-scene-packet={trecho.chave}
              data-type={trecho.tipo}
              data-segment={`${trecho.de}>${trecho.para}`}
              r={7}
              opacity={0}
              fill="currentColor"
              stroke={CONTORNO}
              strokeWidth={2}
              className={corDoTrecho[trecho.tipo].texto}
            />
          ))}
        </g>

        {entidadesDeTrasParaFrente.map(([id, entidade]) => {
          const encaixe = encaixesPorTipo[entidade.tipo]
          const { x, y } = projetar(entidade.g)

          return (
            <g key={id} data-scene-labels={id}>
              <g transform={`translate(${x} ${y})`}>
                <g data-scene-label={id}>
                  <Pilula x={0} y={encaixe.base} texto={entidade.rotulo} />
                </g>
                {rotulos
                  .filter((rotulo) => rotulo.entidade === id)
                  .map((rotulo) => (
                    <g key={rotulo.chave} data-scene-label={id} data-scene-step-label={rotulo.chave}>
                      <Pilula x={0} y={encaixe.topo} texto={rotulo.texto} destaque />
                    </g>
                  ))}
              </g>
            </g>
          )
        })}
      </svg>

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-3">
        <div className="min-w-0 lg:hidden">
          <MetricasCena metricas={metricas} compacto />
        </div>
        <div className="hidden min-w-0 lg:block">
          <MetricasCena metricas={metricas} />
        </div>
        <button
          type="button"
          onClick={alternarPausa}
          aria-label={rotuloPausa}
          className="pointer-events-auto ml-auto inline-flex flex-shrink-0 items-center justify-center gap-1.5 rounded-lg border border-metal-700 bg-metal-900/90 p-2 text-sm text-metal-200 transition-colors hover:border-metal-500 hover:text-metal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue lg:w-28 lg:px-3 lg:py-1.5"
        >
          <IconePausa className="h-4 w-4" aria-hidden="true" />
          <span className="hidden lg:inline">{rotuloPausa}</span>
        </button>
      </div>

      <ul className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-4 font-mono text-xs text-metal-400 lg:flex">
        {Object.values(corDoTrecho).map((cor) => (
          <li key={cor.legenda} className="flex items-center gap-1.5">
            <span className={cn('h-2.5 w-2.5 rounded-full', cor.fundo)} aria-hidden="true" />
            {cor.legenda}
          </li>
        ))}
      </ul>
    </section>
  )
}

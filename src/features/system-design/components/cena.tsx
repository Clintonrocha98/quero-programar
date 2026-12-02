import { useEffect, useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BaseEntidade, CONTORNO, FormaEntidade, Pilula } from '@/features/system-design/components/formas-isometricas'
import { MetricasCena } from '@/features/system-design/components/metricas-cena'
import { RAIO_PACOTE, aplicarEscalaDaPilula, useCenaMotion } from '@/features/system-design/hooks/use-cena-motion'
import { useAtalhoDePasso } from '@/features/system-design/hooks/use-atalho-de-passo'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import { useTelaLarga } from '@/features/system-design/hooks/use-tela-larga'
import {
  UNIDADE,
  caminhoDaLinha,
  conexoesAtivas,
  emAlerta,
  encaixesPorTipo,
  linhaDaConexao,
  posicaoNoPasso,
  projetar,
  rotulosDaCena,
  setasDoPasso,
  translacao,
  trechosDoPasso,
  viewBoxDaCena,
  type Seta,
} from '@/features/system-design/lib/system-design-cena'
import { contatoDoTrecho, pontoNaLinha } from '@/features/system-design/lib/system-design-silhueta'
import type { Cena as DadosCena, TipoTrecho } from '@/features/system-design/types/system-design'

const LARGURA_GRADE = 2 * projetar([1, 0]).x
const ALTURA_GRADE = UNIDADE
const FOLGA_DA_BORDA = 8
const PONTA_DA_SETA = 6
const FOLGA_DA_SETA = 3
const RECUO_SEM_MEDIDA = 48

/** A ponta da seta encosta na silhueta do destino, sobre a linha. */
function transformDaSeta(seta: Seta, impacto: number) {
  const { x, y } = pontoNaLinha(seta.origem, seta.destino, impacto - FOLGA_DA_SETA - PONTA_DA_SETA)
  return `translate(${x} ${y}) rotate(${seta.angulo})`
}

function encostarSetas(svg: SVGSVGElement, setas: Seta[]) {
  setas.forEach((seta) => {
    const { impacto } = contatoDoTrecho(svg, seta.de, seta.para, seta.origem, seta.destino)
    svg.querySelector(`[data-scene-arrow="${seta.chave}"]`)?.setAttribute('transform', transformDaSeta(seta, impacto))
  })
}

/** Uma pílula maior pode passar da borda da cena: ela anda para dentro na horizontal. */
function ajustarPilulas(svg: SVGSVGElement) {
  const quadro = svg.getBoundingClientRect()
  const escalaDaCena = aplicarEscalaDaPilula(svg)

  if (!escalaDaCena) {
    return
  }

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

  const camera = useTelaLarga() ? 'longe' : 'perto'
  const assentar = () => {
    if (svgRef.current) {
      encostarSetas(svgRef.current, setasDoPasso(cena, indice, camera))
      ajustarPilulas(svgRef.current)
    }
  }
  const { pausado, alternarPausa } = useCenaMotion(cena, indice, camera, {
    scope: ref,
    aoAssentar: assentar,
  })

  const passo = cena.passos[indice] ?? cena.passos[0]
  const ativas = conexoesAtivas(cena, indice)
  const setas = setasDoPasso(cena, indice, camera)
  const rotulos = rotulosDaCena(cena)
  const trechos = trechosDoPasso(passo).flatMap((trecho) => {
    const origem = posicaoNoPasso(cena, trecho.de, indice, camera)
    const destino = posicaoNoPasso(cena, trecho.para, indice, camera)
    return origem && destino ? [{ ...trecho, origem, destino }] : []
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

  useLayoutEffect(() => {
    if (svgRef.current) {
      encostarSetas(svgRef.current, setasDoPasso(cena, indice, camera))
    }
  }, [cena, indice, camera])

  useEffect(() => {
    const svg = svgRef.current

    if (!svg) {
      return
    }

    const observador = new ResizeObserver(() => ajustarPilulas(svg))
    observador.observe(svg)
    return () => observador.disconnect()
  }, [])

  useAtalhoDePasso((direcao) => {
    if (direcao === 1) avancar()
    else voltar()
  })

  const usarTeclado = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === ' ' && event.target === event.currentTarget) {
      event.preventDefault()
      alternarPausa()
    }
  }

  return (
    <section
      id="cena"
      ref={ref}
      tabIndex={0}
      onKeyDown={usarTeclado}
      aria-label="Cena passo a passo. Use as setas do teclado para mudar de passo."
      className="relative h-full w-full overflow-hidden rounded-xl border border-metal-700 bg-metal-900 outline-none focus-visible:ring-2 focus-visible:ring-steel-blue"
    >
      <svg
        ref={svgRef}
        viewBox={viewBoxDaCena(cena, 0, camera)}
        className="h-full w-full"
        role="img"
        aria-label={passo.titulo}
      >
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

        {Object.keys(cena.conexoes).map((id) => {
          const linha = linhaDaConexao(cena, id, 0, camera)
          const ativa = ativas.has(id)

          return (
            linha && (
              <g key={id} data-scene-item={id}>
                <path
                  data-scene-stroke={id}
                  d={caminhoDaLinha(linha.de, linha.para)}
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

        <g key={`pacotes-${passo.id}`}>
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
              data-scene-packet={trecho.chave}
              data-type={trecho.tipo}
              data-segment={`${trecho.de}>${trecho.para}`}
              r={RAIO_PACOTE}
              opacity={0}
              fill="currentColor"
              stroke={CONTORNO}
              strokeWidth={2}
              className={corDoTrecho[trecho.tipo].texto}
            />
          ))}
        </g>

        {entidadesDeTrasParaFrente.map(([id, entidade]) => {
          const posicao = posicaoNoPasso(cena, id, 0, camera)

          return (
            <g key={id} data-scene-item={id}>
              <g data-scene-at={id} transform={posicao && translacao(posicao)}>
                <BaseEntidade alerta={emAlerta(passo, id)} />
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
            points={`-6,-5 ${PONTA_DA_SETA},0 -6,5`}
            transform={transformDaSeta(
              seta,
              Math.hypot(seta.destino.x - seta.origem.x, seta.destino.y - seta.origem.y) - RECUO_SEM_MEDIDA,
            )}
            stroke={CONTORNO}
            strokeWidth={1.5}
            strokeLinejoin="round"
            className="fill-metal-100"
          />
        ))}

        <g key={`ecos-${passo.id}`}>
          {trechos.map((trecho) => (
            <circle
              key={trecho.chave}
              data-scene-echo={trecho.chave}
              cx={trecho.destino.x}
              cy={trecho.destino.y}
              r={16}
              opacity={0}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              className={corDoTrecho[trecho.tipo].texto}
            />
          ))}
        </g>

        {Object.keys(cena.conexoes).map((id) => {
          const linha = linhaDaConexao(cena, id, 0, camera)

          return (
            linha && (
              <g key={id} data-scene-at={id} transform={translacao(linha.meio)}>
                {rotulos
                  .filter((rotulo) => rotulo.alvo === id)
                  .map((rotulo) => (
                    <g key={rotulo.chave} data-scene-label={id} data-scene-step-label={rotulo.chave}>
                      <Pilula x={0} y={0} texto={rotulo.texto} tom={rotulo.tom} destaque />
                    </g>
                  ))}
              </g>
            )
          )
        })}

        {entidadesDeTrasParaFrente.map(([id, entidade]) => {
          const encaixe = encaixesPorTipo[entidade.tipo]
          const posicao = posicaoNoPasso(cena, id, 0, camera)

          return (
            <g key={id} data-scene-labels={id}>
              <g data-scene-at={id} transform={posicao && translacao(posicao)}>
                <g data-scene-label={id}>
                  <Pilula x={0} y={encaixe.base} texto={entidade.rotulo} />
                </g>
                {rotulos
                  .filter((rotulo) => rotulo.alvo === id)
                  .map((rotulo) => (
                    <g key={rotulo.chave} data-scene-label={id} data-scene-step-label={rotulo.chave}>
                      <Pilula x={0} y={encaixe.topo} texto={rotulo.texto} tom={rotulo.tom} destaque />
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
          className="pointer-events-auto ml-auto inline-flex flex-shrink-0 motion-reduce:hidden items-center justify-center gap-1.5 rounded-lg border border-metal-700 bg-metal-900/90 p-2 text-sm text-metal-200 transition-colors hover:border-metal-500 hover:text-metal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue lg:w-28 lg:px-3 lg:py-1.5"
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

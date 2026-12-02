import { useEffect, useRef, type KeyboardEvent } from 'react'
import { BaseEntidade, CONTORNO, FormaEntidade, Pilula } from '@/features/system-design/components/formas-isometricas'
import { useCenaMotion } from '@/features/system-design/hooks/use-cena-motion'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import {
  UNIDADE,
  conexoesAtivas,
  encaixesPorTipo,
  projetar,
  setasDoPasso,
  viewBoxDaCena,
} from '@/features/system-design/lib/system-design-cena'
import type { Cena as DadosCena } from '@/features/system-design/types/system-design'

const LARGURA_GRADE = 2 * projetar([1, 0]).x
const ALTURA_GRADE = UNIDADE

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
  const entidadesDeTrasParaFrente = Object.entries(cena.entidades).sort(
    ([, a], [, b]) => a.g[0] + a.g[1] - (b.g[0] + b.g[1]),
  )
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
      className="h-full w-full scroll-mt-20 overflow-hidden rounded-xl border border-metal-700 bg-metal-900 outline-none focus-visible:ring-2 focus-visible:ring-steel-blue"
    >
      <svg viewBox={viewBoxDaCena(cena)} className="h-full w-full" role="img" aria-label={passo.titulo}>
        <defs>
          <pattern id="grade-isometrica" width={LARGURA_GRADE} height={ALTURA_GRADE} patternUnits="userSpaceOnUse">
            <path
              d={`M 0 0 L ${LARGURA_GRADE} ${ALTURA_GRADE} M 0 ${ALTURA_GRADE} L ${LARGURA_GRADE} 0`}
              stroke="#252d39"
              strokeWidth={1}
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
                  data-scene-traco={id}
                  d={`M ${de.x} ${de.y} L ${para.x} ${para.y}`}
                  fill="none"
                  stroke={ativa ? '#e8e3d8' : '#3a4556'}
                  strokeWidth={ativa ? 3 : 2}
                  strokeDasharray={ativa ? undefined : '6 6'}
                  strokeLinecap="round"
                  className="transition-[stroke] duration-300"
                />
              </g>
            )
          )
        })}

        {entidadesDeTrasParaFrente.map(([id, entidade]) => {
          const rotulo = passo.rotulos?.[id]
          const encaixe = encaixesPorTipo[entidade.tipo]
          const { x, y } = projetar(entidade.g)

          return (
            <g key={id} data-scene-item={id}>
              <g transform={`translate(${x} ${y})`}>
                <BaseEntidade />
                <g data-scene-no={id}>
                  <FormaEntidade tipo={entidade.tipo} />
                </g>
                <g data-scene-pilula={id}>
                  <Pilula x={0} y={encaixe.base} texto={entidade.rotulo} />
                </g>
                {rotulo && (
                  <g data-scene-pilula={id}>
                    <Pilula x={0} y={encaixe.topo} texto={rotulo} destaque />
                  </g>
                )}
              </g>
            </g>
          )
        })}

        {setas.map((seta) => (
          <polygon
            key={seta.chave}
            points="-6,-5 6,0 -6,5"
            transform={`translate(${seta.x} ${seta.y}) rotate(${seta.angulo})`}
            fill="#e8e3d8"
            stroke={CONTORNO}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
        ))}

        {(passo.fluxos ?? []).map((_, posicao) => (
          <circle
            key={`${passo.id}-${posicao}`}
            data-scene-packet={posicao}
            r={7}
            opacity={0}
            fill="#fbbf24"
            stroke={CONTORNO}
            strokeWidth={2}
          />
        ))}
      </svg>
    </section>
  )
}

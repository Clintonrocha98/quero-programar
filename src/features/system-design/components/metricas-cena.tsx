import { useRef } from 'react'
import { useStateMotion } from '@/hooks/use-state-motion'
import { gsap } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { partesDaMetrica } from '@/features/system-design/lib/system-design-cena'
import type { Metrica } from '@/features/system-design/types/system-design'

interface MetricasCenaProps {
  metricas: Metrica[]
  compacto?: boolean
}

export function MetricasCena({ metricas, compacto = false }: MetricasCenaProps) {
  const ref = useRef<HTMLUListElement>(null)
  const exibidas = useRef(new Map<string, { numero: number; sufixo: string }>())
  const visiveis = compacto ? metricas.filter((metrica) => metrica.rotulo === 'Total') : metricas

  useStateMotion(
    (instant) => {
      const valores = ref.current?.querySelectorAll('[data-metrica-valor]') ?? []
      const anteriores = exibidas.current
      exibidas.current = new Map()

      visiveis.forEach((metrica, posicao) => {
        const alvo = valores[posicao]
        const novo = partesDaMetrica(metrica.valor)
        const exibido = anteriores.get(metrica.rotulo)

        if (!alvo) {
          return
        }

        if (exibido) {
          gsap.killTweensOf(exibido)
        }

        if (instant || !novo || exibido?.sufixo !== novo.sufixo) {
          alvo.textContent = metrica.valor
          if (novo) {
            exibidas.current.set(metrica.rotulo, novo)
          }
          return
        }

        exibidas.current.set(metrica.rotulo, exibido)
        gsap.to(exibido, {
          numero: novo.numero,
          duration: 0.4,
          ease: 'power2.out',
          onUpdate: () => {
            alvo.textContent = `${Math.round(exibido.numero)}${novo.sufixo}`
          },
        })
      })
    },
    { scope: ref, dependencies: [metricas, compacto] },
  )

  return (
    <ul ref={ref} className="flex flex-wrap gap-2">
      {visiveis.map((metrica) => (
        <li
          key={metrica.rotulo}
          className={cn(
            'flex items-baseline gap-1.5 rounded-full border bg-metal-900/90 px-3 py-1 font-mono text-xs',
            metrica.rotulo === 'Total' ? 'border-amber-accent' : 'border-metal-700',
          )}
        >
          <span className="text-metal-400">{metrica.rotulo}</span>
          {/* O texto do valor é escrito pelo efeito, para a contagem não brigar com o React. */}
          <span
            data-metrica-valor
            className="font-semibold text-metal-100 tabular-nums"
            style={{ minWidth: `${metrica.valor.length}ch` }}
          />
        </li>
      ))}
    </ul>
  )
}

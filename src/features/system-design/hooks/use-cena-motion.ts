import { useRef, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { projetar } from '@/features/system-design/lib/system-design-cena'
import type { Cena } from '@/features/system-design/types/system-design'

interface CenaMotionConfig {
  scope: RefObject<Element | null>
}

const seletor = (ids: string[]) => ids.map((id) => `[data-scene-item="${id}"]`).join(', ')

function montarTimeline(cena: Cena) {
  const timeline = gsap.timeline({ paused: true })
  const itens = [...Object.keys(cena.entidades), ...Object.keys(cena.conexoes)]
  let anteriores: string[] = []

  cena.passos.forEach((passo, indice) => {
    const entram = itens.filter((id) => passo.visiveis.includes(id) && !anteriores.includes(id))
    const saem = itens.filter((id) => !passo.visiveis.includes(id) && anteriores.includes(id))

    if (indice === 0) {
      timeline.set(seletor(itens), { opacity: 0 })
      timeline.set(seletor(entram), { opacity: 1 })
      // O espaçador põe o label depois dos sets. Um seek para o tempo 0 desfaria os sets.
      // Um label sozinho não estende a timeline, e o passo seguinte começaria antes dele.
      timeline.to({}, { duration: 0.01 })
      timeline.addLabel(passo.id)
    } else {
      if (saem.length > 0) {
        timeline.to(seletor(saem), { opacity: 0, duration: 0.25, ease: 'power2.out' })
      }
      if (entram.length > 0) {
        timeline.fromTo(
          seletor(entram),
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out', transformOrigin: '50% 50%' },
        )
      }
      timeline.addLabel(passo.id)
    }

    anteriores = passo.visiveis
  })

  return timeline
}

function animarFluxos(cena: Cena, indice: number) {
  const fluxos = cena.passos[indice]?.fluxos ?? []

  fluxos.forEach((fluxo, posicao) => {
    const ida = fluxo.rota.flatMap((id) => cena.entidades[id] ?? []).map((entidade) => projetar(entidade.g))
    const [inicio, ...resto] = fluxo.idaEVolta ? [...ida, ...ida.slice(0, -1).reverse()] : ida

    if (!inicio) {
      return
    }

    const pacote = `[data-scene-packet="${posicao}"]`
    const viagem = gsap.timeline({ repeat: -1, repeatDelay: 0.6, delay: 0.4 + posicao * 0.3 })

    viagem.set(pacote, { x: inicio.x, y: inicio.y, opacity: 1 })
    resto.forEach((ponto) => {
      viagem.to(pacote, { x: ponto.x, y: ponto.y, duration: 0.7, ease: 'power1.inOut' })
    })
    viagem.to(pacote, { opacity: 0, duration: 0.15, ease: 'power2.out' })
  })
}

/**
 * Cada passo é um label da timeline. Mudar de passo move a timeline até o label.
 * `marcarSalto` faz a próxima mudança de passo saltar direto ao label, sem animar (teclado).
 */
export function useCenaMotion(cena: Cena, indice: number, { scope }: CenaMotionConfig) {
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const saltar = useRef(false)
  const transicao = useRef<gsap.core.Tween | null>(null)
  const primeiraVez = useRef(true)

  useGSAP(
    () => {
      timeline.current = montarTimeline(cena)
      return () => {
        timeline.current = null
        primeiraVez.current = true
      }
    },
    { scope, dependencies: [cena] },
  )

  useGSAP(
    () => {
      const label = cena.passos[indice]?.id
      const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!timeline.current || !label) {
        return
      }

      transicao.current?.kill()

      if (primeiraVez.current || reduzMovimento || saltar.current) {
        timeline.current.seek(label)
      } else {
        transicao.current = timeline.current.tweenTo(label)
      }

      primeiraVez.current = false
      saltar.current = false
    },
    { scope, dependencies: [cena, indice] },
  )

  useGSAP(
    () => {
      const movimento = gsap.matchMedia()
      movimento.add('(prefers-reduced-motion: no-preference)', () => {
        animarFluxos(cena, indice)
      })
      return () => movimento.revert()
    },
    { scope, dependencies: [cena, indice], revertOnUpdate: true },
  )

  const marcarSalto = () => {
    saltar.current = true
  }

  return { marcarSalto }
}

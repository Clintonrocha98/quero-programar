import { useRef, useState, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import {
  conexoesAtivas,
  rotulosDaCena,
  setasDoPasso,
  trechosDoPasso,
  type RotuloDePasso,
} from '@/features/system-design/lib/system-design-cena'
import type { Cena, Passo } from '@/features/system-design/types/system-design'

interface CenaMotionConfig {
  scope: RefObject<Element | null>
}

const VELOCIDADE_PACOTE = 240
const SAIDA = { opacity: 0, duration: 0.25, ease: 'power2.out' }
const PILULA_ESCONDIDA = { opacity: 0, y: -6 }
const PILULA_ENTRANDO = { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', immediateRender: false }

const porAtributo = (atributo: string, valores: string[]) => valores.map((valor) => `[${atributo}="${valor}"]`)
const itens = (ids: string[]) => porAtributo('data-scene-item', ids).join(', ')
const itensEPilulas = (ids: string[]) =>
  [...porAtributo('data-scene-item', ids), ...porAtributo('data-scene-labels', ids)].join(', ')
const pilulasDePasso = (rotulos: RotuloDePasso[]) =>
  porAtributo(
    'data-scene-step-label',
    rotulos.map((rotulo) => rotulo.chave),
  ).join(', ')
const rotulosDoPasso = (rotulos: RotuloDePasso[], passo: Passo | undefined) =>
  rotulos.filter((rotulo) => passo?.rotulos?.[rotulo.entidade] === rotulo.texto)

function montarTimeline(cena: Cena, raiz: Element) {
  const timeline = gsap.timeline({ paused: true })
  const idsEntidades = Object.keys(cena.entidades)
  const idsConexoes = Object.keys(cena.conexoes)
  const rotulos = rotulosDaCena(cena)

  cena.passos.forEach((passo, indice) => {
    const anterior = cena.passos[indice - 1]
    const visivelAntes = (id: string) => anterior?.visiveis.includes(id) ?? false
    const entram = (ids: string[]) => ids.filter((id) => passo.visiveis.includes(id) && !visivelAntes(id))
    const saem = (ids: string[]) => ids.filter((id) => !passo.visiveis.includes(id) && visivelAntes(id))
    const rotulosAgora = rotulosDoPasso(rotulos, passo)
    const rotulosAntes = rotulosDoPasso(rotulos, anterior)

    if (indice === 0) {
      timeline.set(itensEPilulas([...idsEntidades, ...idsConexoes]), { opacity: 0 })
      timeline.set(itensEPilulas(passo.visiveis), { opacity: 1 })
      if (rotulos.length > 0) {
        timeline.set(pilulasDePasso(rotulos), { opacity: 0 })
      }
      if (rotulosAgora.length > 0) {
        timeline.set(pilulasDePasso(rotulosAgora), { opacity: 1 })
      }
      // O espaçador põe o label depois dos sets. Um seek para o tempo 0 desfaria os sets.
      // Um label sozinho não estende a timeline, e o passo seguinte começaria antes dele.
      timeline.to({}, { duration: 0.01 })
      timeline.addLabel(passo.id)
      return
    }

    const entidadesSaem = saem(idsEntidades)
    const conexoesSaem = saem(idsConexoes)
    const rotulosSaem = rotulosAntes.filter((rotulo) => !rotulosAgora.includes(rotulo))
    const inicio = timeline.duration()

    if (entidadesSaem.length > 0) {
      timeline.to(itensEPilulas(entidadesSaem), { ...SAIDA, y: 8 }, inicio)
    }
    if (conexoesSaem.length > 0) {
      timeline.to(itens(conexoesSaem), SAIDA, inicio)
    }
    if (rotulosSaem.length > 0) {
      timeline.to(pilulasDePasso(rotulosSaem), SAIDA, inicio)
    }

    const houveSaida = entidadesSaem.length + conexoesSaem.length + rotulosSaem.length > 0
    const entrada = inicio + (houveSaida ? 0.15 : 0)
    const entidadesEntram = entram(idsEntidades)
    const rotulosEntram = rotulosAgora.filter((rotulo) => !rotulosAntes.includes(rotulo))
    const rotulosEmNosQueFicam = rotulosEntram.filter((rotulo) => !entidadesEntram.includes(rotulo.entidade))

    entidadesEntram.forEach((id, ordem) => {
      const pilulas = [
        `[data-scene-labels="${id}"] [data-scene-label]:not([data-scene-step-label])`,
        ...porAtributo(
          'data-scene-step-label',
          rotulosEntram.filter((rotulo) => rotulo.entidade === id).map((rotulo) => rotulo.chave),
        ),
      ]

      timeline.fromTo(
        itensEPilulas([id]),
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false },
        entrada + ordem * 0.06,
      )
      timeline.fromTo(pilulas.join(', '), PILULA_ESCONDIDA, PILULA_ENTRANDO, '<0.15')
    })

    if (rotulosEmNosQueFicam.length > 0) {
      timeline.fromTo(pilulasDePasso(rotulosEmNosQueFicam), PILULA_ESCONDIDA, PILULA_ENTRANDO, entrada)
    }

    const ativas = conexoesAtivas(cena, indice)

    entram(idsConexoes).forEach((id) => {
      const traco = raiz.querySelector<SVGPathElement>(`[data-scene-stroke="${id}"]`)
      const conexao = cena.conexoes[id]

      if (!traco || !conexao || !ativas.has(id)) {
        timeline.fromTo(
          itens([id]),
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: 'power2.out', immediateRender: false },
          entrada + 0.1,
        )
        return
      }

      const comprimento = traco.getTotalLength()
      const desenhaDoDestino = visivelAntes(conexao.para) && !visivelAntes(conexao.de)

      // O React desenha o tracejado da conexão inativa. O clearProps tira o dash do desenho e devolve o tracejado.
      timeline.set(itens([id]), { opacity: 1 }, entrada + 0.1)
      timeline.fromTo(
        traco,
        { strokeDasharray: comprimento, strokeDashoffset: desenhaDoDestino ? -comprimento : comprimento },
        {
          strokeDashoffset: 0,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'strokeDasharray,strokeDashoffset',
          immediateRender: false,
        },
        entrada + 0.1,
      )
    })

    timeline.addLabel(passo.id)
  })

  return timeline
}

function montarPacotes(cena: Cena, indice: number, raiz: Element, atraso: number) {
  const pacotes = gsap.timeline({ delay: atraso })
  const trechos = trechosDoPasso(cena.passos[indice])
  const fluxos = new Set(trechos.map((trecho) => trecho.fluxo))

  fluxos.forEach((fluxo) => {
    const viagem = gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
    let partida = 0

    trechos
      .filter((trecho) => trecho.fluxo === fluxo)
      .forEach((trecho) => {
        const caminho = raiz.querySelector<SVGPathElement>(`[data-scene-segment="${trecho.chave}"]`)
        const pacote = raiz.querySelector(`[data-scene-packet="${trecho.chave}"]`)
        const eco = raiz.querySelector(`[data-scene-echo="${trecho.chave}"]`)
        const no = raiz.querySelector(`[data-scene-node="${trecho.para}"]`)

        if (!caminho || !pacote || !eco || !no) {
          return
        }

        const comprimento = caminho.getTotalLength()
        const duracao = Math.max(0.4, comprimento / VELOCIDADE_PACOTE)
        const chegada = partida + duracao
        const progresso = { distancia: 0 }
        const posicionar = () => {
          const ponto = caminho.getPointAtLength(progresso.distancia)
          gsap.set(pacote, { x: ponto.x, y: ponto.y })
        }

        posicionar()
        viagem.fromTo(pacote, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'power2.out' }, partida)
        viagem.fromTo(
          progresso,
          { distancia: 0 },
          { distancia: comprimento, duration: duracao, ease: 'none', onUpdate: posicionar },
          partida,
        )
        viagem.to(pacote, { opacity: 0, duration: 0.15, ease: 'power2.out' }, chegada)
        viagem.fromTo(no, { y: 0 }, { y: -4, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, chegada)
        viagem.fromTo(
          eco,
          { scale: 1 / 6, opacity: 0.9 },
          {
            scale: 1,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            transformOrigin: '50% 50%',
            immediateRender: false,
          },
          chegada,
        )
        partida = chegada + 0.12
      })

    pacotes.add(viagem, 0)
  })

  return pacotes
}

function revelarSetasNovas(cena: Cena, origem: number, raiz: Element, atraso: number) {
  const antes = new Set(setasDoPasso(cena, origem).map((seta) => seta.chave))
  const novas = [...raiz.querySelectorAll('[data-scene-arrow]')].filter(
    (seta) => !antes.has(seta.getAttribute('data-scene-arrow') ?? ''),
  )

  if (novas.length > 0) {
    gsap.fromTo(novas, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out', delay: atraso })
  }
}

/**
 * Cada passo é um label da timeline. Mudar de passo move a timeline até o label.
 * `marcarSalto` faz a próxima mudança de passo saltar direto ao label, sem animar (teclado).
 * Um salto de mais de um passo (bolinha distante, objetivo) também vai direto.
 */
export function useCenaMotion(cena: Cena, indice: number, { scope }: CenaMotionConfig) {
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const pacotes = useRef<gsap.core.Timeline | null>(null)
  const saltar = useRef(false)
  const transicao = useRef<gsap.core.Tween | null>(null)
  const primeiraVez = useRef(true)
  const indiceAnterior = useRef(indice)
  const origem = useRef(indice)
  const atrasoDosPacotes = useRef(0)
  const [cenaPausada, setCenaPausada] = useState<Cena | null>(null)
  const pausado = cenaPausada === cena

  useGSAP(
    () => {
      if (scope.current) {
        timeline.current = montarTimeline(cena, scope.current)
      }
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
      const saltoLongo = Math.abs(indice - indiceAnterior.current) > 1

      origem.current = indiceAnterior.current
      indiceAnterior.current = indice
      // Cliques seguidos não somam as transições: a anterior termina na hora e só o passo novo anima.
      transicao.current?.progress(1).kill()

      if (!timeline.current || !label) {
        return
      }

      if (primeiraVez.current || reduzMovimento || saltar.current || saltoLongo) {
        timeline.current.seek(label)
        atrasoDosPacotes.current = 0
      } else {
        transicao.current = timeline.current.tweenTo(label)
        atrasoDosPacotes.current = transicao.current.duration()
      }

      primeiraVez.current = false
      saltar.current = false
    },
    { scope, dependencies: [cena, indice] },
  )

  useGSAP(
    () => {
      const raiz = scope.current
      const movimento = gsap.matchMedia()

      movimento.add('(prefers-reduced-motion: no-preference)', () => {
        if (!raiz) {
          return
        }
        pacotes.current = montarPacotes(cena, indice, raiz, atrasoDosPacotes.current).paused(pausado)
        if (atrasoDosPacotes.current > 0) {
          revelarSetasNovas(cena, origem.current, raiz, atrasoDosPacotes.current)
        }
      })

      return () => {
        movimento.revert()
        pacotes.current = null
      }
    },
    { scope, dependencies: [cena, indice], revertOnUpdate: true },
  )

  const marcarSalto = () => {
    saltar.current = true
  }

  const alternarPausa = () => {
    pacotes.current?.paused(!pausado)
    setCenaPausada(pausado ? null : cena)
  }

  return { marcarSalto, pausado, alternarPausa }
}

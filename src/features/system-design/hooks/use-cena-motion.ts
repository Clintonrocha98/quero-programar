import { useEffect, useRef, useState, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { FONTE_PILULA } from '@/features/system-design/components/formas-isometricas'
import {
  caminhoDaLinha,
  conexoesAtivas,
  linhaDaConexao,
  posicaoNoPasso,
  rotulosDaCena,
  rotulosDoPasso,
  setasDoPasso,
  translacao,
  trechosDoPasso,
  viewBoxDaCena,
  type Camera,
  type RotuloDePasso,
} from '@/features/system-design/lib/system-design-cena'
import { contatoDoTrecho } from '@/features/system-design/lib/system-design-silhueta'
import type { Cena } from '@/features/system-design/types/system-design'

interface CenaMotionConfig {
  scope: RefObject<Element | null>
  aoAssentar: () => void
}

export const RAIO_PACOTE = 7
const VELOCIDADE_PACOTE = 240
const PAUSA_NO_NO = 0.18
const ESCONDIDO = RAIO_PACOTE + 2
const SAIDA = { opacity: 0, duration: 0.25, ease: 'power2.out' }
const DESLOCAMENTO = { duration: 0.6, ease: 'power2.inOut' }
const PILULA_ESCONDIDA = { opacity: 0, y: -6 }
const PILULA_ENTRANDO = { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', immediateRender: false }

const MENOR_FONTE_DA_PILULA_NA_TELA = 11.5

/**
 * Numa cena pequena na tela, a pílula cresce na mesma medida, para o texto não ficar
 * menor que MENOR_FONTE_DA_PILULA_NA_TELA. Devolve a escala da cena na tela.
 */
export function aplicarEscalaDaPilula(svg: SVGSVGElement) {
  const { width, height } = svg.viewBox.animVal
  const quadro = svg.getBoundingClientRect()
  const escalaDaCena = width && height ? Math.min(quadro.width / width, quadro.height / height) : 0

  if (escalaDaCena > 0) {
    const escalaDaPilula = Math.max(1, MENOR_FONTE_DA_PILULA_NA_TELA / (FONTE_PILULA * escalaDaCena))
    svg.style.setProperty('--escala-pilula', String(escalaDaPilula))
  }

  return escalaDaCena
}

const porAtributo = (atributo: string, valores: string[]) => valores.map((valor) => `[${atributo}="${valor}"]`)
const itens = (ids: string[]) => porAtributo('data-scene-item', ids).join(', ')
const itensEPilulas = (ids: string[]) =>
  [...porAtributo('data-scene-item', ids), ...porAtributo('data-scene-labels', ids)].join(', ')
const pilulasDePasso = (rotulos: RotuloDePasso[]) =>
  porAtributo(
    'data-scene-step-label',
    rotulos.map((rotulo) => rotulo.chave),
  ).join(', ')
const mesmoPonto = (a?: { x: number; y: number }, b?: { x: number; y: number }) => a?.x === b?.x && a?.y === b?.y

function entidadesQueMudam(cena: Cena, de: number, para: number, camera: Camera) {
  return Object.keys(cena.entidades).filter(
    (id) => !mesmoPonto(posicaoNoPasso(cena, id, de, camera), posicaoNoPasso(cena, id, para, camera)),
  )
}

function deslocar(timeline: gsap.core.Timeline, cena: Cena, indice: number, camera: Camera, inicio: number) {
  const mudam = entidadesQueMudam(cena, indice - 1, indice, camera)

  if (mudam.length === 0) {
    return
  }

  mudam.forEach((id) => {
    const posicao = posicaoNoPasso(cena, id, indice, camera)
    if (posicao) {
      timeline.to(`[data-scene-at="${id}"]`, { ...DESLOCAMENTO, attr: { transform: translacao(posicao) } }, inicio)
    }
  })

  Object.entries(cena.conexoes)
    .filter(([, conexao]) => mudam.includes(conexao.de) || mudam.includes(conexao.para))
    .forEach(([id]) => {
      const linha = linhaDaConexao(cena, id, indice, camera)
      if (linha) {
        timeline.to(
          `[data-scene-stroke="${id}"]`,
          { ...DESLOCAMENTO, attr: { d: caminhoDaLinha(linha.de, linha.para) } },
          inicio,
        )
        timeline.to(`[data-scene-at="${id}"]`, { ...DESLOCAMENTO, attr: { transform: translacao(linha.meio) } }, inicio)
      }
    })

  // A câmera abre ou fecha, e a pílula acompanha a cada frame para manter o tamanho na tela.
  timeline.to(
    'svg',
    {
      ...DESLOCAMENTO,
      attr: { viewBox: viewBoxDaCena(cena, indice, camera) },
      onUpdate: function (this: gsap.core.Tween) {
        this.targets<SVGSVGElement>().forEach(aplicarEscalaDaPilula)
      },
    },
    inicio,
  )
}

const MOLDE = /\d+/

/** Duas pílulas com o mesmo texto em volta do número contam de um valor ao outro. */
function contagemEntre(antigo: RotuloDePasso, novo: RotuloDePasso) {
  const de = MOLDE.exec(antigo.texto)?.[0]
  const para = MOLDE.exec(novo.texto)?.[0]
  const molde = novo.texto.replace(MOLDE, '#')

  return de && para && antigo.texto.replace(MOLDE, '#') === molde
    ? { de: Number(de), para: Number(para), molde }
    : undefined
}

/**
 * O mesmo alvo mudou de rótulo: as duas pílulas trocam no mesmo lugar, e a cor de uma passa à outra.
 * O texto das duas conta junto. Nas pontas, cada pílula volta ao próprio texto.
 */
function trocarRotulo(
  timeline: gsap.core.Timeline,
  raiz: Element,
  antigo: RotuloDePasso,
  novo: RotuloDePasso,
  inicio: number,
) {
  const pilulaAntiga = pilulasDePasso([antigo])
  const pilulaNova = pilulasDePasso([novo])
  const textoAntigo = raiz.querySelector(`${pilulaAntiga} text`)
  const textoNovo = raiz.querySelector(`${pilulaNova} text`)
  const contagem = contagemEntre(antigo, novo)

  timeline.fromTo(pilulaAntiga, { opacity: 1, y: 0 }, { ...DESLOCAMENTO, opacity: 0, immediateRender: false }, inicio)
  timeline.fromTo(pilulaNova, { opacity: 0, y: 0 }, { ...DESLOCAMENTO, opacity: 1, immediateRender: false }, inicio)

  if (!contagem || !textoAntigo || !textoNovo) {
    return
  }

  const valor = { numero: contagem.de }
  timeline.fromTo(
    valor,
    { numero: contagem.de },
    {
      ...DESLOCAMENTO,
      numero: contagem.para,
      immediateRender: false,
      onUpdate: () => {
        const texto = contagem.molde.replace('#', String(Math.round(valor.numero)))
        textoAntigo.textContent = valor.numero === contagem.para ? antigo.texto : texto
        textoNovo.textContent = valor.numero === contagem.de ? novo.texto : texto
      },
    },
    inicio,
  )
}

function montarTimeline(cena: Cena, raiz: Element, camera: Camera) {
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
    const trocas = rotulosAgora.flatMap((novo) => {
      const antigo = rotulosAntes.find((rotulo) => rotulo.alvo === novo.alvo && rotulo !== novo)
      return antigo ? [{ antigo, novo }] : []
    })
    const trocados = new Set(trocas.flatMap(({ antigo, novo }) => [antigo, novo]))
    const rotulosSaem = rotulosAntes.filter((rotulo) => !rotulosAgora.includes(rotulo) && !trocados.has(rotulo))
    const inicio = timeline.duration()

    deslocar(timeline, cena, indice, camera, inicio)
    trocas.forEach(({ antigo, novo }) => {
      trocarRotulo(timeline, raiz, antigo, novo, inicio)
    })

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
    const rotulosEntram = rotulosAgora.filter((rotulo) => !rotulosAntes.includes(rotulo) && !trocados.has(rotulo))
    const rotulosEmNosQueFicam = rotulosEntram.filter((rotulo) => !entidadesEntram.includes(rotulo.alvo))

    entidadesEntram.forEach((id, ordem) => {
      const pilulas = [
        `[data-scene-labels="${id}"] [data-scene-label]:not([data-scene-step-label])`,
        ...porAtributo(
          'data-scene-step-label',
          rotulosEntram.filter((rotulo) => rotulo.alvo === id).map((rotulo) => rotulo.chave),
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
      const linha = linhaDaConexao(cena, id, indice, camera)

      if (!traco || !conexao || !linha || !ativas.has(id)) {
        timeline.fromTo(
          itens([id]),
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: 'power2.out', immediateRender: false },
          entrada + 0.1,
        )
        return
      }

      const comprimento = Math.hypot(linha.para.x - linha.de.x, linha.para.y - linha.de.y)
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

function montarPacotes(cena: Cena, indice: number, raiz: Element) {
  const pacotes = gsap.timeline()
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

        // O pacote anda por baixo dos nós: some ao bater no destino e reaparece do outro lado.
        const comprimento = caminho.getTotalLength()
        const { saida, impacto } = contatoDoTrecho(
          raiz,
          trecho.de,
          trecho.para,
          caminho.getPointAtLength(0),
          caminho.getPointAtLength(comprimento),
        )
        const inicio = Math.max(0, saida - ESCONDIDO)
        const fim = Math.min(comprimento, impacto + ESCONDIDO)
        const batida = partida + (impacto - inicio) / VELOCIDADE_PACOTE
        const chegada = partida + (fim - inicio) / VELOCIDADE_PACOTE
        const contato = caminho.getPointAtLength(impacto)
        const progresso = { distancia: inicio }
        const posicionar = () => {
          const ponto = caminho.getPointAtLength(progresso.distancia)
          gsap.set(pacote, { x: ponto.x, y: ponto.y })
        }

        posicionar()
        gsap.set(eco, { attr: { cx: contato.x, cy: contato.y } })
        viagem.set(pacote, { opacity: 1 }, partida)
        viagem.fromTo(
          progresso,
          { distancia: inicio },
          { distancia: fim, duration: chegada - partida, ease: 'none', onUpdate: posicionar },
          partida,
        )
        viagem.set(pacote, { opacity: 0 }, chegada)
        viagem.fromTo(no, { y: 0 }, { y: -4, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, batida)
        viagem.fromTo(
          eco,
          { scale: 1 / 4, opacity: 0.9 },
          {
            scale: 1,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            transformOrigin: '50% 50%',
            immediateRender: false,
          },
          batida,
        )
        partida = chegada + PAUSA_NO_NO
      })

    pacotes.add(viagem, 0)
  })

  return pacotes
}

/** Quando um nó se move, toda seta muda de lugar: ela some e volta depois que o nó para. */
function revelarSetasNovas(cena: Cena, origem: number, indice: number, camera: Camera, raiz: Element, atraso: number) {
  const nosMudaram = entidadesQueMudam(cena, origem, indice, camera).length > 0
  const antes = new Set(nosMudaram ? [] : setasDoPasso(cena, origem).map((seta) => seta.chave))
  const novas = [...raiz.querySelectorAll('[data-scene-arrow]')].filter(
    (seta) => !antes.has(seta.getAttribute('data-scene-arrow') ?? ''),
  )

  if (novas.length > 0) {
    gsap.fromTo(novas, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out', delay: atraso })
  }
}

/**
 * Cada passo é um label da timeline. Mudar de passo move a timeline até o label.
 * Um salto de mais de um passo (bolinha distante, objetivo) vai direto.
 */
export function useCenaMotion(cena: Cena, indice: number, camera: Camera, { scope, aoAssentar }: CenaMotionConfig) {
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const pacotes = useRef<gsap.core.Timeline | null>(null)
  const transicao = useRef<gsap.core.Tween | null>(null)
  const primeiraVez = useRef(true)
  const indiceAnterior = useRef(indice)
  const origem = useRef(indice)
  const atrasoDosPacotes = useRef(0)
  const [cenaPausada, setCenaPausada] = useState<Cena | null>(null)
  const pausado = cenaPausada === cena
  const pausadoAgora = useRef(pausado)

  useEffect(() => {
    pausadoAgora.current = pausado
  }, [pausado])

  useGSAP(
    () => {
      if (scope.current) {
        timeline.current = montarTimeline(cena, scope.current, camera)
      }
      return () => {
        timeline.current = null
        primeiraVez.current = true
      }
    },
    { scope, dependencies: [cena, camera] },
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

      if (primeiraVez.current || reduzMovimento || saltoLongo) {
        // Sem `false`, o seek suprime o onUpdate, e a contagem das pílulas fica com o número de outro passo.
        timeline.current.seek(label, false)
        atrasoDosPacotes.current = 0
      } else {
        transicao.current = timeline.current.tweenTo(label)
        atrasoDosPacotes.current = transicao.current.duration()
      }

      primeiraVez.current = false
    },
    { scope, dependencies: [cena, camera, indice] },
  )

  // Os pacotes e as setas medem a forma dos nós. A medida espera a transição terminar, com os nós parados.
  useGSAP(
    (_contexto, contextSafe) => {
      const raiz = scope.current
      const atraso = atrasoDosPacotes.current
      const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.delayedCall(atraso, aoAssentar)

      if (raiz && contextSafe && !reduzMovimento) {
        if (atraso > 0) {
          revelarSetasNovas(cena, origem.current, indice, camera, raiz, atraso)
        }
        gsap.delayedCall(
          atraso,
          contextSafe(() => {
            pacotes.current = montarPacotes(cena, indice, raiz).paused(pausadoAgora.current)
          }),
        )
      }

      return () => {
        pacotes.current = null
      }
    },
    { scope, dependencies: [cena, camera, indice], revertOnUpdate: true },
  )

  const alternarPausa = () => {
    pacotes.current?.paused(!pausado)
    setCenaPausada(pausado ? null : cena)
  }

  return { pausado, alternarPausa }
}

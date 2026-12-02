import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export type DirecaoDoPasso = -1 | 1

const direcaoDaTecla: Record<string, DirecaoDoPasso> = { ArrowLeft: -1, ArrowRight: 1 }

// As abas e os campos já usam as setas: ali o atalho não age.
const ALVOS_QUE_USAM_SETAS = 'input, textarea, select, [contenteditable="true"], [role="tablist"]'

function direcaoDoAtalho(evento: KeyboardEvent): DirecaoDoPasso | null {
  const direcao = direcaoDaTecla[evento.key]
  const comModificador = evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey
  const alvoUsaSetas = evento.target instanceof Element && evento.target.closest(ALVOS_QUE_USAM_SETAS) !== null

  if (!direcao || comModificador || alvoUsaSetas) {
    return null
  }

  return direcao
}

/** ← e → mudam o passo em qualquer ponto da página. */
export function useAtalhoDePasso(aoMover: (direcao: DirecaoDoPasso) => void) {
  // O listener fica fixo e chama sempre o aoMover mais novo. A troca de passo renderiza numa
  // transition: uma tecla que chega antes do effect usaria um setParams velho e se perderia.
  const aoMoverAtual = useRef(aoMover)

  useLayoutEffect(() => {
    aoMoverAtual.current = aoMover
  })

  useEffect(() => {
    const aoApertar = (evento: KeyboardEvent) => {
      const direcao = direcaoDoAtalho(evento)

      if (!direcao) return

      evento.preventDefault()
      aoMoverAtual.current(direcao)
    }

    window.addEventListener('keydown', aoApertar)
    return () => window.removeEventListener('keydown', aoApertar)
  }, [])
}

/** A seta do atalho que está pressionada agora, para acender a dica. */
export function useSetaPressionada() {
  const [pressionada, setPressionada] = useState<DirecaoDoPasso | null>(null)

  useEffect(() => {
    const aoApertar = (evento: KeyboardEvent) => {
      const direcao = direcaoDoAtalho(evento)
      if (direcao) setPressionada(direcao)
    }
    const aoSoltar = () => setPressionada(null)

    window.addEventListener('keydown', aoApertar)
    window.addEventListener('keyup', aoSoltar)
    window.addEventListener('blur', aoSoltar)
    return () => {
      window.removeEventListener('keydown', aoApertar)
      window.removeEventListener('keyup', aoSoltar)
      window.removeEventListener('blur', aoSoltar)
    }
  }, [])

  return pressionada
}

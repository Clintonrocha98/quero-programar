import { useSearchParams } from 'react-router-dom'

function lerIndice(params: URLSearchParams, total: number): number {
  const lido = Number(params.get('passo'))
  return Number.isInteger(lido) && lido >= 1 && lido <= total ? lido - 1 : 0
}

/** O passo vive na URL (`?passo=N`, começa em 1), para abrir a cena num frame fixo. */
export function usePassoCena(total: number) {
  const [params, setParams] = useSearchParams()
  const indice = lerIndice(params, total)

  // Lê window.location, não `params` nem o argumento do updater: os dois vêm do último render.
  // Duas setas seguidas, antes do re-render, contariam como uma só.
  const mudarPasso = (calcular: (atual: number) => number) => {
    const proximos = new URLSearchParams(window.location.search)
    const novoIndice = Math.min(Math.max(calcular(lerIndice(proximos, total)), 0), total - 1)

    if (novoIndice === 0) {
      proximos.delete('passo')
    } else {
      proximos.set('passo', String(novoIndice + 1))
    }

    setParams(proximos, { replace: true, preventScrollReset: true })
  }

  return {
    indice,
    irPara: (novoIndice: number) => mudarPasso(() => novoIndice),
    avancar: () => mudarPasso((atual) => atual + 1),
    voltar: () => mudarPasso((atual) => atual - 1),
  }
}

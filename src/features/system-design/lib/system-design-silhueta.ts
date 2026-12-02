export interface Ponto {
  x: number
  y: number
}

export interface Contato {
  comprimento: number
  saida: number
  impacto: number
}

const PASSO_DA_AMOSTRA = 2

export function pontoNaLinha(origem: Ponto, destino: Ponto, distancia: number): Ponto {
  const comprimento = Math.hypot(destino.x - origem.x, destino.y - origem.y) || 1
  const fracao = distancia / comprimento

  return { x: origem.x + (destino.x - origem.x) * fracao, y: origem.y + (destino.y - origem.y) * fracao }
}

function dentroDoNo(no: SVGGraphicsElement | null, centro: Ponto, ponto: Ponto) {
  const doNo = no?.getCTM()

  if (!no || !doNo) {
    return false
  }

  const local = new DOMPoint(ponto.x - centro.x, ponto.y - centro.y)

  return [...no.querySelectorAll<SVGGeometryElement>('polygon, path, ellipse, rect')]
    .filter((forma) => forma.ownerSVGElement === no.ownerSVGElement)
    .some((forma) => {
      const daForma = forma.getCTM()
      return daForma !== null && forma.isPointInFill(local.matrixTransform(doNo.inverse().multiply(daForma).inverse()))
    })
}

/**
 * Mede no desenho onde a linha entre os dois nós sai da silhueta da origem e entra na do destino.
 * A medida usa a forma real do nó, então vale para um bloco alto visto por trás e para um bloco baixo visto pela frente.
 */
export function contatoDoTrecho(raiz: Element, de: string, para: string, origem: Ponto, destino: Ponto): Contato {
  const comprimento = Math.hypot(destino.x - origem.x, destino.y - origem.y)
  const noDe = raiz.querySelector<SVGGraphicsElement>(`[data-scene-node="${de}"]`)
  const noPara = raiz.querySelector<SVGGraphicsElement>(`[data-scene-node="${para}"]`)
  let saida = 0
  let impacto = comprimento

  while (saida < comprimento && dentroDoNo(noDe, origem, pontoNaLinha(origem, destino, saida))) {
    saida += PASSO_DA_AMOSTRA
  }

  for (let distancia = saida; distancia < comprimento; distancia += PASSO_DA_AMOSTRA) {
    if (dentroDoNo(noPara, destino, pontoNaLinha(origem, destino, distancia))) {
      impacto = distancia
      break
    }
  }

  return { comprimento, saida, impacto }
}

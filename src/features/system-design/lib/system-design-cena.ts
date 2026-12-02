import type { Cena, Conexao, Entidade, Passo } from '@/features/system-design/types/system-design'

interface DefinicaoCena<E extends string, C extends string> {
  entidades: Record<E, Entidade>
  conexoes: Record<C, Conexao<NoInfer<E>>>
  passos: [Passo<NoInfer<E>, NoInfer<C>>, ...Passo<NoInfer<E>, NoInfer<C>>[]]
}

// Os ids vêm só das chaves de `entidades` e `conexoes`. Um id errado num passo quebra o tsc.
export function definirCena<E extends string, C extends string>(cena: DefinicaoCena<E, C>): Cena {
  return cena
}

export interface MudancaPasso {
  sinal: '+' | '−'
  rotulo: string
}

export function mudancasDoPasso(cena: Cena, indice: number): MudancaPasso[] {
  const atual = cena.passos[indice]
  const anterior = cena.passos[indice - 1]

  if (!atual || !anterior) {
    return []
  }

  const entidades = Object.entries(cena.entidades)
  const entraram = entidades.filter(([id]) => atual.visiveis.includes(id) && !anterior.visiveis.includes(id))
  const sairam = entidades.filter(([id]) => !atual.visiveis.includes(id) && anterior.visiveis.includes(id))

  return [
    ...entraram.map(([, entidade]) => ({ sinal: '+' as const, rotulo: entidade.rotulo })),
    ...sairam.map(([, entidade]) => ({ sinal: '−' as const, rotulo: entidade.rotulo })),
  ]
}

export interface Seta {
  chave: string
  x: number
  y: number
  angulo: number
}

const AFASTAMENTO_SETA = 7

function setaEntre(de: Entidade, para: Entidade, chave: string): Seta {
  const angulo = Math.atan2(para.y - de.y, para.x - de.x)

  return {
    chave,
    x: (de.x + para.x) / 2 + Math.sin(angulo) * AFASTAMENTO_SETA,
    y: (de.y + para.y) / 2 - Math.cos(angulo) * AFASTAMENTO_SETA,
    angulo: (angulo * 180) / Math.PI,
  }
}

/** As setas mostram a direção de cada fluxo. Sem animação, elas bastam para ler o passo. */
export function setasDoPasso(cena: Cena, indice: number): Seta[] {
  const setas = new Map<string, Seta>()

  for (const fluxo of cena.passos[indice]?.fluxos ?? []) {
    fluxo.rota.slice(1).forEach((para, posicao) => {
      const de = fluxo.rota[posicao] ?? para
      const trechos = fluxo.idaEVolta ? [[de, para] as const, [para, de] as const] : [[de, para] as const]

      for (const [origem, destino] of trechos) {
        const chave = `${origem}>${destino}`
        const entidadeOrigem = cena.entidades[origem]
        const entidadeDestino = cena.entidades[destino]

        if (entidadeOrigem && entidadeDestino && !setas.has(chave)) {
          setas.set(chave, setaEntre(entidadeOrigem, entidadeDestino, chave))
        }
      }
    })
  }

  return [...setas.values()]
}

export function conexoesAtivas(cena: Cena, indice: number): Set<string> {
  const setas = new Set(setasDoPasso(cena, indice).map((seta) => seta.chave))

  return new Set(
    Object.entries(cena.conexoes)
      .filter(([, conexao]) => setas.has(`${conexao.de}>${conexao.para}`) || setas.has(`${conexao.para}>${conexao.de}`))
      .map(([id]) => id),
  )
}

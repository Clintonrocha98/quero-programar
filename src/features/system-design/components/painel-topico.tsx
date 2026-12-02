import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Keyboard } from 'lucide-react'
import { ResourceCard } from '@/components/resource-card'
import { topicosSystemDesign, type SlugTopicoSystemDesign } from '@/data/system-design'
import { AbaPasso } from '@/features/system-design/components/aba-passo'
import { Questionario } from '@/features/system-design/components/questionario'
import { useSetaPressionada } from '@/features/system-design/hooks/use-atalho-de-passo'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import { proximoTopico } from '@/features/system-design/lib/system-design-catalogo'
import type { ConteudoTopico } from '@/features/system-design/types/system-design'
import { cn } from '@/lib/utils'

const abas = [
  { id: 'passo', rotulo: 'Passo' },
  { id: 'codigo', rotulo: 'Código' },
  { id: 'mundo-real', rotulo: 'Mundo real' },
  { id: 'trade-offs', rotulo: 'Trade-offs' },
  { id: 'quiz', rotulo: 'Quiz' },
  { id: 'aprofundar', rotulo: 'Aprofundar' },
] as const

type IdAba = (typeof abas)[number]['id']

const prosa =
  'prose prose-invert prose-metal max-w-none space-y-4 text-sm prose-headings:text-metal-100 prose-p:text-metal-300 prose-strong:text-metal-100 prose-li:text-metal-300'

const botaoRodape = 'inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm'

const tecla = 'grid h-5 min-w-5 place-items-center rounded border border-metal-600 px-1 text-metal-300'
const teclaAcesa = 'border-amber-accent bg-amber-accent/15 text-amber-accent'

function DicaDoTeclado() {
  const setaPressionada = useSetaPressionada()

  return (
    <p className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-metal-400">
      <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
      <kbd className={cn(tecla, setaPressionada === -1 && teclaAcesa)}>←</kbd>
      <kbd className={cn(tecla, setaPressionada === 1 && teclaAcesa)}>→</kbd>
      passo
    </p>
  )
}

interface PainelTopicoProps {
  slug: SlugTopicoSystemDesign
  conteudo: ConteudoTopico
}

export function PainelTopico({ slug, conteudo }: PainelTopicoProps) {
  const [ativa, setAtiva] = useState<IdAba>('passo')
  const { Codigo, MundoReal, TradeOffs, cena, questionario } = conteudo
  const { indice, avancar, voltar } = usePassoCena(cena.passos.length)
  const proximoPasso = cena.passos[indice + 1]
  const proximo = proximoTopico(slug)
  const recursos = conteudo.recursos.map((uso) => (typeof uso === 'string' ? { recurso: uso } : uso))

  const navegarPorTeclado = (evento: KeyboardEvent, posicao: number) => {
    const passo = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0

    if (!passo) return

    const destino = abas[(posicao + passo + abas.length) % abas.length]?.id ?? 'passo'
    setAtiva(destino)
    document.getElementById(`aba-${destino}`)?.focus()
  }

  const rodape = (() => {
    if (proximoPasso) {
      return (
        <button
          type="button"
          onClick={avancar}
          className={cn(botaoRodape, 'min-w-0 flex-1 justify-between bg-amber-accent font-medium text-metal-950')}
        >
          <span className="truncate">Próximo: {proximoPasso.titulo}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      )
    }

    if (proximo) {
      return (
        <Link
          to={`/system-design/${proximo}`}
          className={cn(
            botaoRodape,
            'min-w-0 flex-1 justify-between bg-amber-accent font-medium text-metal-950 hover:no-underline',
          )}
        >
          <span className="truncate">Próximo tópico: {topicosSystemDesign[proximo].titulo}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      )
    }

    return (
      <button
        type="button"
        disabled
        className={cn(
          botaoRodape,
          'min-w-0 flex-1 justify-between bg-amber-accent font-medium text-metal-950 opacity-40',
        )}
      >
        <span className="truncate">Próximo: fim da trilha</span>
      </button>
    )
  })()

  const paineis: Record<IdAba, ReactNode> = {
    passo: <AbaPasso slug={slug} conteudo={conteudo} />,
    codigo: (
      <div className={prosa}>
        <Codigo />
      </div>
    ),
    'mundo-real': (
      <div className={prosa}>
        <MundoReal />
      </div>
    ),
    'trade-offs': (
      <div className={prosa}>
        <TradeOffs />
      </div>
    ),
    quiz: <Questionario key={slug} perguntas={questionario} />,
    aprofundar: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          {recursos.map((uso) => (
            <ResourceCard key={uso.recurso} {...uso} />
          ))}
        </div>
        {proximo && (
          <nav aria-label="Próximo tópico" className="border-t border-metal-800 pt-4">
            <Link
              to={`/system-design/${proximo}`}
              className="group flex flex-col gap-1 rounded-lg border border-metal-700 bg-metal-900/50 p-4 transition-colors hover:border-metal-500 hover:no-underline"
            >
              <span className="font-mono text-xs text-metal-400">Próximo</span>
              <span className="inline-flex items-center gap-1 font-semibold text-metal-100 transition-colors group-hover:text-steel-blue-light">
                {topicosSystemDesign[proximo].titulo}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm text-metal-300">{topicosSystemDesign[proximo].descricao}</span>
            </Link>
          </nav>
        )}
      </div>
    ),
  }

  return (
    <aside
      aria-label="Painel do tópico"
      className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-metal-700 bg-metal-900"
    >
      <div
        role="tablist"
        aria-label="Seções do tópico"
        className="flex shrink-0 gap-1 overflow-x-auto border-b border-metal-700 p-2 text-xs"
      >
        {abas.map((aba, posicao) => (
          <button
            key={aba.id}
            type="button"
            role="tab"
            id={`aba-${aba.id}`}
            aria-selected={ativa === aba.id}
            aria-controls={`painel-${aba.id}`}
            tabIndex={ativa === aba.id ? 0 : -1}
            onClick={() => setAtiva(aba.id)}
            onKeyDown={(evento) => navegarPorTeclado(evento, posicao)}
            className={cn(
              'whitespace-nowrap rounded-md px-2 py-1.5 transition-colors',
              ativa === aba.id ? 'bg-metal-800 text-metal-100' : 'text-metal-400 hover:text-metal-100',
            )}
          >
            {aba.rotulo}
          </button>
        ))}
      </div>

      {abas.map((aba) => (
        <div
          key={aba.id}
          role="tabpanel"
          id={`painel-${aba.id}`}
          aria-labelledby={`aba-${aba.id}`}
          hidden={ativa !== aba.id}
          className="min-h-0 flex-1 overflow-y-auto p-5"
        >
          {paineis[aba.id]}
        </div>
      ))}

      <div className="hidden shrink-0 space-y-2 border-t border-metal-700 p-3 lg:block">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={voltar}
            disabled={indice === 0}
            className={cn(botaoRodape, 'border border-metal-600 disabled:opacity-40')}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar
          </button>
          {rodape}
        </div>
        <DicaDoTeclado />
      </div>
    </aside>
  )
}

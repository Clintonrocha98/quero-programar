import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Pergunta } from '@/features/system-design/types/system-design'

interface QuestionarioProps {
  perguntas: Pergunta[]
}

export function Questionario({ perguntas }: QuestionarioProps) {
  const [respostas, setRespostas] = useState<Partial<Record<number, number>>>({})
  const respondidas = Object.keys(respostas).length
  const acertos = perguntas.filter((pergunta, indice) => {
    const escolha = respostas[indice]
    return escolha !== undefined && pergunta.alternativas[escolha]?.correta
  }).length

  const responder = (pergunta: number, alternativa: number) => {
    setRespostas((anteriores) => ({ ...anteriores, [pergunta]: alternativa }))
  }

  return (
    <div className="space-y-8">
      <ol className="space-y-8">
        {perguntas.map((pergunta, indicePergunta) => {
          const escolha = respostas[indicePergunta]
          const respondida = escolha !== undefined

          return (
            <li key={pergunta.enunciado} className="space-y-3">
              <p className="font-medium text-metal-100">
                <span className="mr-2 font-mono text-sm text-metal-400 tabular-nums">{indicePergunta + 1}.</span>
                {pergunta.enunciado}
              </p>
              <ul className="space-y-2">
                {pergunta.alternativas.map((alternativa, indiceAlternativa) => {
                  const escolhida = escolha === indiceAlternativa
                  const correta = alternativa.correta === true

                  return (
                    <li key={alternativa.texto}>
                      <button
                        type="button"
                        disabled={respondida}
                        aria-pressed={escolhida}
                        onClick={() => responder(indicePergunta, indiceAlternativa)}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left transition-colors',
                          !respondida && 'border-metal-700 hover:border-metal-500 hover:bg-metal-850',
                          respondida && correta && 'border-emerald-accent/40 bg-emerald-accent/10',
                          respondida && escolhida && !correta && 'border-rose-accent/40 bg-rose-accent/10',
                          respondida && !escolhida && !correta && 'border-metal-800 opacity-80',
                        )}
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center">
                          {respondida && correta && (
                            <Check className="h-4 w-4 text-emerald-accent" aria-label="Correta" />
                          )}
                          {respondida && escolhida && !correta && (
                            <X className="h-4 w-4 text-rose-accent" aria-label="Sua resposta, incorreta" />
                          )}
                        </span>
                        <span className="space-y-1">
                          <span className="block text-metal-200">{alternativa.texto}</span>
                          {respondida && (
                            <span className="block text-sm leading-relaxed text-metal-400">
                              {alternativa.explicacao}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>

      <div className="flex min-h-9 items-center justify-between gap-4 border-t border-metal-800 pt-4">
        <p className="text-sm text-metal-300 tabular-nums" aria-live="polite">
          {respondidas === perguntas.length
            ? `${acertos} de ${perguntas.length} certas.`
            : `${respondidas} de ${perguntas.length} respondidas.`}
        </p>
        {respondidas > 0 && (
          <button
            type="button"
            onClick={() => setRespostas({})}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-metal-300 transition-colors hover:bg-metal-800 hover:text-metal-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Refazer
          </button>
        )}
      </div>
    </div>
  )
}

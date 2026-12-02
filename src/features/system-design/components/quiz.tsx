import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Question } from '@/features/system-design/types/system-design'

interface QuizProps {
  questions: Question[]
}

export function Quiz({ questions }: QuizProps) {
  const [answers, setAnswers] = useState<Partial<Record<number, number>>>({})
  const answeredCount = Object.keys(answers).length
  const correctCount = questions.filter((question, index) => {
    const choice = answers[index]
    return choice !== undefined && question.options[choice]?.correct
  }).length

  const answer = (question: number, option: number) => {
    setAnswers((previousValues) => ({ ...previousValues, [question]: option }))
  }

  return (
    <div className="space-y-8">
      <ol className="space-y-8">
        {questions.map((question, questionIndex) => {
          const choice = answers[questionIndex]
          const answered = choice !== undefined

          return (
            <li key={question.prompt} className="space-y-3">
              <p className="font-medium text-metal-100">
                <span className="mr-2 font-mono text-sm text-metal-400 tabular-nums">{questionIndex + 1}.</span>
                {question.prompt}
              </p>
              <ul className="space-y-2">
                {question.options.map((option, optionIndex) => {
                  const chosen = choice === optionIndex
                  const correct = option.correct === true

                  return (
                    <li key={option.text}>
                      <button
                        type="button"
                        disabled={answered}
                        aria-pressed={chosen}
                        onClick={() => answer(questionIndex, optionIndex)}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left transition-colors',
                          !answered && 'border-metal-700 hover:border-metal-500 hover:bg-metal-850',
                          answered && correct && 'border-emerald-accent/40 bg-emerald-accent/10',
                          answered && chosen && !correct && 'border-rose-accent/40 bg-rose-accent/10',
                          answered && !chosen && !correct && 'border-metal-800 opacity-80',
                        )}
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center">
                          {answered && correct && (
                            <Check className="h-4 w-4 text-emerald-accent" aria-label="Correta" />
                          )}
                          {answered && chosen && !correct && (
                            <X className="h-4 w-4 text-rose-accent" aria-label="Sua resposta, incorreta" />
                          )}
                        </span>
                        <span className="space-y-1">
                          <span className="block text-metal-200">{option.text}</span>
                          {answered && (
                            <span className="block text-sm leading-relaxed text-metal-400">{option.explanation}</span>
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
          {answeredCount === questions.length
            ? `${correctCount} de ${questions.length} certas.`
            : `${answeredCount} de ${questions.length} respondidas.`}
        </p>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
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
